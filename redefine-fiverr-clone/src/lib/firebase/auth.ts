import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "./client";
import { getFirebaseSetupIssue } from "./config";

export type { User };

export function subscribeToAuthState(callback: (user: User | null) => void): () => void {
  const auth = getFirebaseAuth();
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const setupIssue = getFirebaseSetupIssue();
  if (setupIssue) throw new Error(setupIssue);

  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Firebase Auth is not available. Check your .env configuration.");
  }

  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  const auth = getFirebaseAuth();
  if (!auth) return;
  // Clear RS256 session cookies first to immediately revoke middleware-protected access.
  try {
    await fetch("/api/v1/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
  } catch {
    // Ignore cookie-clear failures; Firebase signOut still clears client auth state.
  }
  await signOut(auth);
}

export function getAuthErrorMessage(error: unknown): string {
  const code = (error as { code?: string })?.code;

  switch (code) {
    case "auth/invalid-email":
      return "Invalid email format.";
    case "auth/missing-password":
      return "Password is required.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/operation-not-allowed":
      return "Email/password sign-in is not enabled in Firebase Console.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Sign in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    default:
      break;
  }

  const message = (error as { message?: string })?.message ?? "";
  if (message.includes("under review")) {
    return "Your application is under review. You can sign in after an admin approves your account.";
  }
  if (message.includes("rejected")) {
    return "Your application was rejected. You cannot sign in.";
  }

  if (error instanceof Error) return error.message;
  return "Sign-in failed. Please try again.";
}
