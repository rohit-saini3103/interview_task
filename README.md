## Project Setup

### Prerequisites
- Node.js >= 20
- Java JDK 17 (required by Android Gradle Plugin 8.x)
- Android Studio with SDK 35; ANDROID_HOME set
- Xcode 15+ and CocoaPods (for iOS)

### Install dependencies
```bash
npm install
```

### iOS native deps (first time or after native changes)
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### Start Metro (in one terminal)
```bash
npm start
```

### Run the app
- Android:
```bash
npm run android
```
- iOS:
```bash
npm run ios
```

### Clean builds (helpful if you see a white screen or bundling issues)
- Metro cache reset:
```bash
npx react-native start --reset-cache
```
- Android clean install:
```bash
./gradlew clean && ./gradlew :app:installDebug
```
- iOS clean (from Xcode: Product > Clean Build Folder), or:
```bash
cd ios && xcodebuild -workspace interview_task.xcworkspace -scheme interview_task -configuration Debug -derivedDataPath build clean && cd ..
```

### Troubleshooting
- Ensure Metro is running and the device/emulator can reach it.
- Capture logs on Android:
```bash
adb logcat ReactNative:V ReactNativeJS:V AndroidRuntime:E *:S
```
- If Android shows a white screen, do a clean build and reset Metro cache.
- If lists don’t scroll on Android, avoid wrapping `FlatList` with another `ScrollView`. Use `contentContainerStyle={{ flexGrow: 1 }}` on `ScrollView` if needed.

---

## Steps to Run

1) Install dependencies
```bash
npm install
```
2) Start Metro (keep this running)
```bash
npm start
```
3) In a new terminal, run the app
- Android:
```bash
npm run android
```
- iOS:
```bash
npm run ios
```
4) If you hit issues, see Clean builds and Troubleshooting below.

---

## Dependencies & Installation

Runtime dependencies
- react, react-native
- @react-navigation/native, @react-navigation/native-stack, @react-navigation/bottom-tabs
- react-native-screens, react-native-safe-area-context
- @react-native-async-storage/async-storage
- react-native-svg, react-native-svg-transformer
- moment, react-native-date-picker

Install all JS deps:
```bash
npm install
```

iOS native pods (first run / after native changes):
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

---

## Features
- Authentication screen with basic validation (mocked login)
- Home dashboard with events list and incremental pagination
- Date filtering via modal date picker
- Profile screen with user details and logout
- Global state via simple React Context providers
- SVG icons, TypeScript types, and modular navigation structure

---

## Limitations
- API calls are mocked; no real backend integration
- Minimal error handling and no offline/retry strategy
- Date formatting simplified for Android compatibility
- Tested on Android SDK 35 and recent iOS simulators only
- Release signing/proguard are configured but may need project-specific tuning

---

## Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes


