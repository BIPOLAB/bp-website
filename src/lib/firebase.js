// src/lib/firebase.js
import { initializeApp } from 'firebase/app'
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  signOut, onAuthStateChanged, setPersistence, browserLocalPersistence,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendEmailVerification, updateProfile
} from 'firebase/auth'
import {
  getFirestore, doc, setDoc, getDoc, onSnapshot, serverTimestamp, updateDoc
} from 'firebase/firestore'
import {
  getStorage, ref, uploadBytesResumable, getDownloadURL
} from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getFirestore(app)
//export const storage = getStorage(app, 'gs://bipolab-d8a86.appspot.com')
export const storage = getStorage(app) // asegúrate que el bucket en .env es *.appspot.com

setPersistence(auth, browserLocalPersistence)

// ---------- Google ----------
export async function signInWithGoogle() {
  try { return await signInWithPopup(auth, provider) }
  catch (e) {
    if (e?.code === 'auth/popup-blocked' || e?.code === 'auth/popup-closed-by-user') {
      await signInWithRedirect(auth, provider)
      return
    }
    throw e
  }
}

export function signOutFirebase() { return signOut(auth) }
export { onAuthStateChanged }

// ---------- Email / Password ----------
export async function registerWithEmail(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  try { await sendEmailVerification(cred.user) } catch {}
  // asegura doc en Firestore
  await setDoc(doc(db, 'users', cred.user.uid), {
    email,
    displayName: cred.user.displayName ?? email.split('@')[0],
    photoURL: cred.user.photoURL ?? null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }, { merge: true })
  return cred
}

export async function loginWithEmail(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  // opcional: asegurar doc existe
  await setDoc(doc(db, 'users', cred.user.uid), {
    email: cred.user.email,
    displayName: cred.user.displayName ?? cred.user.email?.split('@')[0],
    photoURL: cred.user.photoURL ?? null,
    updatedAt: serverTimestamp(),
  }, { merge: true })
  return cred
}

export async function setDisplayName(user, name) {
  try {
    await updateProfile(user, { displayName: name })
    await updateDoc(doc(db, 'users', user.uid), { displayName: name, updatedAt: serverTimestamp() })
  } catch {}
}


// ---------- Avatar: subir y asociar ----------
// Sube archivo a Storage y devuelve downloadURL
export function uploadAvatar(file, uid, onProgress) {
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const storageRef = ref(storage, `avatars/${uid}/${file.name}`) 
  
  const task = uploadBytesResumable(storageRef, file, { contentType: file.type })
  

   return new Promise((resolve, reject) => {
    task.on('state_changed',
      snap => onProgress?.(Math.round(100 * snap.bytesTransferred / snap.totalBytes)),
      err => reject(err),
      async () => resolve(await getDownloadURL(task.snapshot.ref))
    )
  })
}

// Guarda la URL en Auth y en Firestore
export async function applyAvatarToProfile(user, photoURL) {
  await updateProfile(user, { photoURL })
  await updateDoc(doc(db, 'users', user.uid), { photoURL, updatedAt: serverTimestamp() })
}

// Suscripción al doc del usuario (para reflejar cambios en tiempo real)
export function subscribeUserDoc(uid, cb) {
  const refDoc = doc(db, 'users', uid)
  return onSnapshot(refDoc, (snap) => cb(snap.exists() ? snap.data() : null))
}
