import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  inMemoryPersistence,
  setPersistence,
  type Auth,
} from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig, isFirebaseConfigured } from "./config";

let app: FirebaseApp | undefined;
let db: Firestore | undefined;
let auth: Auth | undefined;
let authPersistencePromise: Promise<void> | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  if (!app) {
    app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirestoreDb(): Firestore | null {
  if (!isFirebaseConfigured()) return null;
  if (!db) {
    const firebaseApp = getFirebaseApp();
    if (!firebaseApp) return null;
    db = getFirestore(firebaseApp);
  }
  return db;
}

export function getFirebaseAuth(): Auth | null {
  if (!isFirebaseConfigured()) return null;
  if (!auth) {
    const firebaseApp = getFirebaseApp();
    if (!firebaseApp) return null;
    auth = getAuth(firebaseApp);
    if (typeof window !== "undefined" && !authPersistencePromise) {
      authPersistencePromise = setPersistence(auth, browserLocalPersistence).catch(() =>
        setPersistence(auth!, inMemoryPersistence).catch(() => undefined)
      );
    }
  }
  return auth;
}

export async function ensureFirebaseAuthPersistence(): Promise<void> {
  const firebaseAuth = getFirebaseAuth();
  if (!firebaseAuth || typeof window === "undefined") return;
  if (!authPersistencePromise) {
    authPersistencePromise = setPersistence(firebaseAuth, browserLocalPersistence).catch(() =>
      setPersistence(firebaseAuth, inMemoryPersistence).catch(() => undefined)
    );
  }
  await authPersistencePromise;
}
