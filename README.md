# 🍳 CookBook App
 
## 👨‍💻 Students
 
- **Daniel Felipe Valdés Viloria**
- **Kevin Alexis Parra Marulanda**
 
---
 
## 📖 Description
 
**CookBook** is a mobile application developed with **React Native CLI** designed to manage and explore traditional Colombian recipes. It features a complete navigation system, including a recipe catalog, detailed preparation guides, and a functional registration form for new culinary entries.
 
---
 
## 🚀 Installation and Execution
 
Follow these steps to set up and run the project in your local development environment:
 
### 1. Clone the repository
 
```bash
git clone [https://github.com/DanielViloria855/CookBook.git]
```
 
### 2. Install dependencies
 
```bash
cd CookBookApp
npm install
```
 
### 3. Run on Android
 
Make sure you have an emulator running or a physical device connected via ADB.
 
```bash
npx react-native run-android
```
 
### 4. Run on iOS
 
Make sure you have Xcode installed and a simulator available (macOS only).
 
```bash
cd ios
pod install
cd ..
npx react-native run-ios
```
 
> **Note:** iOS development requires a Mac with Xcode 13 or higher installed.
 
---
 
## 🛠️ Technologies Used
 
| Technology | Description |
|---|---|
| **React Native CLI** | Core framework for cross-platform mobile development |
| **React Navigation** | Implemented using `@react-navigation/bottom-tabs` and `@react-navigation/native-stack` |
| **React Hooks** | Advanced use of `useState` and `useEffect` (including cleanup functions for performance) |
| **JavaScript (ES6+)** | For application logic and component structure |
| **StyleSheet** | Modular styling architecture with separated files per screen |