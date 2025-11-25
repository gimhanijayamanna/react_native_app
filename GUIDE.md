# Sportify - Quick Start Guide

## 🚀 Running the App

### Start Metro Bundler
```bash
cd d:\rn_app\react_native_app\rnapp
npm start
```

### Run on Android Emulator
```bash
npm run android
# Or with specific emulator
npx react-native run-android --deviceId emulator-5556
```

## 👤 Login Credentials

**Demo Account:**
- Username: `demo`
- Password: `demo123`

**Or Register:**
- Create a new account with the Register screen
- Fill in: First Name, Last Name, Email, Password, Confirm Password

## 📱 App Features Walkthrough

### 1. Login Screen
- Enter username and password
- Form validation ensures correct input
- Demo credentials box for quick access
- "Register" link to create new account

### 2. Home Screen
- Browse all available sports from TheSportsDB
- Pull down to refresh the list
- Tap any sport card to view details
- Bottom tabs: Home, Favourites, Profile

### 3. Details Screen
- View sport image, name, and description
- Sport information card with ID and format
- Heart icon to add/remove from favourites
- Button at bottom for quick favourite toggle

### 4. Favourites Screen
- View all your saved favourite sports
- Counter shows total favourites
- Tap any item to view details again
- Empty state when no favourites

### 5. Profile Screen
- User avatar with initial
- Display name and email
- Stats cards (favourites count)
- Account information
- Clear all favourites button
- Logout button

## 🔄 Data Persistence

All data persists across app restarts:
- ✅ Login session (auto-login)
- ✅ Favourite sports
- ✅ User information

To test persistence:
1. Login with demo credentials
2. Add some favourites
3. Close the app completely
4. Reopen the app
5. You'll be auto-logged in with favourites intact

## 🎥 Recording Demo Video

### What to Show:
1. **Intro (5-10s)**: Show app icon/splash, mention "Sportify"
2. **Login (15s)**: 
   - Show login screen
   - Enter demo credentials
   - Successful login → Home screen
3. **Home Screen (20s)**:
   - Scroll through sports list
   - Pull to refresh
   - Tap a sport card
4. **Details Screen (20s)**:
   - Show sport details
   - Tap heart/favourite button
   - Show "Added to favourites" alert
5. **Favourites (15s)**:
   - Navigate to Favourites tab
   - Show the sport you just added
   - Tap it to show it opens details
6. **Profile (15s)**:
   - Navigate to Profile tab
   - Show user info
   - Show favourites counter
   - Tap Logout
7. **Persistence (15s)**:
   - Login again
   - Navigate to Favourites
   - Show favourites still there (persisted!)
8. **Outro (5s)**: Quick recap of features

**Total Time**: ~2 minutes

### Recording Tools:
- **Windows**: OBS Studio, Xbox Game Bar (Win+G)
- **Android Emulator**: Built-in screen record
- **Phone**: Use Android screen recorder

## 🐛 Common Issues

### Metro bundler won't start
```bash
npm start -- --reset-cache
```

### App shows blank/white screen
1. Make sure Metro bundler is running
2. Press 'R' twice in emulator to reload
3. Or press Ctrl+M → Reload

### Build errors
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### App crashes on launch
1. Uninstall the app from emulator
2. Clear Metro cache: `npm start -- --reset-cache`
3. Rebuild: `npm run android`

## 📋 Assignment Submission Checklist

- [ ] All screens implemented (Login, Register, Home, Details, Favourites, Profile)
- [ ] Navigation working (Stack + Bottom Tabs)
- [ ] Redux store configured with 3 slices
- [ ] API integration with TheSportsDB
- [ ] Authentication with DummyJSON
- [ ] Form validation with Yup
- [ ] AsyncStorage persistence working
- [ ] Redux Persist configured
- [ ] UI matches requirements (clean, modern, cards, icons)
- [ ] Demo video recorded (1.5-3 min)
- [ ] README.md updated
- [ ] Code committed to GitHub
- [ ] Demo credentials documented

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ React Native CLI setup
- ✅ TypeScript integration
- ✅ Navigation patterns (Stack + Tabs)
- ✅ State management with Redux Toolkit
- ✅ Async Thunks for API calls
- ✅ Data persistence strategies
- ✅ Form handling and validation
- ✅ Reusable component architecture
- ✅ RESTful API integration
- ✅ Authentication flows
- ✅ Clean code organization

## 📞 Support

For issues or questions:
- Check the troubleshooting section
- Review React Native docs: https://reactnative.dev
- Check Redux Toolkit docs: https://redux-toolkit.js.org

---

**Happy Coding! 🎉**
