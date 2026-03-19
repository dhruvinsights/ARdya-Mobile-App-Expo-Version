export const MODELS = [
  {
    id: "1",
    name: "Astronaut",
    modelUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    image: "https://images.unsplash.com/photo-1657969418028-3be399356ad6",
    tags: ["Space", "Character"],
    size: "12.5 MB",
    date: "Nov 18",
    type: "studio"
  },
  {
    id: "2",
    name: "Modern Chair",
    modelUrl: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    image: "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89",
    tags: ["Furniture", "Interior"],
    size: "8.2 MB",
    date: "Nov 17",
    type: "scan"
  },
  {
    id: "3",
    name: "Abstract Sculpture",
    modelUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    image: "https://images.unsplash.com/photo-1697446862453-6b318ec6e497",
    tags: ["Art", "Abstract"],
    size: "15.7 MB",
    date: "Nov 16",
    type: "studio"
  },
  {
    id: "4",
    name: "Product Design",
    modelUrl: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    image: "https://images.unsplash.com/photo-1709338787547-1539f8eb2c92",
    tags: ["Product"],
    size: "10 MB",
    date: "Nov 15",
    type: "studio"
  },
  {
    id: "5",
    name: "Coffee Mug",
    modelUrl: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    image: "https://images.unsplash.com/photo-1709338787547-1539f8eb2c92",
    tags: ["Kitchen"],
    size: "6 MB",
    date: "Nov 14",
    type: "scan"
  },
  {
    id: "6",
    name: "Geometric Object",
    modelUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    image: "https://images.unsplash.com/photo-1621109246687-10ae613f2d8e",
    tags: ["Geometry"],
    size: "4 MB",
    date: "Nov 13",
    type: "studio"
  }
];

/**
 * Future Web Studio Integration
 * 
 * This function will be updated to fetch model URLs from IPFS via Pinata
 * when the web studio is integrated.
 * 
 * TODO: Replace with Pinata/IPFS URL
 * Example implementation:
 * 
 * function getModelUrl(model) {
 *   // Fetch from IPFS gateway
 *   return `https://gateway.pinata.cloud/ipfs/${model.ipfsHash}`;
 * }
 * 
 * Models will be:
 * 1. Uploaded to web studio
 * 2. Stored on IPFS via Pinata
 * 3. Mobile app fetches dynamic URLs
 * 4. Cached locally for offline access
 */
export function getModelUrl(model) {
  // Currently returns hardcoded URLs
  // Will be replaced with IPFS gateway URLs from Pinata
  return model.modelUrl;
}

// Made with Bob
