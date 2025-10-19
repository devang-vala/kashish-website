import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const firebaseAdminConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
};

// Only initialize if all required environment variables are present
if (!getApps().length && firebaseAdminConfig.projectId && firebaseAdminConfig.clientEmail && firebaseAdminConfig.privateKey) {
  try {
    initializeApp({
      credential: cert(firebaseAdminConfig),
    });
  } catch (error) {
    console.warn('Firebase Admin initialization failed:', error.message);
    console.warn('Please check your Firebase Admin environment variables.');
  }
} else if (!getApps().length) {
  console.warn('Firebase Admin not initialized: missing environment variables');
  console.warn('Please set NEXT_PUBLIC_FIREBASE_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, and FIREBASE_ADMIN_PRIVATE_KEY');
}

export const adminAuth = getAuth();
export const adminDb = getFirestore();
