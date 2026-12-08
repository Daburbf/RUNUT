import { ref } from 'vue'

const STORAGE_KEY = 'runut-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return false
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'dark') return true
  if (saved === 'light') return false
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const isDark = ref(getInitialTheme())

export function applyTheme(dark) {
  isDark.value = dark
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark)
  }
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  }
}

export function toggleTheme() {
  applyTheme(!isDark.value)
}

applyTheme(isDark.value)
