<script setup>
import { ref, computed } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import BaseCard from '../components/BaseCard.vue'
import { DOCUMENTS } from '../assets/dummyData'

const docs = DOCUMENTS.slice(0, 3)
const q = ref('')
const filtered = computed(() => docs.filter((d) => d.title.toLowerCase().includes(q.value.trim().toLowerCase())))
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:py-16">
    <div class="grid items-end gap-5 md:grid-cols-[5fr_7fr] md:gap-6 lg:gap-8">
      <div>
        <SectionHeading>Riwayat</SectionHeading>
        <h1 class="mt-4 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl lg:text-6xl lg:leading-[0.9]">
          Riwayat Pemeriksaan
        </h1>
      </div>
      <div class="relative">
        <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-sm md:left-4"></i>
        <input
          v-model="q"
          type="search"
          placeholder="CARI BERDASARKAN JUDUL…"
          class="h-12 w-full border-2 border-black bg-white pl-10 pr-3 text-xs font-bold uppercase tracking-wide placeholder:text-black/30 focus:border-[#FF3000] focus:outline-none md:pl-11 lg:text-sm"
        />
      </div>
    </div>

    <div v-if="filtered.length" class="mt-6 border-t-4 border-black md:mt-8">
      <div class="hidden grid-cols-[1fr_140px] gap-4 border-b-2 border-black py-2 font-mono text-[11px] uppercase tracking-widest text-black/50 md:grid">
        <span>Dokumen</span>
        <span class="text-right">Aksi</span>
      </div>
      <div class="flex flex-col gap-4 py-5 md:py-6">
        <BaseCard
          v-for="d in filtered"
          :key="d.id"
          class="flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-4 md:p-5"
        >
          <div class="flex min-w-0 flex-1 items-start gap-3 md:items-center md:gap-4">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-white md:h-12 md:w-12">
              <i class="fa-regular fa-file-lines md:text-lg"></i>
            </div>
            <div class="min-w-0 flex-1">
              <h2 class="line-clamp-2 text-sm font-black uppercase tracking-tight md:truncate md:text-base">
                {{ d.title }}
              </h2>
              <p class="mt-0.5 hidden truncate text-sm opacity-60 md:block">{{ d.originalText.slice(0, 90) }}…</p>
              <p class="mt-1 font-mono text-[10px] uppercase tracking-widest text-black/60 md:text-[11px]">
                {{ d.date }} · {{ d.issues.length }} temuan · skor {{ d.score }}
              </p>
            </div>
          </div>
          <p class="line-clamp-2 text-xs leading-relaxed text-black/70 md:hidden">{{ d.originalText }}</p>
          <div class="pointer-events-none flex gap-2 select-none" aria-hidden="true">
            <span class="inline-flex min-h-[40px] flex-1 items-center justify-center border-2 border-black bg-black px-3 py-2 text-xs font-bold uppercase tracking-widest text-white md:min-h-[44px] md:flex-none lg:px-4">
              <i class="fa-solid fa-arrow-up-right-from-square mr-1.5 hidden lg:inline"></i>Pratinjau
            </span>
            <span class="inline-flex min-h-[40px] flex-1 items-center justify-center border-2 border-black bg-white px-3 py-2 text-xs font-bold uppercase tracking-widest text-black md:min-h-[44px] md:flex-none lg:px-4">
              Detail
            </span>
            <span class="flex min-h-[40px] min-w-[40px] items-center justify-center border-2 border-black text-sm text-black md:min-h-[44px] md:min-w-[44px]">
              <i class="fa-regular fa-trash-can"></i>
            </span>
          </div>
        </BaseCard>
      </div>
    </div>

    <div v-else class="mt-6 border-4 border-black bg-[#F2F2F2] p-8 text-center md:mt-8 md:p-12 lg:px-6 lg:py-16">
      <p class="text-sm font-black uppercase tracking-tight md:text-base">Tidak ditemukan dokumen yang sesuai.</p>
    </div>
  </section>
</template>
