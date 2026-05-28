# PANDA App

A React Native mobile app built with Expo SDK 54.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React Native + Expo SDK 54 |
| Navigation | React Navigation (Native Stack + Bottom Tabs) |
| Styling | NativeWind (Tailwind CSS for React Native) |
| HTTP Client | Axios |
| Local Storage | AsyncStorage |
| Language | TypeScript |

---

## Project Structure

```
panda-app/
├── index.js                        Entry point
├── App.tsx                         Root component
├── src/
│   ├── screens/                    UI screens (Views)
│   ├── components/                 Reusable UI components
│   ├── controllers/                Business logic & data functions
│   ├── navigation/                 Navigation configuration
│   ├── services/
│   │   └── api.ts                  Axios instance (all API calls go here)
│   ├── utils/
│   │   └── storage.ts              AsyncStorage helpers
│   └── types/
│       └── index.ts                Shared TypeScript types
├── app.json                        Expo config
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
└── global.css
```

---

## How It Works

### Screens (Views)
Files inside `src/screens/` are the full-page views the user sees.
Each screen receives navigation props and calls controller functions.

### Controllers
Files inside `src/controllers/` contain the business logic:
- Fetching data from the API
- Creating, updating, deleting records
- Any logic that should not live inside the UI

### Services
`src/services/api.ts` is the single Axios instance used across the whole app.
Set your `BASE_URL` there. Auth token injection is handled via interceptors.

### Storage
`src/utils/storage.ts` wraps AsyncStorage with simple typed helpers:
`saveItem`, `getItem`, `removeItem`, `clearAll`.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npx expo start -c

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

---

## Adding a New Screen

1. Create `src/screens/MyScreen.tsx`
2. Create `src/controllers/myController.ts` with its functions
3. Register it in `src/navigation/AppNavigator.tsx`
4. Add it to the stack or tab navigator

---

## Environment

- Expo SDK 54
- React 18.3.1
- React Native 0.76.9
- Node.js 18+
- New Architecture: disabled (compatibility mode)
