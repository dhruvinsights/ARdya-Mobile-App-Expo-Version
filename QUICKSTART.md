# Quick Start Guide - Ardya Models

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
cd ardya-models
npm install
```

### 2. Start Development Server
```bash
npx expo start
```

### 3. Run on Device
- **iOS Simulator**: Press `i`
- **Android Emulator**: Press `a`
- **Physical Device**: Scan QR code with Expo Go app
- **Web Browser**: Press `w`

## 📱 Testing the App

### Home Screen Features
1. Browse 6 pre-loaded 3D models
2. View statistics (Total Models: 6, Recent: 2, Size: 57MB)
3. Filter by tabs: All Models, My Scans, Studio
4. Tap any model card to view in 3D

### 3D Viewer Features
1. Model auto-rotates on load
2. Drag to manually rotate
3. Pinch to zoom (mobile)
4. Tap "View in AR" to see AR placeholder message
5. Tap "Back" to return to home

## 🎨 UI Highlights

- **Neumorphic Design**: Soft shadows and rounded cards
- **Smooth Animations**: Gesture-based interactions
- **Modern Layout**: Clean spacing and typography
- **Gradient Button**: Blue to green AR button

## 🔧 Troubleshooting

### Metro Bundler Issues
```bash
npx expo start --clear
```

### iOS Build Issues
```bash
cd ios && pod install && cd ..
npx expo run:ios
```

### Android Build Issues
```bash
cd android && ./gradlew clean && cd ..
npx expo run:android
```

### 3D Model Not Loading
- Check internet connection
- Model URLs are external (modelviewer.dev)
- Wait for loading indicator to complete

## 📦 What's Included

✅ 6 Sample 3D models (.glb format)
✅ Interactive 3D viewer with Three.js
✅ Navigation between screens
✅ Neumorphic UI components
✅ AR placeholder functionality
✅ Model filtering by type
✅ Statistics dashboard

## 🔮 Future Integration

### Web Studio (Coming Soon)
- Upload models via web interface
- Store on IPFS using Pinata
- Dynamic model URLs
- Offline caching

### AR Mode (Coming Soon)
- ARKit support (iOS)
- ARCore support (Android)
- Surface detection
- Model placement and scaling

## 📝 Notes

- Search bar is UI only (no filtering logic yet)
- No scanning feature implemented
- No upload capability
- Models load from external URLs
- AR is placeholder only

## 🎯 Next Steps

1. Test on physical device for best experience
2. Try all 6 models in 3D viewer
3. Explore tab filtering
4. Check model information display
5. Test AR button (shows placeholder alert)

## 💡 Tips

- **Best Performance**: Test on physical device
- **3D Viewer**: Works best with stable internet
- **AR Testing**: Requires ARKit/ARCore capable device (future)
- **Development**: Use Expo Go for quick testing

---

Need help? Check README.md for detailed documentation.