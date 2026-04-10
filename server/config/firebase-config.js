import admin from 'firebase-admin';

// Initialize Firebase Admin with credentials
try {
  // admin.initializeApp({
  //   credential: admin.credential.cert(serviceAccount)
  // });
  
  // NOTE: Uncomment and set up service account config for real Admin SDK usage
  // console.log('Firebase Admin Initialized');
} catch (error) {
  console.error('Firebase Admin Initialization Error:', error);
}

export default admin;
