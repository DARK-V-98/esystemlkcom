"use client";
import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signOut,
  sendEmailVerification,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  updateProfile,
  type User,
} from "firebase/auth";
import { Logo } from "@/components/logo/Logo";
import { Eye, EyeOff, ArrowUpRight } from "lucide-react";
import { connect, local, type Service } from "./firebase";
import Earth, { GoogleIcon } from "./Earth";
import Board from "./Board";
import s from "./hub.module.css";

function Login({ service, user }: { service: Service; user: User | null }) {
  const { auth } = service;
  const [mode, set] = useState(location.search.includes("invite=") ? "register" : "login"),
    [see, show] = useState(false),
    [remember, keep] = useState(false),
    [pass, password] = useState(""),
    [message, tell] = useState(""),
    [busy, wait] = useState(false);
  const reset = mode === "reset",
    signup = mode === "register";
  const switchTo = (m: string) => {
    set(m);
    tell("");
    password("");
  };
  async function run(action: () => Promise<unknown>) {
    wait(true);
    tell("");
    try {
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      await action();
    } catch (e) {
      const code = (e as { code?: string }).code;
      tell(
        code === "auth/email-already-in-use"
          ? "Already have an account? Sign in or reset your password."
          : code === "auth/invalid-credential"
            ? "Check your email and password."
            : code === "auth/too-many-requests"
              ? "Too many attempts. Please wait before trying again."
              : code === "auth/weak-password"
                ? "Please use a stronger password."
                : "Could not complete this step. " + (code || "Check your connection."),
      );
    } finally {
      wait(false);
    }
  }
  return (
    <div className={s.login}>
      <Earth />
      <div className={s.form}>
        {user ? (
          <>
            <h2>Confirm your email</h2>
            <p>Open the verification link for {user.email}, then return here.</p>
            {local && (
              <a href="http://127.0.0.1:4016/auth" target="_blank" rel="noreferrer">
                Local emulator accounts ↗
              </a>
            )}
            <button
              className={s.primary}
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await user.reload();
                  if (user.emailVerified) {
                    await user.getIdToken(true);
                    location.reload();
                  } else tell("Your email is still unverified.");
                })
              }
            >
              I’ve verified my email
            </button>
            <button
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await sendEmailVerification(user);
                  tell("Verification link requested.");
                })
              }
            >
              Resend link
            </button>
            <button onClick={() => signOut(auth)}>Use another account</button>
          </>
        ) : (
          <>
            <h2>{reset ? "Reset password" : signup ? "Create account" : "Sign in to your client account"}</h2>
            <p>
              {location.search.includes("invite=")
                ? "Use the email address on your invitation."
                : reset
                  ? "Enter your account email for a reset link."
                  : "Manage projects and review offers from ESYSTEMLK."}
            </p>
            {!reset && (
              <>
                <button
                  className={s.google}
                  disabled={busy}
                  onClick={() => run(() => signInWithPopup(auth, new GoogleAuthProvider()))}
                >
                  <GoogleIcon /> Continue with Google
                </button>
                <small>or use email</small>
              </>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget),
                  email = String(f.get("email")).trim();
                void run(async () => {
                  if (reset) {
                    await sendPasswordResetEmail(auth, email);
                    tell("If this account exists, check your inbox.");
                    return;
                  }
                  if (signup) {
                    const { user: u } = await createUserWithEmailAndPassword(auth, email, pass);
                    await updateProfile(u, { displayName: String(f.get("name")).trim() });
                    await sendEmailVerification(u);
                  } else await signInWithEmailAndPassword(auth, email, pass);
                });
              }}
            >
              {signup && (
                <label>
                  Full name
                  <input required name="name" maxLength={80} autoComplete="name" />
                </label>
              )}
              <label>
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                />
              </label>
              {!reset && (
                <>
                  <label>
                    Password
                    <span className={s.password}>
                      <input
                        type={see ? "text" : "password"}
                        required
                        minLength={signup ? 8 : 1}
                        value={pass}
                        autoComplete={signup ? "new-password" : "current-password"}
                        onChange={(e) => password(e.target.value)}
                      />
                      <button
                        type="button"
                        aria-label={see ? "Hide password" : "Show password"}
                        onClick={() => show(!see)}
                      >
                        {see ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </span>
                  </label>
                  {signup && <p>Use at least 8 characters.</p>}
                  <label className={s.check}>
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => keep(e.target.checked)}
                    />
                    Stay signed in on this device
                  </label>
                </>
              )}
              <button disabled={busy} className={s.primary}>
                {busy
                  ? "Working…"
                  : reset
                    ? "Send reset link"
                    : signup
                      ? "Create account"
                      : "Sign in"}{" "}
                <ArrowUpRight size={18} />
              </button>
            </form>
            <div className={s.row}>
              <button onClick={() => switchTo(mode === "login" ? "register" : "login")}>
                {mode === "login" ? "Create account" : "Back to sign in"}
              </button>
              {mode === "login" && (
                <button onClick={() => switchTo("reset")}>Forgot password?</button>
              )}
            </div>
          </>
        )}
        <output>{message}</output>
      </div>
    </div>
  );
}
export default function Hub({ route }: { route: string }) {
  const [session, set] = useState<{ service: Service; user: User | null } | null>(),
    [failed, fail] = useState(false);
  useEffect(() => {
    const service = connect();
    if (!service) {
      fail(true);
      return;
    }
    return onAuthStateChanged(
      service.auth,
      (user) => set({ service, user }),
      () => fail(true),
    );
  }, []);
  const user = session?.user;
  useEffect(() => {
    if (user?.emailVerified && route === "login") location.replace("/dashboard" + location.search);
  }, [user, route]);
  return (
    <div className={s.hub} data-login={!user?.emailVerified}>
      <div className={s.top}>
        <a href="/">
          <Logo /> <span>ESYSTEMLK</span>
        </a>
        {local && <small>Local test environment</small>}
        {user && (
          <button
            onClick={() => {
              sessionStorage.removeItem("es-brief");
              void signOut(session.service.auth);
            }}
          >
            Sign out
          </button>
        )}
      </div>
      {failed ? (
        <p>
          Sign-in isn’t available here yet. <a href="/#contact">Contact ESYSTEMLK</a>
        </p>
      ) : !session ? (
        <p>Connecting…</p>
      ) : user?.emailVerified ? (
        route === "login" ? (
          <p>Opening your hub…</p>
        ) : (
          <Board key={user.uid} service={session.service} user={user} admin={route === "admin"} />
        )
      ) : (
        <Login service={session.service} user={session.user} />
      )}
    </div>
  );
}
