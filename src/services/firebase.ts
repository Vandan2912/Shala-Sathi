import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
  signInWithPhoneNumber,
  PhoneAuthProvider,
  signInWithCredential,
  signOut as fbSignOut,
  ConfirmationResult,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { getStorage, ref, getDownloadURL } from "firebase/storage";

export const firebaseConfig = {
  apiKey: "AIzaSyDuqnGL9OSvaOe0gyQV7DnfPRN_X6ToDK8",
  authDomain: "shalasathi-d9c25.firebaseapp.com",
  projectId: "shalasathi-d9c25",
  storageBucket: "shalasathi-d9c25.firebasestorage.app",
  messagingSenderId: "212301097066",
  appId: "1:212301097066:web:cc797afb6b66d27d254213",
  measurementId: "G-J1T6VSNMQD",
};

const appAlreadyInitialized = getApps().length > 0;
const firebaseApp = appAlreadyInitialized ? getApp() : initializeApp(firebaseConfig);

export const auth = appAlreadyInitialized
  ? getAuth(firebaseApp)
  : initializeAuth(firebaseApp, {
      persistence: getReactNativePersistence(AsyncStorage),
    });

export const db = getFirestore(firebaseApp);
export const storage = getStorage(firebaseApp);

// ── Auth ──────────────────────────────────────────────
export const sendOTP = (phoneNumber: string, appVerifier: any): Promise<ConfirmationResult> =>
  signInWithPhoneNumber(auth, phoneNumber, appVerifier);

export const confirmOTP = (verificationId: string, code: string) =>
  signInWithCredential(auth, PhoneAuthProvider.credential(verificationId, code));

export const signOut = () => fbSignOut(auth);
export const currentUser = () => auth.currentUser;

// ── Standards / Subjects / Years / PDFs ───────────────
export const fetchStandards = async () => {
  const snap = await getDocs(query(collection(db, "standards"), orderBy("order")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const fetchSubjects = async (standardId: string) => {
  const snap = await getDocs(
    query(collection(db, "standards", standardId, "subjects"), orderBy("name")),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const fetchYears = async (standardId: string, subjectId: string) => {
  const snap = await getDocs(
    query(
      collection(db, "standards", standardId, "subjects", subjectId, "years"),
      orderBy("year", "desc"),
    ),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const fetchPDFs = async (standardId: string, subjectId: string, yearId: string) => {
  const snap = await getDocs(
    query(
      collection(db, "standards", standardId, "subjects", subjectId, "years", yearId, "pdfs"),
      orderBy("title"),
    ),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getPDFDownloadURL = (storagePath: string) =>
  getDownloadURL(ref(storage, storagePath));

// ── Bhasha Vibhag ──────────────────────────────────────
export const fetchBhashaCategories = async () => {
  const snap = await getDocs(query(collection(db, "bhasha_vibhag"), orderBy("order")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const fetchBhashaTopics = async (categoryId: string) => {
  const snap = await getDocs(
    query(collection(db, "bhasha_vibhag", categoryId, "topics"), orderBy("title")),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const fetchBhashaContent = async (categoryId: string, topicId: string) => {
  const snap = await getDoc(doc(db, "bhasha_vibhag", categoryId, "topics", topicId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

// ── Bookmarks ─────────────────────────────────────────
export const addBookmark = async (uid: string, item: object) => {
  await addDoc(collection(db, "users", uid, "bookmarks"), {
    ...item,
    createdAt: serverTimestamp(),
  });
};

export const removeBookmark = (uid: string, bookmarkId: string) =>
  deleteDoc(doc(db, "users", uid, "bookmarks", bookmarkId));

export const fetchBookmarks = async (uid: string) => {
  const snap = await getDocs(
    query(collection(db, "users", uid, "bookmarks"), orderBy("createdAt", "desc")),
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ── Admin ─────────────────────────────────────────────
export const isAdmin = async (uid: string) => {
  const snap = await getDoc(doc(db, "admins", uid));
  return snap.exists();
};
