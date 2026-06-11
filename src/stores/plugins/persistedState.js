/**
 * Pinia Persisted State Plugin
 * Automatically persists and restores Pinia store state to localStorage
 */

export const createPersistedStatePlugin = (options = {}) => {
  const {
    key = 'pinia-store',
    storage = localStorage,
    exclude = [],
  } = options

  return (context) => {
    const { store } = context

    // Generate storage key for this store
    const storageKey = `${key}-${store.$id}`

    // Restore state from localStorage on store creation
    try {
      const savedState = storage.getItem(storageKey)
      if (savedState) {
        const parsed = JSON.parse(savedState)
        // Only restore non-excluded state properties
        Object.keys(parsed).forEach((key) => {
          if (!exclude.includes(key)) {
            store.$patch({ [key]: parsed[key] })
          }
        })
      }
    } catch (err) {
      console.warn(`Failed to restore state for store ${store.$id}:`, err)
    }

    // Watch store state and persist to localStorage on changes
    store.$subscribe(
      (mutation, state) => {
        try {
          // Filter out excluded properties
          const stateToPersist = Object.keys(state).reduce((acc, key) => {
            if (!exclude.includes(key)) {
              acc[key] = state[key]
            }
            return acc
          }, {})

          storage.setItem(storageKey, JSON.stringify(stateToPersist))
        } catch (err) {
          console.warn(`Failed to persist state for store ${store.$id}:`, err)
        }
      },
      { detached: true }
    )
  }
}

export default createPersistedStatePlugin
