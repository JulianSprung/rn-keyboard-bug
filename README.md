# Keyboard Toolbar Bug - Minimal Reproduction

This is a minimal Expo app that reproduces a keyboard toolbar positioning bug from a Quick Capture Edit screen.

## The Bug

The `MiniKeyboardToolbar` component should stay visible above the keyboard when it appears. There are issues with:

1. **Toolbar positioning** - Does the toolbar stay visible above the keyboard?
2. **KeyboardAvoidingView behavior** - Differences between iOS and Android
3. **ScrollView adjustment** - Does content scroll properly when keyboard appears?
4. **Layout stability** - Any flickering or jumps during keyboard show/hide?

## Get Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Open in Expo Go or a simulator, then tap **"Open Quick Capture Edit"** on the home screen

## Screen Structure

The problematic screen (`app/quick-capture-edit.tsx`) uses:

- `KeyboardAvoidingView` with `behavior="padding"` on iOS
- `SafeAreaView` from `react-native-safe-area-context`
- `ScrollView` with `keyboardShouldPersistTaps="handled"`
- `MiniKeyboardToolbar` positioned at the bottom with `position: relative`

## Key Components

### MiniKeyboardToolbar
A toolbar with icons (sparkles, mic, images, camera) that should appear above the keyboard.

### QuickCaptureEditScreen
- Header bar with back/done buttons
- Title text input (auto-focused)
- Description text input (multiline)
- Attached assets display
- Mini keyboard toolbar at bottom

## Things to Investigate

Look at the following areas:

1. `KeyboardAvoidingView` configuration
   - Is `behavior="padding"` correct for this layout?
   - Is `keyboardVerticalOffset` set correctly?
   
2. Layout hierarchy
   - Should the toolbar be inside or outside SafeAreaView?
   - Should the toolbar use absolute positioning?
   
3. Platform differences
   - Android may need different handling
   - Test on both platforms

## File Structure

```
app/
├── _layout.tsx              # Root layout with navigation
├── quick-capture-edit.tsx   # ← The buggy screen (self-contained)
├── (tabs)/
│   ├── _layout.tsx
│   ├── index.tsx            # Home with link to bug demo
│   └── explore.tsx
└── modal.tsx
```

## Notes

- All external dependencies (API calls, native audio recording, image picker) are mocked
- The screen is self-contained in a single file for easy review
- You can add mock assets by tapping the toolbar icons
