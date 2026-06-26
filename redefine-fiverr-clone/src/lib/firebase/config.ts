/** Firebase web app config - set in `.env` (see `.env.example`). */
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}

/** Single source for Firebase project ID (client + server). */
export function getFirebaseProjectId(): string {
  const projectId = firebaseConfig.projectId;
  if (!projectId) {
    throw new Error(
      "Missing NEXT_PUBLIC_FIREBASE_PROJECT_ID. Add it to .env (see .env.example)."
    );
  }
  return projectId;
}

/** Web Google sign-in needs a Web app ID (`:web:`), not Android/iOS. */
export function isFirebaseWebApp(): boolean {
  return Boolean(firebaseConfig.appId?.includes(":web:"));
}

export function getFirebaseSetupIssue(): string | null {
  if (!isFirebaseConfigured()) {
    return "Firebase is not configured. Add NEXT_PUBLIC_FIREBASE_* variables to .env.";
  }
  if (!isFirebaseWebApp()) {
    return "NEXT_PUBLIC_FIREBASE_APP_ID must be from a Firebase Web app (id contains :web:). Android/iOS app IDs do not work in the browser.";
  }
  return null;
}
