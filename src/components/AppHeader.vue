<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from './BaseButton.vue'
import { currentUser, logoutDummy } from '../assets/auth'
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
  <header class="sticky top-0 z-40 bg-white">
    <div class="h-2 bg-black" aria-hidden="true"></div>
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between border-b-4 border-black px-4 sm:px-6" aria-label="Navigasi utama">
      <router-link to="/" class="flex items-center gap-2.5">
        <img :src="logoUrl" alt="Logo Runut" class="h-8 w-8" />
        <span class="text-lg font-black uppercase tracking-tighter">Runut</span>
      </router-link>

      <ul class="hidden items-center gap-4 md:flex lg:gap-8">
        <li v-for="l in links" :key="l.to">
          <router-link
            :to="l.to"
            class="swiss-nav-link text-xs font-bold uppercase tracking-widest hover:text-black"
            :class="$route.path === l.to ? 'text-[#FF3000]' : 'text-black'"
            exact-active-class="!text-[#FF3000]"
          >
            <span :data-label="l.label">{{ l.label }}</span>
          </router-link>
        </li>
      </ul>

      <div v-if="currentUser" class="hidden items-center gap-3 md:flex">
        <span class="font-mono text-xs font-bold uppercase tracking-wider text-black">
          <i class="fa-regular fa-user mr-1.5 text-[#FF3000]"></i>{{ currentUser.name }}
        </span>
        <BaseButton variant="secondary" size="sm" @click="handleLogout">Keluar</BaseButton>
      </div>
      <div v-else class="hidden items-center gap-3 md:flex">
        <router-link :to="{ path: '/masuk', query: { mode: 'masuk' } }" class="swiss-nav-link text-xs font-bold uppercase tracking-widest text-black">
          <span data-label="Masuk">Masuk</span>
        </router-link>
        <BaseButton :to="{ path: '/masuk', query: { mode: 'daftar' } }" size="sm">Daftar</BaseButton>
      </div>

      <button
        class="flex h-11 w-11 items-center justify-center border-2 border-black md:hidden"
        :aria-expanded="open"
        aria-label="Buka menu"
        @click="open = !open"
      >
        <i :class="['fa-solid text-lg transition-transform duration-200', open ? 'fa-xmark rotate-90' : 'fa-bars']"></i>
      </button>
    </nav>

    <transition name="fade">
      <div v-if="open" class="border-b-4 border-black bg-white px-4 py-4 md:hidden">
        <router-link
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="flex items-center justify-between border-b-2 border-black/10 px-2 py-4 text-sm font-black uppercase tracking-wide last:border-0 hover:bg-[#F2F2F2] hover:text-[#FF3000]"
        >
          <span>{{ l.label }}</span>
          <span class="font-mono text-xs text-[#FF3000]">{{ l.num }}</span>
        </router-link>
        <div v-if="currentUser" class="mt-3 flex flex-col gap-2 border-t-2 border-black pt-4">
          <p class="px-2 font-mono text-xs font-bold uppercase tracking-wider text-black">
            <i class="fa-regular fa-user mr-1.5 text-[#FF3000]"></i>{{ currentUser.name }}
          </p>
          <BaseButton variant="secondary" @click="handleLogout">Keluar</BaseButton>
        </div>
        <div v-else class="mt-3 flex flex-col gap-2 border-t-2 border-black pt-4">
          <BaseButton :to="{ path: '/masuk', query: { mode: 'masuk' } }" variant="secondary">Masuk</BaseButton>
          <BaseButton :to="{ path: '/masuk', query: { mode: 'daftar' } }">Daftar</BaseButton>
        </div>
      </div>
    </transition>
  </header>
</template>
