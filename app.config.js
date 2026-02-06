export default {
  expo: {
    name: "Fitway - Fitness App",
    slug: "fitway",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    assetBundlePatterns: ["**/*"],
    
    // WEB ONLY CONFIG
    web: {
      bundler: "metro",
      output: "static"
    },
    
    plugins: ["expo-router"],
    
    // FIREBASE CONFIG (pakai dummy biar tidak error)
    extra: {
      firebase: {
        apiKey: "demo-key-123",
        authDomain: "demo.firebaseapp.com",
        projectId: "demo-project",
        storageBucket: "demo.appspot.com",
        messagingSenderId: "123456789",
        appId: "1:123456789:web:demo123"
      }
    },
    
    // SDK VERSION
    sdkVersion: "51.0.0"
  }
};