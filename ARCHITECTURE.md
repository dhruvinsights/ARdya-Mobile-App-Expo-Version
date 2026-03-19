# Architecture Documentation - Ardya Models

## 📐 Project Architecture

### Overview
Ardya Models is built using a modular architecture with clear separation of concerns:
- **Screens**: UI containers for different app views
- **Components**: Reusable UI elements
- **Data**: Model definitions and data management
- **Navigation**: React Navigation stack

## 🗂️ Directory Structure

```
ardya-models/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ModelCard.js     # Individual model card
│   │   └── StatsCard.js     # Statistics display card
│   ├── screens/             # Screen components
│   │   ├── HomeScreen.js    # Main browsing screen
│   │   └── ModelViewerScreen.js  # 3D viewer screen
│   ├── data/                # Data layer
│   │   └── models.js        # Model data & IPFS integration
│   └── utils/               # Utility functions (future)
├── assets/                  # Static assets
├── App.js                   # Root component with navigation
├── app.json                 # Expo configuration
└── babel.config.js          # Babel configuration
```

## 🔄 Data Flow

### 1. Model Data Layer (`src/data/models.js`)
```javascript
MODELS Array → getModelUrl() → Component
```

**Current Implementation:**
- Hardcoded array of 6 models
- Each model has: id, name, modelUrl, image, tags, size, date, type

**Future Implementation:**
```javascript
// Will fetch from IPFS via Pinata
function getModelUrl(model) {
  return `https://gateway.pinata.cloud/ipfs/${model.ipfsHash}`;
}
```

### 2. Navigation Flow
```
App.js (NavigationContainer)
  └── Stack Navigator
      ├── HomeScreen (default)
      └── ModelViewerScreen (with params)
```

### 3. Component Hierarchy

```
App
└── NavigationContainer
    └── Stack.Navigator
        ├── HomeScreen
        │   ├── SafeAreaView
        │   ├── Header (Title + Subtitle)
        │   ├── SearchBar
        │   ├── Tabs (All/Scans/Studio)
        │   ├── StatsCards (3x)
        │   └── FlatList
        │       └── ModelCard (repeated)
        └── ModelViewerScreen
            ├── SafeAreaView
            ├── Header (Back + Title)
            ├── GLView (3D Viewer)
            ├── InfoContainer
            ├── AR Button
            └── Instructions
```

## 🎨 Component Details

### ModelCard Component
**Purpose:** Display model preview in list
**Props:**
- `model`: Model object with all metadata
- `onPress`: Navigation callback

**Features:**
- Image preview with fallback
- Tag display (multiple)
- Size and date metadata
- Tap to navigate

### StatsCard Component
**Purpose:** Display statistics
**Props:**
- `label`: Stat description
- `value`: Stat value (number or string)

**Features:**
- Neumorphic design
- Centered layout
- Responsive sizing

### HomeScreen
**State Management:**
- `activeTab`: Current filter tab ('all', 'scans', 'studio')

**Features:**
- Tab-based filtering
- Dynamic statistics calculation
- FlatList with optimized rendering
- Navigation to viewer

**Calculations:**
```javascript
// Total size calculation
const totalSize = MODELS.reduce((acc, model) => 
  acc + parseFloat(model.size), 0
);

// Recent models (last 7 days)
const recentCount = MODELS.filter(model => {
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  return diffDays <= 7;
}).length;
```

### ModelViewerScreen
**State Management:**
- `loading`: Model loading state
- `error`: Error message if loading fails

**Refs:**
- `timeoutRef`: Animation frame reference
- `sceneRef`: Three.js scene
- `cameraRef`: Three.js camera
- `rendererRef`: Expo-three renderer
- `modelRef`: Loaded 3D model

**3D Setup Process:**
1. Initialize renderer with GL context
2. Create Three.js scene
3. Setup perspective camera
4. Add ambient + directional lights
5. Load GLTF model
6. Calculate bounding box
7. Center and scale model
8. Start animation loop

**Model Loading:**
```javascript
GLTFLoader → Load .glb → Calculate bounds → 
Center model → Scale to fit → Add to scene → Animate
```

**Cleanup:**
- Dispose geometries
- Dispose materials
- Clear animation frames
- Remove scene objects

## 🔌 Integration Points

### Current External Dependencies
1. **Model URLs**: modelviewer.dev (temporary)
2. **Images**: Unsplash (preview images)

### Future Integration Points
1. **IPFS/Pinata**: Model storage and retrieval
2. **Web Studio API**: Model upload and management
3. **AR Modules**: expo-three-ar or native AR
4. **Local Storage**: Model caching

## 🎯 3D Rendering Pipeline

### Initialization
```
GLView.onContextCreate
  ↓
Create Renderer (expo-three)
  ↓
Setup Scene (Three.js)
  ↓
Add Camera (PerspectiveCamera)
  ↓
Add Lights (Ambient + Directional)
  ↓
Load Model (GLTFLoader)
  ↓
Transform Model (center + scale)
  ↓
Start Animation Loop
```

### Animation Loop
```javascript
requestAnimationFrame(render)
  ↓
Rotate model (modelRef.rotation.y += 0.01)
  ↓
Render scene (renderer.render(scene, camera))
  ↓
End frame (gl.endFrameEXP())
  ↓
Loop back
```

### Model Transformation
```javascript
// 1. Calculate bounding box
const box = new THREE.Box3().setFromObject(model);

// 2. Get center point
const center = box.getCenter(new THREE.Vector3());

// 3. Get dimensions
const size = box.getSize(new THREE.Vector3());

// 4. Center model at origin
model.position.sub(center);

// 5. Scale to fit viewport
const maxDim = Math.max(size.x, size.y, size.z);
const scale = 3 / maxDim;
model.scale.multiplyScalar(scale);
```

## 🔐 Error Handling

### Model Loading Errors
- Network failures
- Invalid model format
- Parsing errors
- Display error message to user

### GL Context Errors
- Initialization failures
- Rendering errors
- Fallback to error state

## 🚀 Performance Optimizations

### FlatList Optimization
```javascript
keyExtractor={(item) => item.id}  // Stable keys
showsVerticalScrollIndicator={false}  // Cleaner UI
```

### 3D Rendering
- Single animation loop
- Efficient rotation calculation
- Proper resource cleanup
- Async model loading

### Image Loading
- React Native image caching
- Lazy loading in FlatList
- ResizeMode optimization

## 🔮 Future Architecture

### Web Studio Integration
```
Web Studio (Upload) → Pinata (IPFS) → Mobile App (Fetch)
                                    ↓
                              Local Cache (Offline)
```

### AR Architecture
```
Device Check → AR Supported?
                ├─ Yes → Launch AR Session
                │         ├─ Surface Detection
                │         ├─ Model Placement
                │         └─ Gesture Controls
                └─ No → Fallback to 3D Viewer
```

### State Management (Future)
Consider adding:
- Redux/Zustand for global state
- React Query for data fetching
- AsyncStorage for persistence

## 📊 Performance Metrics

### Target Metrics
- **App Launch**: < 2 seconds
- **Model Load**: < 3 seconds
- **Navigation**: < 300ms
- **3D Render**: 60 FPS

### Optimization Strategies
1. Code splitting
2. Image optimization
3. Model compression
4. Lazy loading
5. Memoization

## 🧪 Testing Strategy

### Unit Tests (Future)
- Component rendering
- Data transformations
- Utility functions

### Integration Tests (Future)
- Navigation flow
- Model loading
- 3D rendering

### E2E Tests (Future)
- Complete user flows
- AR functionality
- Error scenarios

---

This architecture is designed to be scalable, maintainable, and ready for future enhancements including web studio integration and full AR capabilities.