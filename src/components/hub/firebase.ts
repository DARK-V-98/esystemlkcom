import { getApps, initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
export const local =
  process.env.NODE_ENV === "development" &&
  (process.env.NEXT_PUBLIC_HUB_EMULATORS === "true" || !process.env.NEXT_PUBLIC_HUB_PROJECT_ID);
export function connect() {
  // Public Firebase browser identifiers. Access is enforced by hub.rules.
  const config = local
    ? { projectId: "demo-esystemlk-hub", apiKey: "demo-esystemlk", authDomain: "localhost" }
    : {
        projectId: process.env.NEXT_PUBLIC_HUB_PROJECT_ID,
        apiKey: process.env.NEXT_PUBLIC_HUB_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_HUB_AUTH_DOMAIN,
        appId: process.env.NEXT_PUBLIC_HUB_APP_ID,
      };
  if (!config.projectId || !config.apiKey || !config.authDomain) return null;
  const existing = getApps().find((x) => x.name === "hub");
  const app = existing || initializeApp(config, "hub"),
    auth = getAuth(app),
    db = getFirestore(app);
  if (local && !existing) {
    connectAuthEmulator(auth, "http://127.0.0.1:9198", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8186);
  }
  return { auth, db };
}
export type Service = NonNullable<ReturnType<typeof connect>>;
