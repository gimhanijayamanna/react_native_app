# Sportify - Sports Information App 🏆

A modern React Native CLI application for browsing sports information, managing favourites, and staying connected with your favorite sports.

## 📱 About

**Domain**: Sports & Lifestyle  
**Index Number**: 224084L (Last digit: 4)

Sportify is a comprehensive sports information app that allows users to:
- Browse various sports and their details
- Search and explore teams
- Mark sports as favourites
- Manage user profile
- Persist data locally for offline access

## 🎯 Features

### ✅ Required Features Implemented
- **Authentication**: Login and Register with validation (Yup + Formik)
- **Home Screen**: Browse sports list with cards and pull-to-refresh
- **Details Screen**: View sport details with option to favourite
- **Favourites Screen**: Manage your favourite sports (persisted locally)
- **Profile Screen**: View user info, stats, and logout
- **Navigation**: Stack + Bottom Tab navigation with smooth transitions
- **State Management**: Redux Toolkit with three slices (auth, sports, favourites)
- **Data Persistence**: AsyncStorage + Redux Persist for offline support
- **API Integration**: TheSportsDB API for real sports data
- **UI Components**: Reusable Card, Button, Input, Loading, EmptyState components
- **Form Validation**: Robust validation with Yup schemas

### 🎨 Design Features
- Clean and modern UI with consistent styling
- Professional color scheme (Primary: #FF6B35, Secondary: #004E89)
- Rounded cards with elegant shadows
- Responsive layout for all screen sizes
- Emoji icons for friendly UX
- Loading states and empty states

## 🔧 Technologies Used

- **Framework**: React Native CLI 0.82
- **Language**: TypeScript
- **Navigation**: React Navigation v6 (Stack + Bottom Tabs)
- **State Management**: Redux Toolkit
- **Data Persistence**: AsyncStorage + Redux Persist
- **Form Validation**: Formik + Yup
- **HTTP Client**: Axios
- **Icons**: Emoji (no external icon dependencies needed)

## 📚 API Documentation

### TheSportsDB API
Base URL: `https://www.thesportsdb.com/api/v1/json/3`

**Endpoints Used:**
- `GET /all_sports.php` - List all sports
- `GET /all_leagues.php` - List all leagues  
- `GET /searchteams.php?t={name}` - Search teams
- `GET /lookupteam.php?id={id}` - Team details

### Authentication API
Uses DummyJSON API for demo authentication:
- **Demo Credentials**: 
  - Username: `demo`
  - Password: `demo123`

## 📁 Project Structure

```
rnapp/
├── src/
│   ├── api/              # API client and endpoints
│   │   └── client.ts
│   ├── components/       # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Loading.tsx
│   │   └── EmptyState.tsx
│   ├── navigation/       # Navigation configuration
│   │   └── RootNavigator.tsx
│   ├── screens/          # Screen components
│   │   ├── Auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   ├── Home/
│   │   │   ├── HomeScreen.tsx
│   │   │   └── DetailsScreen.tsx
│   │   ├── Favourites/
│   │   │   └── FavouritesScreen.tsx
│   │   └── Profile/
│   │       └── ProfileScreen.tsx
│   ├── store/            # Redux store and slices
│   │   ├── index.ts
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       ├── sportsSlice.ts
│   │       └── favouriteSlice.ts
│   ├── theme/            # Theme configuration
│   │   └── theme.ts
│   └── types/            # TypeScript type definitions
│       └── index.ts
├── android/              # Android native code
├── ios/                  # iOS native code
├── App.tsx               # Root component
└── package.json
```

## 🔐 Authentication Flow

1. User opens app → shows Login screen
2. Can register a new account or login with demo credentials
3. On successful login → navigates to Home (Main Tabs)
4. User data persisted in AsyncStorage
5. On app restart → auto-login if user session exists
6. Logout clears all persisted data

## 💾 Data Persistence

- **User Authentication**: Persisted via Redux Persist + AsyncStorage
- **Favourites**: Persisted via Redux Persist + AsyncStorage
- **Keys Used**:
  - `@sportify:user` - User data
  - `@sportify:favourites` - Favourites list
  - `persist:auth` - Auth state
  - `persist:favourites` - Favourites state

## 📝 Assignment Checklist

- [x] Domain: Sports & Lifestyle (Index digit 4)
- [x] Login screen with email/username + password validation
- [x] Register screen with all fields + validation
- [x] Home screen with sports list from API
- [x] Details screen with full info + favourite button
- [x] Favourites screen with persisted favourites
- [x] Profile screen with user info + logout
- [x] Stack + Bottom Tab navigation
- [x] Redux Toolkit with 3 slices (auth, sports, favourites)
- [x] AsyncStorage + Redux Persist
- [x] TheSportsDB API integration
- [x] DummyJSON auth API integration
- [x] Reusable UI components
- [x] Clean and modern UI design
- [x] TypeScript throughout
- [x] Error handling with alerts
- [x] Loading and empty states
- [x] Pull-to-refresh on lists

## 👨‍💻 Author

**Gimhani Jayamanna**  
Index: 224084L  
GitHub: [@gimhanijayamanna](https://github.com/gimhanijayamanna)

---

This is a [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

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

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
