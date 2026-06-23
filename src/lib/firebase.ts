import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'
import { getStorage, type FirebaseStorage } from 'firebase/storage'
import { getEnvConfig, isFirebaseConfigured } from './env'

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let storage: FirebaseStorage | null = null

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) {
    return null
  }

  if (!app) {
    const config = getEnvConfig()
    if (!config) {
      return null
    }
    app = initializeApp(config.firebase)
  }

  return app
}

export function getFirebaseAuth(): Auth | null {
  const firebaseApp = getFirebaseApp()
  if (!firebaseApp) {
    return null
  }

  auth ??= getAuth(firebaseApp)
  return auth
}

export function getFirestoreDb(): Firestore | null {
  const firebaseApp = getFirebaseApp()
  if (!firebaseApp) {
    return null
  }

  db ??= getFirestore(firebaseApp)
  return db
}

export function getFirebaseStorage(): FirebaseStorage | null {
  const firebaseApp = getFirebaseApp()
  if (!firebaseApp) {
    return null
  }

  storage ??= getStorage(firebaseApp)
  return storage
}

export { isFirebaseConfigured, getMissingFirebaseEnvKeys } from './env'
