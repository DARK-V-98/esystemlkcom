// Local Firebase emulators only. No production credentials.
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import {
  connectAuthEmulator,
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  addDoc,
  collection,
  serverTimestamp,
  deleteDoc,
  getDocs,
  setLogLevel,
} from "firebase/firestore";
const projectId = "demo-esystemlk-hub",
  host = "http://127.0.0.1:9198",
  apps = [];
setLogLevel("silent");
const denied = (fn) => assert.rejects(fn, { code: "permission-denied" });
async function person(admin = false) {
  const email = crypto.randomUUID() + "@example.test",
    password = crypto.randomUUID();
  const app = initializeApp({ projectId, apiKey: "demo-esystemlk" }, email);
  apps.push(app);
  const auth = getAuth(app);
  connectAuthEmulator(auth, host, { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, "127.0.0.1", 8186);
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  const uid = user.uid;
  await denied(() => setDoc(doc(db, "hubUsers", uid), { email, name: "Test", company: "" }));
  const headers = { Authorization: "Bearer owner", "Content-Type": "application/json" };
  assert.ok(
    (
      await fetch(host + "/identitytoolkit.googleapis.com/v1/accounts:update?key=demo", {
        method: "POST",
        headers,
        body: JSON.stringify({ localId: uid, emailVerified: true }),
      })
    ).ok,
  );
  if (admin)
    assert.ok(
      (
        await fetch(
          "http://127.0.0.1:8186/v1/projects/" +
            projectId +
            "/databases/(default)/documents/hubAdmins/" +
            uid,
          { method: "PATCH", headers, body: '{"fields":{}}' },
        )
      ).ok,
    );
  await signInWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, "hubUsers", uid), { email, name: "Test", company: "" });
  return { db, email, uid, work: collection(db, "hubWork"), item: (id) => doc(db, "hubWork", id) };
}
try {
  const a = await person(),
    b = await person(),
    team = await person(true);
  await denied(() => setDoc(doc(a.db, "hubAdmins", a.uid), {}));
  await denied(() => getDoc(doc(a.db, "hubUsers", b.uid)));
  const data = {
    title: "Test project",
    brief: "Sample",
    created: serverTimestamp(),
    email: a.email,
    owner: a.uid,
    status: "Submitted",
  };
  const q = await addDoc(a.work, data);
  await denied(() => getDoc(b.item(q.id)));
  await denied(() => getDocs(b.work));
  await denied(() => updateDoc(q, { price: "1", terms: "fake", status: "Offered" }));
  await updateDoc(team.item(q.id), { price: "LKR 100", terms: "demo", status: "Offered" });
  await denied(() => updateDoc(q, { price: "0", status: "Active" }));
  await updateDoc(q, { status: "Active" });
  await denied(() => updateDoc(q, { progress: 99, update: "fake" }));
  await updateDoc(team.item(q.id), { status: "Complete", progress: 100, update: "Done" });
  const invite = await addDoc(team.work, { ...data, owner: "", status: "Invited" });
  await denied(() => getDoc(b.item(invite.id)));
  await denied(() => updateDoc(b.item(invite.id), { status: "Active", owner: b.uid }));
  assert.equal((await getDoc(a.item(invite.id))).data().status, "Invited");
  await updateDoc(a.item(invite.id), { status: "Active", owner: a.uid });
  await denied(() => deleteDoc(invite));
  console.log(
    "Verified access isolation, role protection, quotes, progress and invitation binding.",
  );
} finally {
  await Promise.all(apps.map((app) => deleteApp(app)));
}
