# Ardya Models - 3D Model Viewer App

A modern React Native app built with Expo for browsing and viewing 3D models in AR.

## 🚀 Features

- **Browse 3D Models**: View a collection of 3D models with preview images, tags, and metadata
- **3D Viewer**: Interactive 3D model viewer with rotation and zoom
- **AR Ready**: Placeholder for AR functionality (ARKit/ARCore integration)
- **Modern UI**: Neumorphic design with smooth animations
- **Filtering**: Filter models by type (All, My Scans, Studio)
- **Stats Dashboard**: View total models, recent additions, and storage size

## 📱 Tech Stack

- **Expo SDK 55** - React Native framework
- **React Navigation** - Navigation library
- **expo-gl** - OpenGL ES bindings
- **expo-three** - Three.js integration for Expo
- **three.js** - 3D graphics library
- **GLTFLoader** - Load .glb 3D models

## 🛠️ Installation

1. Clone the repository:
```bash
cd ardya-models
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

4. Run on your device:
   - **iOS**: Press `i` or scan QR code with Camera app
   - **Android**: Press `a` or scan QR code with Expo Go app
   - **Web**: Press `w`

## 📁 Project Structure

```
ardya-models/
├── src/
│   ├── components/
│   │   ├── ModelCard.js       # Model list item component
│   │   └── StatsCard.js       # Statistics card component
│   ├── screens/
│   │   ├── HomeScreen.js      # Main screen with model list
│   │   └── ModelViewerScreen.js # 3D model viewer screen
│   ├── data/
│   │   └── models.js          # Model data and IPFS integration placeholder
│   └── utils/                 # Utility functions (future)
├── assets/                    # Images and icons
├── App.js                     # Main app component with navigation
├── app.json                   # Expo configuration
└── package.json              # Dependencies
```

## 🎨 UI Components

### HomeScreen
- App title and subtitle
- Search bar (UI only)
- Tab navigation (All Models, My Scans, Studio)
- Statistics cards (Total Models, Recent, Size)
- Scrollable model list with cards

### ModelViewerScreen
- 3D model viewer with Three.js
- Auto-rotation and gesture controls
- Model information display
- "View in AR" button (placeholder)
- Back navigation

### ModelCard
- Preview image
- Model name
- Tags
- File size and date
- Navigation arrow

## 🔮 Future Features

### Web Studio Integration

The app is designed to integrate with a web-based 3D model studio:

```javascript
// Future implementation in src/data/models.js
function getModelUrl(model) {
  // Will fetch from IPFS via Pinata
  return `https://gateway.pinata.cloud/ipfs/${model.ipfsHash}`;
}
```

**Integration Plan:**
1. Models uploaded via web studio
2. Stored on IPFS using Pinata
3. Mobile app fetches dynamic URLs
4. Local caching for offline access

### AR Mode

AR functionality will support:
- **iOS**: ARKit for surface detection and model placement
- **Android**: ARCore for AR experiences
- **Fallback**: 3D viewer for unsupported devices

**Implementation Notes:**
- Check device AR capabilities
- Launch AR session with model
- Place model on detected surfaces
- Scale and rotate gestures

## 🧪 Testing

### iOS
```bash
npx expo run:ios
```

### Android
```bash
npx expo run:android
```

### Web
```bash
npx expo start --web
```

## 📦 Model Data

Models are currently hardcoded in `src/data/models.js`:

```javascript
{
  id: "1",
  name: "Astronaut",
  modelUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  image: "https://images.unsplash.com/photo-1657969418028-3be399356ad6",
  tags: ["Space", "Character"],
  size: "12.5 MB",
  date: "Nov 18",
  type: "studio"
}
```

## 🎯 Performance Optimization

- **Async Model Loading**: Models load asynchronously with loading indicators
- **Resource Cleanup**: Three.js resources properly disposed on unmount
- **Optimized Rendering**: Efficient render loop with requestAnimationFrame
- **Image Caching**: Preview images cached by React Native

## ⚠️ Known Limitations

- AR functionality is placeholder only
- No actual scanning feature
- No upload capability
- Models loaded from external URLs (not IPFS yet)
- Search bar is UI only (no filtering logic)

## 🔧 Troubleshooting

### Android Build Issues
If you encounter issues on Android:
```bash
cd android
./gradlew clean
cd ..
npx expo run:android
```

### iOS Build Issues
```bash
cd ios
pod install
cd ..
npx expo run:ios
```

### Three.js Loading Issues
Ensure you have a stable internet connection for loading external .glb models.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ using Expo and React Native