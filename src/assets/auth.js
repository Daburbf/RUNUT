import { ref } from 'vue'

const STORAGE_KEY = 'runut_dummy_user'

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const currentUser = ref(loadUser())

export function loginDummy(email, name = '') {
  const displayName = name.trim() || email.split('@')[0]
  const data = { email: email.trim(), name: displayName }
  currentUser.value = data
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {}
}

export function logoutDummy() {
  currentUser.value = null
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {}
}
