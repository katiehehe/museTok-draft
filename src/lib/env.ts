interface EnvConfig {
  firebase: {
    apiKey: string
    authDomain: string
    projectId: string
    storageBucket: string
    messagingSenderId: string
    appId: string
  }
  algolia: {
    appId: string
    searchKey: string
    indexName: string
  }
  posthogKey: string | null
  muxEnvKey: string | null
}

function readEnv(key: string): string | undefined {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

const firebaseKeys = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
] as const

export function isFirebaseConfigured(): boolean {
  return firebaseKeys.every((key) => readEnv(key) !== undefined)
}

export function getEnvConfig(): EnvConfig | null {
  const apiKey = readEnv('VITE_FIREBASE_API_KEY')
  const authDomain = readEnv('VITE_FIREBASE_AUTH_DOMAIN')
  const projectId = readEnv('VITE_FIREBASE_PROJECT_ID')
  const storageBucket = readEnv('VITE_FIREBASE_STORAGE_BUCKET')
  const messagingSenderId = readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID')
  const appId = readEnv('VITE_FIREBASE_APP_ID')

  if (!apiKey || !authDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
    return null
  }

  return {
    firebase: {
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId,
    },
    algolia: {
      appId: readEnv('VITE_ALGOLIA_APP_ID') ?? '',
      searchKey: readEnv('VITE_ALGOLIA_SEARCH_KEY') ?? '',
      indexName: readEnv('VITE_ALGOLIA_INDEX_NAME') ?? 'videos',
    },
    posthogKey: readEnv('VITE_POSTHOG_KEY') ?? null,
    muxEnvKey: readEnv('VITE_MUX_ENV_KEY') ?? null,
  }
}

export function getMissingFirebaseEnvKeys(): string[] {
  return firebaseKeys.filter((key) => readEnv(key) === undefined)
}
