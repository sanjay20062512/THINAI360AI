# Expo Haptics and Clipboard App

This project is an Expo application that demonstrates the use of haptic feedback and clipboard functionality using the `expo-haptics` and `expo-clipboard` libraries.

## Features

- **Haptic Feedback**: Provides tactile feedback to users when they interact with buttons.
- **Clipboard Functionality**: Allows users to copy text to the clipboard and read from it.

## Installation

To get started with this project, clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd expo-haptics-clipboard-app
npm install
```

## Running the App

To run the application, use the following command:

```bash
npm start
```

This will start the Expo development server. You can then open the app on your mobile device using the Expo Go app or in an emulator.

## Project Structure

- `src/App.tsx`: Main entry point of the application.
- `src/components/HapticButton.tsx`: Component that triggers haptic feedback.
- `src/components/ClipboardDemo.tsx`: Component that demonstrates clipboard functionality.
- `src/screens/HomeScreen.tsx`: Main screen of the app.
- `src/hooks/useClipboard.ts`: Custom hook for clipboard operations.
- `src/utils/haptics.ts`: Utility functions for haptic feedback.
- `src/types/index.ts`: TypeScript types and interfaces.
- `assets/fonts`: Custom font files.

## Dependencies

This project uses the following dependencies:

- `expo-haptics`: For haptic feedback.
- `expo-clipboard`: For clipboard operations.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.