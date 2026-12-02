import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Paste your Firebase Web App config values here.
// Firebase Console > Project settings > Your apps > SDK setup and configuration.
const firebaseConfig = {
  apiKey:"AIzaSyAiugg8fDx1mbM0sc3ZPdt5AacgOOVuGsU",
  authDomain: "antor-rift-gaming-platform.firebaseapp.com",
  projectId: "antor-rift-gaming-platform",
  storageBucket: "antor-rift-gaming-platform.firebasestorage.app",
  messagingSenderId: "326073566144",
  appId: "1:326073566144:web:032ecdf11ea466f7cf3e25",
  measurementId: "G-NZDL3SQ32E"
};

export const firebaseReady =
  firebaseConfig.apiKey !== "PASTE_API_KEY" &&
  firebaseConfig.projectId !== "PASTE_PROJECT_ID";

let app = null;
export const auth = firebaseReady ? getAuth((app = initializeApp(firebaseConfig))) : null;
export const db = firebaseReady ? getFirestore(app) : null;
export const storage = firebaseReady ? getStorage(app) : null;
