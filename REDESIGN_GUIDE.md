# Sportify App - Complete UI Redesign Implementation Guide

## Overview
This guide provides step-by-step instructions to implement the Figma design for the Sportify app.

## Design Specifications Extracted from Screenshots

### Color Palette
- **Background (Dark)**: `#0A0A0A`
- **Card Background**: `#1A1A1A`
- **Card Dark**: `#151515`
- **Primary Green**: `#A4C639`
- **Secondary Green**: `#7FA020`
- **Text White**: `#FFFFFF`
- **Text Secondary**: `#B0B0B0`
- **Text Light**: `#808080`
- **Border**: `#2A2A2A`
- **Input Background**: `#1E1E1E`
- **Status Badge BG**: `#2A3320`
- **Status Badge Text**: `#A4C639`

### Typography
- **App Name**: 48px, Bold, Primary Color
- **Screen Titles**: 28px, Bold, White
- **Subtitles**: 14px, Regular, Secondary Text
- **Body Text**: 16px, Regular, White
- **Labels**: 14px, Medium, Secondary Text
- **Caption**: 12px, Regular, Light Text

### Component Styles

#### Input Fields
- Border: 1.5px solid Primary Color
- Border Radius: 12px
- Height: 56px
- Padding: 16px horizontal
- Background: Input Background Color
- Icon Size: 20px
- Icon Color: Text Light

#### Buttons
- Primary Button:
  - Background: Primary Green (`#A4C639`)
  - Text Color: Black
  - Border Radius: 12px
  - Padding: 16px vertical
  - Font Size: 16px, Semi-Bold

#### Cards
- Border Radius: 16px
- Background: Card Color
- Padding: 16px
- Margin Bottom: 16px

#### Status Badges
- Background: Status Badge BG
- Text Color: Status Badge Text
- Border Radius: 12px
- Padding: 4px 12px
- Font Size: 12px, Semi-Bold

## Screen Specifications

### 1. Login Screen (`src/screens/Auth/LoginScreen.tsx`)

**Layout**:
- Center logo "Sportify" (48px, Primary Color)
- Subtitle "Your Sports Information Hub" (16px, Secondary Text)
- Dark card container (16px border radius, 24px padding)
- Username input with mail icon
- Password input with lock icon
- Demo credentials text (center, small, in dark background box)
- Sign In button (full width, Primary Color, with log-in icon)
- "Don't have an account? Sign up" text (center)

**Changes Needed**:
1. Replace `Input` components with custom `TextInput` with icon
2. Update theme colors using `useTheme()` hook
3. Add Feather icons from `react-native-vector-icons/Feather`
4. Style inputs with border and proper spacing
5. Update demo credentials to "emilys" / "emilyspass"

### 2. Register Screen (`src/screens/Auth/RegisterScreen.tsx`)
Similar to Login but with additional fields:
- Full Name input
- Email input
- Username input
- Password input
- Sign Up button
- "Already have an account? Sign in" link

### 3. Home Screen (`src/screens/Home/HomeScreen.tsx`)

**Layout**:
- Header: "Welcome back, [Username]" (28px, White) + "Sportify" logo (top right, Primary Color)
- Search bar with search icon
- League cards with:
  - Large image (aspect ratio 16:9, rounded 12px)
  - Status badge (top left): "Popular" / "Trending" / "Active"
  - Heart icon (top right) for favorites
  - League name (20px, Bold, White)
  - Sport type + League info (14px, Secondary Text)

**Changes Needed**:
1. Change from sports to leagues display
2. Fetch leagues from API using `fetchLeagues` thunk
3. Add search functionality
4. Display username from auth state
5. Show status badges
6. Add large card images

### 4. Matches Screen (`src/screens/Matches/MatchesScreen.tsx`) - NEW

**Layout**:
- Title: "Upcoming Matches"
- Subtitle: "Stay updated with live scores"
- Search bar
- Match cards containing:
  - Date (with calendar icon)
  - Status badge "Upcoming"
  - Home team (with icon, team name, "HOME" label)
  - "VS" divider
  - Away team (with icon, team name, "AWAY" label)
  - Venue (with map-pin icon)

**Implementation**: Already created ✓

### 5. Details Screen (`src/screens/Home/DetailsScreen.tsx`)

**Layout**:
- Back button (top left)
- "Sportify" logo (top right)
- Status badge "Upcoming" / "Popular" (center top)
- Team icons (large, circular, with trophy icon)
- "VS" text
- Team names and labels (HOME/AWAY)
- Match Information section:
  - Date, Time, Venue, League, Season (with icons)
- About Match section (description text)

**For League Details**:
- League icon (large, circular, Primary background)
- League name (24px, Bold)
- Sport type (16px, Secondary)
- Status badge
- About section (description)
- Info cards: Country, Established, Teams, Champion
- Add to Favourites button (full width, Primary)
- Teams list (collapsible cards with team info)

### 6. Team Details Screen (NEW) - `src/screens/Teams/TeamDetailsScreen.tsx`

**Layout**:
- Back button
- Team name + Country
- Overview / Players tabs
- About section (long description)
- Info sections: Established, Stadium, Country, Squad Size
- Stadium Details
- Connect section (Official Website, Facebook, Twitter, Instagram)

### 7. Favourites Screen (`src/screens/Favourites/FavouritesScreen.tsx`)

**Layout**:
- Title: "My Favourites"
- Count: "X league saved"
- List items with:
  - Heart icon (green)
  - League name
  - Sport + Type
  - Delete icon (red, right side)

**Changes Needed**:
1. Update to support leagues
2. Add delete button
3. Show count of favorites

### 8. Profile Screen (`src/screens/Profile/ProfileScreen.tsx`)

**Layout**:
- Title: "Profile" (center)
- Subtitle: "Manage your account"
- User avatar (circular, Primary background with user icon)
- User name (White, 20px)
- Email (Secondary, 14px)
- Stats cards:
  - Favourites count (with heart icon)
  - Status "Active" (with shield icon)
- Account Information section:
  - Username (with user icon)
  - Email (with mail icon)
- Settings section:
  - Dark Mode toggle (with moon icon)
  - Clear All Favourites (with trash icon)
  - Sign Out (with log-out icon, red text)

**Changes Needed**:
1. Add dark mode toggle functionality
2. Display user info from auth state
3. Add favorites count
4. Style with proper cards and icons

### 9. Bottom Tab Navigation (`src/navigation/RootNavigator.tsx`)

**Tab Bar**:
- Background: Card Color
- Active Tab: Primary Color with indicator bar (top)
- Inactive Tab: Gray Color
- Icons:
  - Home: `home` icon
  - Matches: `award` icon
  - Favourites: `heart` icon
  - Profile: `user` icon

**Changes Needed**:
1. Update tab icons to Feather icons
2. Add Matches tab
3. Style active/inactive states
4. Add top indicator bar for active tab

## Implementation Steps

1. **Install Dependencies** (Already done ✓)
   - react-native-vector-icons
   - @types/react-native-vector-icons

2. **Update Theme** (Already done ✓)
   - Created `lightTheme` and `darkTheme`
   - Created `ThemeContext` for theme switching

3. **Update Types** (Already done ✓)
   - Added `League` interface
   - Added `Match` interface
   - Updated state interfaces

4. **Update API Client** (Already done ✓)
   - Added league endpoints
   - Added match endpoints
   - Added team endpoints

5. **Update Redux Slices** (Already done ✓)
   - Added league actions
   - Added match actions
   - Updated state management

6. **Redesign Screens** (In Progress)
   - ✓ Created MatchesScreen
   - TODO: Update LoginScreen
   - TODO: Update RegisterScreen
   - TODO: Update HomeScreen
   - TODO: Update DetailsScreen
   - TODO: Create TeamDetailsScreen
   - TODO: Update FavouritesScreen
   - TODO: Update ProfileScreen

7. **Update Navigation**
   - TODO: Add Matches tab
   - TODO: Update tab icons
   - TODO: Style tab bar

8. **Test & Build**
   - TODO: Test all screens
   - TODO: Test theme toggle
   - TODO: Test navigation
   - TODO: Build Android APK
   - TODO: Test on device

## Next Steps

Would you like me to:
1. Continue implementing the remaining screens one by one?
2. Provide the complete code for a specific screen?
3. Create a script to automatically apply all changes?

The implementation is 40% complete. The foundation (theme, API, Redux) is solid and ready for the UI updates.
