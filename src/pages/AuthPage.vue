<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormInput from '../components/FormInput.vue'
import BaseButton from '../components/BaseButton.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { loginDummy } from '../assets/auth'
import logoUrl from '/images/logo.svg'

const route = useRoute()
const router = useRouter()
const mode = ref(route.query.mode === 'daftar' ? 'daftar' : 'masuk')

watch(
  () => route.query.mode,
  (v) => {
    mode.value = v === 'daftar' ? 'daftar' : 'masuk'
    err.value = {}
  }
)

const login = ref({ email: 'juan@runut.id', password: 'password123' })
const reg = ref({ name: '', email: '', password: '', confirm: '' })
const err = ref({})

function switchMode(m) {
  router.replace({ path: '/masuk', query: { ...route.query, mode: m } })
}

function goAfterAuth() {
  const target = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
    ? route.query.redirect
    : '/analisis'
  router.push(target)
}

function submitLogin() {
  const e = {}
  if (!/^\S+@\S+\.\S+$/.test(login.value.email.trim())) e.email = 'Format alamat email tidak valid.'
  if (!login.value.password) e.password = 'Kata sandi wajib diisi.'
  err.value = e
  if (Object.keys(e).length) return
  loginDummy(login.value.email)
  goAfterAuth()
}

function submitRegister() {
  const f = reg.value
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Nama minimal 2 karakter.'
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Format alamat email tidak valid.'
  if (f.password.length < 8) e.password = 'Kata sandi minimal 8 karakter.'
  if (f.password !== f.confirm) e.confirm = 'Konfirmasi kata sandi tidak sama.'
  err.value = e
  if (Object.keys(e).length) return
  loginDummy(f.email, f.name)
  goAfterAuth()
}

function submitGoogleAuth() {
  err.value = {}
  loginDummy('juan@gmail.com', 'Juan')
  goAfterAuth()
}
</script>

<template>
  <section class="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-12 lg:py-16">
    <div class="grid border-4 border-black dark:border-2 dark:border-white/20 md:grid-cols-2 lg:grid-cols-[7fr_5fr]">
      <!-- Panel Kiri (tampil mulai tablet ke atas) -->
      <div class="swiss-dots hidden flex-col justify-between bg-black p-8 text-white dark:border-r-2 dark:border-white/20 dark:bg-[#050505] md:flex lg:p-12">
        <div class="flex items-center gap-3">
          <img :src="logoUrl" alt="Logo Runut" class="h-9 w-9 border-2 border-white lg:h-10 lg:w-10" />
          <span class="text-lg font-black uppercase tracking-tighter lg:text-xl">Runut</span>
        </div>
        <div>
          <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">Akun Runut</p>
          <p class="mt-3 text-3xl font-black uppercase leading-[0.95] tracking-tighter lg:mt-4 lg:text-4xl">
            Periksa<br />tulisan<br />sebelum<br />dikumpulkan.
          </p>
          <p class="mt-6 hidden max-w-xs text-sm leading-relaxed text-white/70 lg:block">
            Masuk dengan akun Anda untuk membuka halaman analisis tulisan.
          </p>
        </div>
        <p class="font-mono text-[11px] uppercase tracking-widest text-white/50">RUNUT — 2026</p>
      </div>

      <!-- Panel Form -->
      <div class="bg-white p-5 dark:bg-[#0A0A0A] md:p-8 lg:p-12">
        <div class="mb-5 flex items-center gap-2.5 border-b-2 border-black pb-4 dark:border-white/20 md:hidden">
          <img :src="logoUrl" alt="Logo Runut" class="h-8 w-8 dark:border dark:border-white/30" />
          <span class="text-base font-black uppercase tracking-tighter">Runut</span>
        </div>

        <SectionHeading>Akun</SectionHeading>

        <p
          v-if="route.query.redirect"
          class="mt-4 border-l-4 border-[#FF3000] bg-[#F2F2F2] px-3 py-2.5 text-xs font-medium text-black dark:bg-white/10 dark:text-white"
        >
          Masuk terlebih dahulu untuk membuka halaman {{ String(route.query.redirect).startsWith('/riwayat') ? 'Riwayat' : 'Analisis' }}.
        </p>

        <div class="mb-6 mt-5 grid grid-cols-2 border-2 border-black dark:border-white/25 lg:mb-8 lg:mt-6" role="tablist">
          <button
            role="tab"
            :aria-selected="mode === 'masuk'"
            @click="switchMode('masuk')"
            :class="[
              'min-h-[44px] text-xs font-bold uppercase tracking-widest',
              mode === 'masuk' ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-white hover:bg-[#F2F2F2] dark:bg-transparent dark:hover:bg-white/10',
            ]"
          >
            Masuk
          </button>
          <button
            role="tab"
            :aria-selected="mode === 'daftar'"
            @click="switchMode('daftar')"
            :class="[
              'min-h-[44px] border-l-2 border-black text-xs font-bold uppercase tracking-widest dark:border-white/25',
              mode === 'daftar' ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-white hover:bg-[#F2F2F2] dark:bg-transparent dark:hover:bg-white/10',
            ]"
          >
            Daftar
          </button>
        </div>

        <div v-if="mode === 'masuk'">
          <h1 class="text-2xl font-black uppercase tracking-tighter lg:text-3xl">Masuk</h1>
          <p class="mb-6 mt-1 text-sm text-black/60 dark:text-white/60 lg:mb-8 lg:mt-2">
            Masukkan email dan kata sandi akun Anda untuk melanjutkan.
          </p>
          <form class="space-y-4" @submit.prevent="submitLogin">
            <FormInput v-model="login.email" label="Email" type="email" icon="fa-envelope" placeholder="nama@email.com" :error="err.email" />
            <FormInput v-model="login.password" label="Kata Sandi" type="password" icon="fa-lock" placeholder="••••••••" :error="err.password" />
            <BaseButton type="submit" class="w-full">Masuk</BaseButton>
          </form>
          <div class="my-5 flex items-center gap-3">
            <span class="h-px flex-1 bg-black/20 dark:bg-white/20"></span>
            <span class="font-mono text-[11px] uppercase tracking-widest text-black/50 dark:text-white/50">atau</span>
            <span class="h-px flex-1 bg-black/20 dark:bg-white/20"></span>
          </div>
          <button
            type="button"
            @click="submitGoogleAuth"
            class="swiss-snap flex min-h-[44px] w-full items-center justify-center gap-3 border-2 border-black bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white dark:border-white/25 dark:bg-[#0D0D0D] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
          >
            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24Z" />
              <path fill="#FBBC05" d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.1Z" />
              <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.96 6.72-4.96Z" />
            </svg>
            Masuk dengan Google
          </button>
        </div>

        <div v-else>
          <h1 class="text-2xl font-black uppercase tracking-tighter lg:text-3xl">Buat Akun</h1>
          <p class="mb-6 mt-1 text-sm text-black/60 dark:text-white/60 lg:mb-8 lg:mt-2">Gratis dan selesai dalam waktu kurang dari satu menit.</p>
          <form class="space-y-4" @submit.prevent="submitRegister">
            <FormInput v-model="reg.name" label="Nama" icon="fa-user" placeholder="Nama lengkap" :error="err.name" />
            <FormInput v-model="reg.email" label="Email" type="email" icon="fa-envelope" placeholder="nama@email.com" :error="err.email" />
            <FormInput v-model="reg.password" label="Kata Sandi" type="password" icon="fa-lock" placeholder="Minimal 8 karakter" :error="err.password" />
            <FormInput v-model="reg.confirm" label="Konfirmasi Kata Sandi" type="password" icon="fa-lock" placeholder="Ulangi kata sandi" :error="err.confirm" />
            <BaseButton type="submit" class="w-full">Daftar</BaseButton>
          </form>
          <div class="my-5 flex items-center gap-3">
            <span class="h-px flex-1 bg-black/20 dark:bg-white/20"></span>
            <span class="font-mono text-[11px] uppercase tracking-widest text-black/50 dark:text-white/50">atau</span>
            <span class="h-px flex-1 bg-black/20 dark:bg-white/20"></span>
          </div>
          <button
            type="button"
            @click="submitGoogleAuth"
            class="swiss-snap flex min-h-[44px] w-full items-center justify-center gap-3 border-2 border-black bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white dark:border-white/25 dark:bg-[#0D0D0D] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
          >
            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24Z" />
              <path fill="#FBBC05" d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.1Z" />
              <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.96 6.72-4.96Z" />
            </svg>
            Daftar dengan Google
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
