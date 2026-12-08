<script setup>
import BaseButton from '../components/BaseButton.vue'
import SectionHeading from '../components/SectionHeading.vue'
import BaseCard from '../components/BaseCard.vue'
import { CATEGORIES, STEPS } from '../assets/dummyData'
import { currentUser } from '../assets/auth'
import yunaniUrl from '/images/yunani.png'

const categoryKeys = Object.keys(CATEGORIES)
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="border-b-4 border-black dark:border-b-2 dark:border-white/20">
      <div class="mx-auto grid max-w-6xl md:grid-cols-[7fr_5fr] lg:grid-cols-[8fr_4fr]">
        <div class="px-4 py-10 sm:px-6 md:py-14 lg:py-24">
          <SectionHeading>01 / Sistem — Pola Tulisan Bahasa Indonesia</SectionHeading>
          <h1 class="mt-5 text-[2.25rem] font-black uppercase leading-[1.15] tracking-tighter md:mt-6 md:text-5xl lg:text-8xl lg:leading-[1.1]">
            Tulisan Anda,<br />lebih <span class="mt-2 inline-block bg-[#FF3000] px-2.5 py-0.5 leading-[0.95] text-white md:mt-2.5 lg:mt-3">runut</span>.
          </h1>
          <p class="mt-4 max-w-xl text-sm leading-relaxed text-black/70 dark:text-white/70 md:mt-5 lg:mt-6 lg:text-base">
            Untuk tugas, esai, dan laporan berbahasa Indonesia. Tempel naskah dan lihat bagian mana saja yang perlu diperbaiki.
          </p>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row md:mt-7 lg:mt-8">
            <BaseButton to="/analisis" size="lg" class="w-full sm:w-auto">
              Mulai Sekarang <i class="fa-solid fa-arrow-right text-xs"></i>
            </BaseButton>
            <BaseButton to="/tentang" variant="secondary" size="lg" class="w-full sm:w-auto">Tentang Runut</BaseButton>
          </div>
          <div class="mt-8 grid grid-cols-3 gap-3 border-t-2 border-black pt-5 dark:border-white/20 sm:flex sm:gap-6 lg:mt-10 lg:gap-8 lg:pt-6">
            <p class="font-mono text-[11px] uppercase tracking-widest md:text-xs">
              <span class="text-xl font-black md:text-2xl">6</span><br />Aspek Pemeriksaan
            </p>
            <p class="font-mono text-[11px] uppercase tracking-widest md:text-xs">
              <span class="text-xl font-black md:text-2xl">5K</span><br />Batas Kata
            </p>
            <p class="font-mono text-[11px] uppercase tracking-widest md:text-xs">
              <span class="text-xl font-black md:text-2xl">ID</span><br />Bahasa Indonesia
            </p>
          </div>
        </div>
        <div class="hidden overflow-hidden border-t-4 border-black bg-[#F2F2F2] dark:border-l-2 dark:border-white/20 dark:bg-[#080808] md:block md:border-l-4 md:border-t-0" aria-hidden="true">
          <img :src="yunaniUrl" alt="Ilustrasi arsitektur klasik Runut" class="block h-auto w-full object-cover dark:brightness-90 dark:contrast-110 md:h-full" />
        </div>
      </div>
    </section>

    <!-- Aspek Pemeriksaan -->
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:py-24">
      <SectionHeading>02 / Aspek Pemeriksaan — Enam Hal</SectionHeading>
      <div class="mt-4 grid items-end gap-4 md:mt-5 lg:mt-6 lg:grid-cols-[5fr_7fr] lg:gap-8">
        <h2 class="text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl lg:text-6xl">
          Bukan Sekadar Typo. Melainkan Kebiasaan.
        </h2>
        <p class="text-sm text-black/70 dark:text-white/70 lg:pb-1 lg:text-base">
          Fokus pada kebiasaan kecil yang membuat tulisan terasa monoton dan sering luput disadari saat menulis.
        </p>
      </div>
      <div class="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
        <BaseCard
          v-for="k in categoryKeys"
          :key="k"
          class="swiss-snap group flex cursor-default flex-col justify-between p-5 hover:bg-[#FF3000] hover:text-white dark:hover:border-[#FF3000] dark:hover:bg-[#FF3000] dark:hover:text-white md:min-h-[240px] md:p-6 lg:min-h-[280px] lg:p-8"
        >
          <div class="flex items-start justify-between">
            <span class="font-mono text-xs font-bold text-[#FF3000] group-hover:text-white md:text-sm">{{ CATEGORIES[k].num }}</span>
            <i class="fa-solid fa-arrow-right hidden -rotate-45 text-xl transition-transform duration-200 group-hover:rotate-0 lg:inline-block"></i>
            <div class="flex h-10 w-10 items-center justify-center border-2 border-black group-hover:border-white dark:border-white/25 lg:hidden">
              <i :class="['fa-solid text-base', CATEGORIES[k].icon]"></i>
            </div>
          </div>
          <div class="mt-4 lg:mt-0">
            <div class="mb-4 hidden h-12 w-12 items-center justify-center border-2 border-black group-hover:border-white dark:border-white/25 lg:flex">
              <i :class="['fa-solid text-lg', CATEGORIES[k].icon]"></i>
            </div>
            <h3 class="text-base font-black uppercase tracking-tight lg:text-lg">{{ CATEGORIES[k].label }}</h3>
            <p class="mt-1.5 text-sm leading-relaxed opacity-70 md:mt-2">{{ CATEGORIES[k].desc }}</p>
          </div>
        </BaseCard>
      </div>
    </section>

    <!-- Cara Kerja -->
    <section class="border-y-4 border-black bg-[#F2F2F2] dark:border-y-2 dark:border-white/20 dark:bg-[#060606]">
      <div class="swiss-diagonal mx-auto grid max-w-6xl md:grid-cols-[5fr_7fr]">
        <div class="px-4 py-10 sm:px-6 md:border-r-4 md:border-black md:p-8 dark:md:border-r-2 dark:md:border-white/20 lg:p-12">
          <SectionHeading>03 / Cara Kerja</SectionHeading>
          <h2 class="mt-4 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:mt-5 md:text-4xl lg:mt-6 lg:text-5xl">
            Tiga Langkah Sederhana.
          </h2>
        </div>
        <div class="px-4 pb-10 sm:px-6 md:p-0">
          <div class="border-2 border-black bg-white dark:border-white/20 dark:bg-[#0A0A0A] md:border-0">
            <div
              v-for="s in STEPS"
              :key="s.n"
              class="swiss-snap group flex gap-4 border-b-2 border-black bg-white p-5 last:border-b-0 hover:bg-black hover:text-white dark:border-white/15 dark:bg-[#0A0A0A] dark:hover:bg-[#141414] dark:hover:text-white md:gap-5 md:border-b-4 dark:md:border-b-2 md:p-6 lg:gap-6 lg:p-10"
            >
              <p class="font-mono text-2xl font-black text-[#FF3000] md:text-3xl lg:text-4xl">{{ s.n }}</p>
              <div>
                <h3 class="text-base font-black uppercase tracking-tight md:text-lg lg:text-xl">{{ s.t }}</h3>
                <p class="mt-1 text-sm opacity-70 md:mt-1.5 lg:mt-2">{{ s.d }}</p>
              </div>
              <i class="fa-solid fa-plus ml-auto hidden self-start text-xl transition-transform duration-200 group-hover:rotate-90 group-hover:text-[#FF3000] lg:inline-block"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:py-24">
      <div class="border-4 border-black bg-black p-6 text-white dark:border-2 dark:border-white/20 dark:border-t-4 dark:border-t-[#FF3000] dark:bg-[#0A0A0A] md:p-10 lg:p-16">
        <SectionHeading>04 / Mulai</SectionHeading>
        <h2 class="mt-4 max-w-3xl text-3xl font-black uppercase leading-[0.95] tracking-tighter md:mt-5 md:text-5xl lg:mt-6 lg:text-7xl">
          Periksa Naskah Anda Sekarang.
        </h2>
        <p class="mt-3 max-w-xl text-sm text-white/60 lg:mt-4 lg:text-base">
          Masuk dengan akun Anda, lalu langsung lihat hasil dan ringkasan pemeriksaan.
        </p>
        <div class="mt-6 flex flex-col gap-3 sm:flex-row md:mt-7 lg:mt-8">
          <BaseButton to="/analisis" variant="accent" size="lg" class="w-full sm:w-auto">Lihat Analisis</BaseButton>
          <BaseButton v-if="currentUser" to="/riwayat" variant="ghost" size="lg" class="w-full !border-white !text-white hover:!bg-white hover:!text-black sm:w-auto">
            Lihat Riwayat
          </BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>
