<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from './BaseButton.vue'
import { currentUser, logoutDummy } from '../assets/auth'
import { isDark, toggleTheme } from '../assets/theme'
import logoUrl from '/images/logo.svg'

const open = ref(false)
const route = useRoute()
const router = useRouter()
watch(() => route.fullPath, () => (open.value = false))

const links = computed(() => {
  const base = [
    { to: '/', label: 'Beranda', num: '01' },
    { to: '/tentang', label: 'Tentang', num: '02' },
    { to: '/riwayat', label: 'Riwayat', num: '03' },
  ]
  if (currentUser.value) {
    base.splice(2, 0, { to: '/analisis', label: 'Analisis', num: '03' })
    base[3].num = '04'
  }
  return base
})

function handleLogout() {
  logoutDummy()
  open.value = false
  if (route.meta.requiresAuth) router.push('/')
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-white dark:bg-black/95 dark:backdrop-blur-sm">
    <div class="h-2 bg-black dark:bg-[#FF3000]" aria-hidden="true"></div>
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between border-b-4 border-black px-4 dark:border-b-2 dark:border-white/20 sm:px-6" aria-label="Navigasi utama">
      <router-link to="/" class="flex items-center gap-2.5">
        <img :src="logoUrl" alt="Logo Runut" class="h-8 w-8 dark:border dark:border-white/30" />
        <span class="text-lg font-black uppercase tracking-tighter">Runut</span>
      </router-link>

      <ul class="hidden items-center gap-4 md:flex lg:gap-8">
        <li v-for="l in links" :key="l.to">
          <router-link
            :to="l.to"
            class="swiss-nav-link text-xs font-bold uppercase tracking-widest hover:text-black dark:hover:text-white"
            :class="$route.path === l.to ? 'text-[#FF3000]' : 'text-black dark:text-white'"
            exact-active-class="!text-[#FF3000]"
          >
            <span :data-label="l.label">{{ l.label }}</span>
          </router-link>
        </li>
      </ul>

      <div class="hidden items-center gap-3 md:flex">
        <button
          type="button"
          @click="toggleTheme"
          :aria-label="isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'"
          :title="isDark ? 'Ganti ke Tema Terang' : 'Ganti ke Tema Gelap'"
          class="swiss-snap inline-flex h-10 items-center gap-2 border-2 border-black bg-white px-3 font-mono text-xs font-bold uppercase tracking-widest text-black hover:border-[#FF3000] hover:bg-[#FF3000] hover:text-white dark:border-white/25 dark:bg-[#0D0D0D] dark:text-white dark:hover:border-[#FF3000] dark:hover:bg-[#FF3000]"
        >
          <i :class="['fa-solid text-sm', isDark ? 'fa-sun' : 'fa-moon']"></i>
          <span class="hidden lg:inline">{{ isDark ? 'Terang' : 'Gelap' }}</span>
        </button>

        <template v-if="currentUser">
          <span class="font-mono text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <i class="fa-regular fa-user mr-1.5 text-[#FF3000]"></i>{{ currentUser.name }}
          </span>
          <BaseButton variant="secondary" size="sm" @click="handleLogout">Keluar</BaseButton>
        </template>
        <template v-else>
          <router-link :to="{ path: '/masuk', query: { mode: 'masuk' } }" class="swiss-nav-link text-xs font-bold uppercase tracking-widest text-black dark:text-white">
            <span data-label="Masuk">Masuk</span>
          </router-link>
          <BaseButton :to="{ path: '/masuk', query: { mode: 'daftar' } }" size="sm">Daftar</BaseButton>
        </template>
      </div>

      <div class="flex items-center gap-2 md:hidden">
        <button
          type="button"
          @click="toggleTheme"
          :aria-label="isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'"
          class="swiss-snap flex h-11 w-11 items-center justify-center border-2 border-black bg-white text-black hover:border-[#FF3000] hover:bg-[#FF3000] hover:text-white dark:border-white/25 dark:bg-[#0D0D0D] dark:text-white"
        >
          <i :class="['fa-solid text-base', isDark ? 'fa-sun' : 'fa-moon']"></i>
        </button>
        <button
          class="flex h-11 w-11 items-center justify-center border-2 border-black dark:border-white/25 dark:bg-[#0D0D0D]"
          :aria-expanded="open"
          aria-label="Buka menu"
          @click="open = !open"
        >
          <i :class="['fa-solid text-lg transition-transform duration-200', open ? 'fa-xmark rotate-90' : 'fa-bars']"></i>
        </button>
      </div>
    </nav>

    <transition name="fade">
      <div v-if="open" class="border-b-4 border-black bg-white px-4 py-4 dark:border-b-2 dark:border-white/20 dark:bg-[#080808] md:hidden">
        <router-link
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="flex items-center justify-between border-b-2 border-black/10 px-2 py-4 text-sm font-black uppercase tracking-wide last:border-0 hover:bg-[#F2F2F2] hover:text-[#FF3000] dark:border-white/10 dark:hover:bg-white/5"
        >
          <span>{{ l.label }}</span>
          <span class="font-mono text-xs text-[#FF3000]">{{ l.num }}</span>
        </router-link>
        <div v-if="currentUser" class="mt-3 flex flex-col gap-2 border-t-2 border-black pt-4 dark:border-white/20">
          <p class="px-2 font-mono text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <i class="fa-regular fa-user mr-1.5 text-[#FF3000]"></i>{{ currentUser.name }}
          </p>
          <BaseButton variant="secondary" @click="handleLogout">Keluar</BaseButton>
        </div>
        <div v-else class="mt-3 flex flex-col gap-2 border-t-2 border-black pt-4 dark:border-white/20">
          <BaseButton :to="{ path: '/masuk', query: { mode: 'masuk' } }" variant="secondary">Masuk</BaseButton>
          <BaseButton :to="{ path: '/masuk', query: { mode: 'daftar' } }">Daftar</BaseButton>
        </div>
      </div>
    </transition>
  </header>
</template>
