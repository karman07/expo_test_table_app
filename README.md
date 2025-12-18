# Table Master - React Native Multiplication Table App

A beautiful React Native app built with Expo and TypeScript that helps users learn multiplication tables with voice support and dark/light mode.

## Features

✨ **Beautiful UI with Dark/Light Mode**
- Clean, modern interface with dark green accent color (#1a4d2e)
- Smooth theme switching
- Persistent theme preference

📊 **Interactive Table Cards**
- 100 multiplication tables (1-100)
- Grid layout with beautiful cards
- Easy navigation

🔊 **Text-to-Speech Support**
- Read entire tables aloud
- Speak individual equations
- Stop/start controls

🎨 **Responsive Design**
- Optimized for all screen sizes
- Smooth animations
- Beautiful transitions

## Installation

1. **Install dependencies:**
```bash
cd table_app
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Run on your preferred platform:**
```bash
# Android
npm run android

# iOS (macOS only)
npm run ios

# Web
npm run web
```

## Project Structure

```
table_app/
├── src/
│   ├── constants/
│   │   └── theme.ts          # Theme constants (colors, spacing, fonts)
│   ├── context/
│   │   └── ThemeContext.tsx  # Theme management
│   ├── navigation/
│   │   ├── AppNavigator.tsx  # Navigation setup
│   │   └── types.ts          # Navigation types
│   └── screens/
│       ├── SplashScreen.tsx      # Animated splash screen
│       ├── HomeScreen.tsx        # Table grid view
│       └── TableDetailScreen.tsx # Table detail with speech
├── App.tsx                   # Main app component
├── app.json                  # Expo configuration
├── package.json              # Dependencies
└── tsconfig.json            # TypeScript configuration
```

## Key Components

### Theme System
- Centralized color and styling constants
- Light/dark mode support with AsyncStorage persistence
- All colors, spacing, and fonts defined in constants

### Screens
1. **Splash Screen** - Animated intro with app logo
2. **Home Screen** - Grid of 100 table cards with theme toggle
3. **Table Detail Screen** - Individual table with speech functionality

### Features Implementation
- **Speech**: Uses expo-speech for text-to-speech
- **Navigation**: React Navigation with Stack Navigator
- **Storage**: AsyncStorage for theme persistence
- **Animations**: React Native Animated API

## Theme Colors

Primary: Dark Green (#1a4d2e)
- Headers and important UI elements use this color
- Background remains neutral (light/dark based on theme)
- Accent color: #52b788

## Technologies Used

- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for routing
- **Expo Speech** for text-to-speech
- **AsyncStorage** for data persistence
- **React Context** for state management

## Usage

1. App opens with an animated splash screen
2. Browse 100 multiplication tables on the home screen
3. Toggle dark/light mode using the button in the header
4. Tap any table card to view its details
5. In detail view:
   - Tap individual equations to hear them spoken
   - Use "Read Table Aloud" button to hear the entire table
   - Tap "Stop Reading" to interrupt speech

## Development

Built with best practices:
- TypeScript for type safety
- Component-based architecture
- Reusable constants
- Context API for global state
- Proper navigation typing
- Responsive design patterns

Enjoy learning multiplication tables! 📚
