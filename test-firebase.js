// test-firebase.js
console.log('🔄 Testing Firebase installation...\n');

try {
  // Test Firebase App
  const { initializeApp } = require('firebase/app');
  console.log('✅ Firebase App module OK');
  
  // Test Firebase Auth
  const { getAuth } = require('firebase/auth');
  console.log('✅ Firebase Auth module OK');
  
  // Test Firebase Firestore
  const { getFirestore } = require('firebase/firestore');
  console.log('✅ Firebase Firestore module OK');
  
  console.log('\n🎉 SEMUA MODULE FIREBASE BERHASIL DILOAD!');
  console.log('\nLangkah selanjutnya:');
  console.log('1. Buat file .env dengan config Firebase');
  console.log('2. Update AuthContext.tsx dengan kode yang sudah saya berikan');
  console.log('3. Test register/login di aplikasi');
  
} catch (error) {
  console.error('\n❌ ERROR:', error.message);
  console.error('\nDetail error:', error.stack);
  
  console.log('\n🔧 Solusi:');
  console.log('1. Coba install ulang: npm install firebase@9.22.0 --save');
  console.log('2. Atau coba: npx expo install firebase');
}