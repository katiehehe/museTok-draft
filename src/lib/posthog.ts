type EventProperties = Record<string, string | number | boolean | null | undefined>

let initialized = false

// TODO: add VITE_POSTHOG_KEY and initialize posthog-js in Phase 2+.
export function initPostHog(): void {
  initialized = true
}

export function track(event: string, properties?: EventProperties): void {
  if (!initialized && import.meta.env.DEV) {
    console.debug('[PostHog stub]', event, properties)
  }
}

export function identify(userId: string, traits?: EventProperties): void {
  void userId
  void traits
}
