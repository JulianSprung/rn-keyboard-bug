import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Modal,
  Text,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// ============================================================================
// KEYBOARD BUG REPRODUCTION
// ============================================================================
// This screen demonstrates a bug with the keyboard toolbar positioning.
// The MiniKeyboardToolbar should stay above the keyboard when it appears,
// but there are issues with its positioning and behavior.
//
// Things to investigate:
// 1. Does the toolbar stay visible above the keyboard?
// 2. Is KeyboardAvoidingView behavior correct on iOS vs Android?
// 3. Does the ScrollView content adjust properly?
// 4. Any flickering or layout jumps when keyboard appears/disappears?
// ============================================================================

// ----------------------------------------------------------------------------
// Mini Keyboard Toolbar Component
// ----------------------------------------------------------------------------
interface MiniKeyboardToolbarProps {
  onAIAssist?: () => void;
  onFormatText?: () => void;
  onAddMedia?: () => void;
  onAddLink?: () => void;
  position?: 'absolute' | 'relative';
}

function MiniKeyboardToolbar({
  onAIAssist,
  onFormatText,
  onAddMedia,
  onAddLink,
  position = 'relative',
}: MiniKeyboardToolbarProps) {
  return (
    <View
      style={[
        toolbarStyles.parent,
        position === 'relative'
          ? toolbarStyles.parentRelative
          : toolbarStyles.parentAbsolute,
      ]}>
      <View style={toolbarStyles.view}>
        <View style={toolbarStyles.iconwrapper}>
          {/* AI Assist / Sparkle Button */}
          <Pressable style={toolbarStyles.sparkle} onPress={onAIAssist}>
            <Ionicons name="sparkles" size={20} color="#d4d4d4" />
          </Pressable>

          {/* Microphone Button */}
          <Pressable style={toolbarStyles.sparkle} onPress={onFormatText}>
            <Ionicons name="mic" size={20} color="#d4d4d4" />
          </Pressable>

          {/* Images Button */}
          <Pressable style={toolbarStyles.sparkle} onPress={onAddMedia}>
            <Ionicons name="images" size={20} color="#d4d4d4" />
          </Pressable>

          {/* Camera Button */}
          <Pressable style={toolbarStyles.sparkle} onPress={onAddLink}>
            <Ionicons name="camera" size={20} color="#d4d4d4" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const toolbarStyles = StyleSheet.create({
  parent: {
    backgroundColor: '#f6f6f6',
    borderTopWidth: 1,
    borderTopColor: '#e6e6e6',
  },
  parentAbsolute: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  parentRelative: {
    position: 'relative',
  },
  view: {
    height: 38,
    paddingHorizontal: 32,
    paddingVertical: 0,
    justifyContent: 'space-between',
    overflow: 'hidden',
    width: '100%',
  },
  iconwrapper: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 7,
    gap: 0,
    justifyContent: 'space-between',
  },
  sparkle: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
    borderRadius: 4,
  },
});

// ----------------------------------------------------------------------------
// Mock Attached Assets Component
// ----------------------------------------------------------------------------
type MockAsset = {
  uri: string;
  type: 'image' | 'audio';
};

interface AttachedAssetsProps {
  assets: MockAsset[];
  onRemoveAsset: (uri: string) => void;
}

function AttachedAssets({ assets, onRemoveAsset }: AttachedAssetsProps) {
  if (assets.length === 0) {
    return null;
  }

  return (
    <View style={assetStyles.container}>
      <Text style={assetStyles.sectionTitle}>
        Attached assets ({assets.length})
      </Text>
      <View style={assetStyles.assetsGrid}>
        {assets.map((asset, index) => (
          <View key={`${asset.type}-${index}`} style={assetStyles.assetContainer}>
            {asset.type === 'audio' ? (
              <View style={assetStyles.audioAsset}>
                <View style={assetStyles.playButtonContainer}>
                  <Ionicons name="play" size={18} color="#348352" />
                </View>
                <Pressable
                  style={assetStyles.removeButton}
                  onPress={() => onRemoveAsset(asset.uri)}>
                  <Ionicons name="close-circle" size={20} color="#fff" />
                </Pressable>
              </View>
            ) : (
              <View style={assetStyles.imageContainer}>
                <Image source={{ uri: asset.uri }} style={assetStyles.imageAsset} />
                <View style={assetStyles.imageTypeIndicator}>
                  <Ionicons name="images" size={12} color="#fff" />
                </View>
                <Pressable
                  style={assetStyles.removeButton}
                  onPress={() => onRemoveAsset(asset.uri)}>
                  <Ionicons name="close-circle" size={20} color="#fff" />
                </Pressable>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const assetStyles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#272625',
    marginBottom: 8,
  },
  assetsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  assetContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'visible',
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'visible',
  },
  imageAsset: {
    width: 70,
    height: 70,
    borderRadius: 8,
    backgroundColor: '#e6e6e6',
  },
  imageTypeIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 4,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioAsset: {
    width: 70,
    height: 70,
    backgroundColor: '#e6e6e6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'column',
    padding: 8,
    gap: 4,
  },
  playButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 50,
    width: 32,
    height: 32,
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// ----------------------------------------------------------------------------
// Main Quick Capture Edit Screen
// ----------------------------------------------------------------------------
export default function QuickCaptureEditScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showAIModal, setShowAIModal] = useState(false);
  const [assets, setAssets] = useState<MockAsset[]>([]);

  const handleBack = () => {
    router.back();
  };

  const handleDone = () => {
    // Mock save - just go back
    console.log('Saving:', { title, description, assets });
    router.back();
  };

  // Mock handlers for toolbar buttons
  const handleAIAssist = () => {
    setShowAIModal(true);
  };

  const handleRecordVoice = () => {
    // Mock: Add a fake audio asset
    setAssets((prev) => [
      ...prev,
      { uri: `audio-${Date.now()}`, type: 'audio' },
    ]);
  };

  const handleAddImage = () => {
    // Mock: Add a fake image asset with a placeholder
    setAssets((prev) => [
      ...prev,
      {
        uri: `https://picsum.photos/200?random=${Date.now()}`,
        type: 'image',
      },
    ]);
  };

  const handleTakePhoto = () => {
    // Mock: Add a fake photo asset
    setAssets((prev) => [
      ...prev,
      {
        uri: `https://picsum.photos/200?random=${Date.now() + 1}`,
        type: 'image',
      },
    ]);
  };

  const handleRemoveAsset = (uri: string) => {
    setAssets((prev) => prev.filter((asset) => asset.uri !== uri));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
      <SafeAreaView style={styles.quickAddEmpty}>
        {/* Settings Bar */}
        <View style={styles.settingsBarWrapper}>
          <View style={styles.settingsBar}>
            <Pressable
              style={styles.backButton}
              onPress={handleBack}
              testID="back-button">
              <Ionicons name="chevron-back" size={16} color="#8E8E8E" />
            </Pressable>

            <Pressable
              style={styles.doneButton}
              onPress={handleDone}
              testID="done-button">
              <Text style={styles.doneText}>Done</Text>
            </Pressable>
          </View>
        </View>

        {/* Main Content Area */}
        <ScrollView
          style={styles.contentArea}
          contentContainerStyle={styles.contentContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Title Input */}
          <View style={styles.titleContainer}>
            <TextInput
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Note title..."
              placeholderTextColor="#999"
              autoFocus={true}
            />
          </View>

          {/* Description Input */}
          <View style={styles.descriptionContainer}>
            <TextInput
              style={styles.descriptionInput}
              value={description}
              onChangeText={setDescription}
              placeholder="Description..."
              placeholderTextColor="#999"
              multiline={true}
              textAlignVertical="top"
            />
          </View>

          {/* Attached Assets */}
          <AttachedAssets assets={assets} onRemoveAsset={handleRemoveAsset} />
        </ScrollView>

        {/* Mini Keyboard Toolbar - Fixed at bottom */}
        <MiniKeyboardToolbar
          onAIAssist={handleAIAssist}
          onFormatText={handleRecordVoice}
          onAddMedia={handleAddImage}
          onAddLink={handleTakePhoto}
        />
      </SafeAreaView>

      {/* AI Coming Soon Modal */}
      <Modal
        visible={showAIModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAIModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>AI Assistant Loading!</Text>
            <Text style={styles.modalDescription}>
              We&apos;re building an intelligent AI assistant that will help you
              organize your thoughts, suggest goal improvements, and provide
              personalized insights.
            </Text>
            <Pressable
              style={styles.modalButton}
              onPress={() => setShowAIModal(false)}>
              <Text style={styles.modalButtonText}>Got it</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  quickAddEmpty: {
    backgroundColor: '#fff',
    flex: 1,
  },
  settingsBarWrapper: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f3f3',
    paddingHorizontal: 16,
    paddingVertical: 18,
    justifyContent: 'flex-end',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        height: 100,
      },
      android: {
        height: 110,
        paddingTop: 24,
      },
    }),
  },
  settingsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 32,
    alignSelf: 'stretch',
  },
  backButton: {
    width: 48,
    height: 32,
    borderRadius: 9999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dddcdb',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  doneButton: {
    backgroundColor: '#348352',
    paddingVertical: 0,
    paddingHorizontal: 14,
    borderRadius: 9999,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
  doneText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  contentArea: {
    paddingVertical: 32,
    paddingHorizontal: 32,
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  titleContainer: {
    marginBottom: 16,
  },
  titleInput: {
    fontSize: 20,
    fontWeight: '500',
    color: '#272625',
    lineHeight: 24,
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderWidth: 0,
    ...Platform.select({
      android: {
        textAlignVertical: 'top',
      },
    }),
  },
  descriptionContainer: {
    flex: 1,
    marginBottom: 20,
  },
  descriptionInput: {
    fontSize: 16,
    fontWeight: '400',
    color: '#404040',
    lineHeight: 22,
    textAlignVertical: 'top',
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderWidth: 0,
    minHeight: 200,
    flex: 1,
    ...Platform.select({
      android: {
        includeFontPadding: false,
      },
    }),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    minWidth: 280,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalDescription: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  modalButton: {
    backgroundColor: '#000000',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 100,
  },
  modalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});

