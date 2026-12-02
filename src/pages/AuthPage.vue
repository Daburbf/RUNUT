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

const login = ref({ email: 'nadia@runut.id', password: 'password123' })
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
</script>

<template>
  <section class="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-12 lg:py-16">
    <div class="grid border-4 border-black md:grid-cols-2 lg:grid-cols-[7fr_5fr]">
      <!-- Panel Kiri (tampil mulai tablet ke atas) -->
      <div class="swiss-dots hidden flex-col justify-between bg-black p-8 text-white md:flex lg:p-12">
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
            Masuk dengan akun dummy untuk membuka halaman analisis tulisan.
          </p>
        </div>
        <p class="font-mono text-[11px] uppercase tracking-widest text-white/50">RUNUT — 2026</p>
      </div>

      <!-- Panel Form -->
      <div class="bg-white p-5 md:p-8 lg:p-12">
        <div class="mb-5 flex items-center gap-2.5 border-b-2 border-black pb-4 md:hidden">
          <img :src="logoUrl" alt="Logo Runut" class="h-8 w-8" />
          <span class="text-base font-black uppercase tracking-tighter">Runut</span>
        </div>

        <SectionHeading>Akun</SectionHeading>

        <p
          v-if="route.query.redirect"
          class="mt-4 border-l-4 border-[#FF3000] bg-[#F2F2F2] px-3 py-2.5 text-xs font-medium text-black"
        >
          Masuk terlebih dahulu untuk membuka halaman Analisis.
        </p>

        <div class="mb-6 mt-5 grid grid-cols-2 border-2 border-black lg:mb-8 lg:mt-6" role="tablist">
          <button
            role="tab"
            :aria-selected="mode === 'masuk'"
            @click="switchMode('masuk')"
            :class="[
              'min-h-[44px] text-xs font-bold uppercase tracking-widest',
              mode === 'masuk' ? 'bg-black text-white' : 'bg-white hover:bg-[#F2F2F2]',
            ]"
          >
            Masuk
          </button>
          <button
            role="tab"
            :aria-selected="mode === 'daftar'"
            @click="switchMode('daftar')"
            :class="[
              'min-h-[44px] border-l-2 border-black text-xs font-bold uppercase tracking-widest',
              mode === 'daftar' ? 'bg-black text-white' : 'bg-white hover:bg-[#F2F2F2]',
            ]"
          >
            Daftar
          </button>
        </div>

        <div v-if="mode === 'masuk'">
          <h1 class="text-2xl font-black uppercase tracking-tighter lg:text-3xl">Masuk</h1>
          <p class="mb-6 mt-1 text-sm text-black/60 lg:mb-8 lg:mt-2">
            Gunakan akun dummy yang sudah terisi atau isi email bebas untuk masuk.
          </p>
          <form class="space-y-4" @submit.prevent="submitLogin">
            <FormInput v-model="login.email" label="Email" type="email" icon="fa-envelope" placeholder="nama@email.com" :error="err.email" />
            <FormInput v-model="login.password" label="Kata Sandi" type="password" icon="fa-lock" placeholder="••••••••" :error="err.password" />
            <BaseButton type="submit" class="w-full">Masuk</BaseButton>
          </form>
        </div>

        <div v-else>
          <h1 class="text-2xl font-black uppercase tracking-tighter lg:text-3xl">Buat Akun</h1>
          <p class="mb-6 mt-1 text-sm text-black/60 lg:mb-8 lg:mt-2">Gratis dan selesai dalam waktu kurang dari satu menit.</p>
          <form class="space-y-4" @submit.prevent="submitRegister">
            <FormInput v-model="reg.name" label="Nama" icon="fa-user" placeholder="Nama lengkap" :error="err.name" />
            <FormInput v-model="reg.email" label="Email" type="email" icon="fa-envelope" placeholder="nama@email.com" :error="err.email" />
            <FormInput v-model="reg.password" label="Kata Sandi" type="password" icon="fa-lock" placeholder="Minimal 8 karakter" :error="err.password" />
            <FormInput v-model="reg.confirm" label="Konfirmasi Kata Sandi" type="password" icon="fa-lock" placeholder="Ulangi kata sandi" :error="err.confirm" />
            <BaseButton type="submit" class="w-full">Daftar</BaseButton>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
