<script setup>
import { currentUser } from '../assets/auth'
import logoUrl from '/images/logo.svg'
</script>

<template>
  <footer class="relative z-10 mt-16 bg-black text-white dark:border-t-2 dark:border-white/15 dark:bg-[#050505]">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 md:py-16">
      <div>
        <div class="flex items-center gap-2.5">
          <img :src="logoUrl" alt="Logo Runut" class="h-8 w-8 border-2 border-white" />
          <span class="text-xl font-black uppercase tracking-tighter">Runut</span>
        </div>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
          Buat mengecek tulisan sebelum dikumpulkan. Tempel teks, lihat yang janggal, perbaiki satu per satu.
        </p>
        <p class="mt-6 font-mono text-[11px] uppercase tracking-widest text-white/40">© 2026 Runut · Balikpapan</p>
      </div>

      <nav aria-label="Tautan footer">
        <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">Indeks Halaman</p>
        <ul class="mt-4 space-y-3 text-sm font-bold uppercase tracking-wide">
          <li><router-link to="/" class="hover:text-[#FF3000]">Beranda</router-link></li>
          <li><router-link to="/tentang" class="hover:text-[#FF3000]">Tentang</router-link></li>
          <li v-if="currentUser"><router-link to="/analisis" class="hover:text-[#FF3000]">Analisis</router-link></li>
          <li v-if="currentUser"><router-link to="/riwayat" class="hover:text-[#FF3000]">Riwayat</router-link></li>
        </ul>
      </nav>

      <div>
        <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">Kontak</p>
        <div class="mt-4 flex gap-2">
          <a href="https://github.com/Daburbf/RUNUT" target="_blank" rel="noopener noreferrer" aria-label="GitHub Runut" title="GitHub" class="flex h-11 w-11 items-center justify-center border-2 border-white/30 transition-colors duration-150 hover:border-[#FF3000] hover:bg-[#FF3000]">
            <i class="fa-brands fa-github text-lg"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram Runut" title="Instagram" class="flex h-11 w-11 items-center justify-center border-2 border-white/30 transition-colors duration-150 hover:border-[#FF3000] hover:bg-[#FF3000]">
            <i class="fa-brands fa-instagram text-lg"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Runut" title="LinkedIn" class="flex h-11 w-11 items-center justify-center border-2 border-white/30 transition-colors duration-150 hover:border-[#FF3000] hover:bg-[#FF3000]">
            <i class="fa-brands fa-linkedin-in text-lg"></i>
          </a>
        </div>
        <p class="mt-4 font-mono text-[11px] uppercase tracking-widest text-white/40">halo@runut.id</p>
      </div>
    </div>
    <div class="h-2 bg-[#FF3000]" aria-hidden="true"></div>
  </footer>
</template>
