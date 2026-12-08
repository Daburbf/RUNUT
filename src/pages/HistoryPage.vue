<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SectionHeading from '../components/SectionHeading.vue'
import BaseCard from '../components/BaseCard.vue'
import BaseButton from '../components/BaseButton.vue'
import { CATEGORIES } from '../assets/dummyData'
import { historyDocs, deleteHistoryDoc } from '../assets/dummyStore'
import { currentUser } from '../assets/auth'

const route = useRoute()
const router = useRouter()

watchEffect(() => {
  if (!currentUser.value) {
    router.replace({ path: '/masuk', query: { mode: 'masuk', redirect: route.fullPath || '/riwayat' } })
  }
})
const q = ref('')
const expandedId = ref(null)
const previewDoc = ref(null)
const previewTab = ref('original')

const filtered = computed(() => {
  const term = q.value.trim().toLowerCase()
  if (!term) return historyDocs.value
  return historyDocs.value.filter(
    (d) =>
      d.title.toLowerCase().includes(term) ||
      d.originalText.toLowerCase().includes(term) ||
      (d.category && d.category.toLowerCase().includes(term)) ||
      (d.author && d.author.toLowerCase().includes(term))
  )
})

function toggleDetail(id) {
  expandedId.value = expandedId.value === id ? null : id
}

function openPreview(doc) {
  previewDoc.value = doc
  previewTab.value = 'original'
}

function closePreview() {
  previewDoc.value = null
}

function openInAnalyze(id) {
  closePreview()
  router.push({ path: '/analisis', query: { doc: id } })
}

function handleDelete(doc) {
  deleteHistoryDoc(doc.id)
  if (expandedId.value === doc.id) expandedId.value = null
  if (previewDoc.value?.id === doc.id) previewDoc.value = null
}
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
          placeholder="CARI JUDUL, ISI, ATAU KATEGORI…"
          class="h-12 w-full border-2 border-black bg-white pl-10 pr-10 text-xs font-bold uppercase tracking-wide placeholder:text-black/30 focus:border-[#FF3000] focus:outline-none dark:border-white/25 dark:bg-[#0A0A0A] dark:text-white dark:placeholder:text-white/30 md:pl-11 lg:text-sm"
        />
        <button
          v-if="q"
          type="button"
          aria-label="Hapus pencarian"
          @click="q = ''"
          class="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-black/60 hover:text-[#FF3000] dark:text-white/60"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>

    <div v-if="filtered.length" class="mt-6 border-t-4 border-black dark:border-t-2 dark:border-white/20 md:mt-8">
      <div class="hidden grid-cols-[1fr_auto] gap-4 border-b-2 border-black py-2 font-mono text-[11px] uppercase tracking-widest text-black/50 dark:border-white/15 dark:text-white/50 md:grid">
        <span>Dokumen ({{ filtered.length }})</span>
        <span class="text-right">Aksi</span>
      </div>
      <div class="flex flex-col gap-4 py-5 md:py-6">
        <BaseCard
          v-for="d in filtered"
          :key="d.id"
          class="overflow-hidden"
        >
          <div class="flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-4 md:p-5">
            <div class="flex min-w-0 flex-1 items-start gap-3 md:items-center md:gap-4">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-white dark:border-white/25 dark:bg-[#0D0D0D] md:h-12 md:w-12">
                <i class="fa-regular fa-file-lines md:text-lg"></i>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span v-if="d.category" class="bg-black px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white dark:bg-white dark:text-black">
                    {{ d.category }}
                  </span>
                  <h2 class="line-clamp-2 text-sm font-black uppercase tracking-tight md:truncate md:text-base">
                    {{ d.title }}
                  </h2>
                </div>
                <p class="mt-0.5 hidden truncate text-sm opacity-60 md:block">{{ d.originalText.slice(0, 90) }}…</p>
                <p class="mt-1 font-mono text-[10px] uppercase tracking-widest text-black/60 dark:text-white/60 md:text-[11px]">
                  {{ d.date }} · {{ d.issues.length }} temuan · skor {{ d.score }}
                </p>
              </div>
            </div>
            <p class="line-clamp-2 text-xs leading-relaxed text-black/70 dark:text-white/70 md:hidden">{{ d.originalText }}</p>
            <div class="flex gap-2">
              <button
                type="button"
                @click="openPreview(d)"
                class="swiss-snap inline-flex min-h-[40px] flex-1 items-center justify-center border-2 border-black bg-black px-3 py-2 text-xs font-bold uppercase tracking-widest text-white hover:border-[#FF3000] hover:bg-[#FF3000] dark:border-white dark:bg-white dark:text-black dark:hover:border-[#FF3000] dark:hover:bg-[#FF3000] dark:hover:text-white md:min-h-[44px] md:flex-none lg:px-4"
              >
                <i class="fa-solid fa-arrow-up-right-from-square mr-1.5 hidden lg:inline"></i>Pratinjau
              </button>
              <button
                type="button"
                @click="toggleDetail(d.id)"
                :aria-expanded="expandedId === d.id"
                :class="[
                  'swiss-snap inline-flex min-h-[40px] flex-1 items-center justify-center border-2 border-black px-3 py-2 text-xs font-bold uppercase tracking-widest dark:border-white/25 md:min-h-[44px] md:flex-none lg:px-4',
                  expandedId === d.id
                    ? 'bg-[#FF3000] border-[#FF3000] text-white dark:border-[#FF3000]'
                    : 'bg-white text-black hover:bg-black hover:text-white dark:bg-[#0D0D0D] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black',
                ]"
              >
                {{ expandedId === d.id ? 'Tutup' : 'Detail' }}
              </button>
              <button
                type="button"
                aria-label="Hapus dokumen"
                title="Hapus dokumen"
                @click="handleDelete(d)"
                class="swiss-snap flex min-h-[40px] min-w-[40px] items-center justify-center border-2 border-black bg-white text-sm text-black hover:border-[#FF3000] hover:bg-[#FF3000] hover:text-white dark:border-white/25 dark:bg-[#0D0D0D] dark:text-white dark:hover:border-[#FF3000] dark:hover:bg-[#FF3000] md:min-h-[44px] md:min-w-[44px]"
              >
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          <!-- Panel Detail Inline -->
          <div v-if="expandedId === d.id" class="border-t-2 border-black bg-[#F2F2F2] p-4 dark:border-white/20 dark:bg-[#050505] md:p-5">
            <div class="grid gap-4 md:grid-cols-4">
              <div class="border-2 border-black bg-white p-3 dark:border-white/20 dark:bg-[#0D0D0D]">
                <p class="font-mono text-[10px] uppercase tracking-widest text-black/50 dark:text-white/50">Skor Keterbacaan</p>
                <p class="mt-1 text-2xl font-black">{{ d.score }}<span class="text-xs font-normal">/100</span></p>
              </div>
              <div class="border-2 border-black bg-white p-3 dark:border-white/20 dark:bg-[#0D0D0D]">
                <p class="font-mono text-[10px] uppercase tracking-widest text-black/50 dark:text-white/50">Kemiripan Teks</p>
                <p class="mt-1 text-2xl font-black">{{ d.similarityPct }}%</p>
              </div>
              <div class="border-2 border-black bg-white p-3 dark:border-white/20 dark:bg-[#0D0D0D]">
                <p class="font-mono text-[10px] uppercase tracking-widest text-black/50 dark:text-white/50">Indikasi AI</p>
                <p class="mt-1 text-2xl font-black">{{ d.aiPct }}% <span class="bg-black px-1.5 py-0.5 font-mono text-[10px] text-white dark:bg-white dark:text-black">{{ d.aiLevel }}</span></p>
              </div>
              <div class="border-2 border-black bg-white p-3 dark:border-white/20 dark:bg-[#0D0D0D]">
                <p class="font-mono text-[10px] uppercase tracking-widest text-black/50 dark:text-white/50">Volume</p>
                <p class="mt-1 text-lg font-black">{{ d.words }} kata · {{ d.sentences }} kal.</p>
              </div>
            </div>

            <div v-if="d.issues.length" class="mt-4">
              <p class="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF3000]">
                Ringkasan Temuan ({{ d.issues.length }})
              </p>
              <div class="grid gap-2 md:grid-cols-2">
                <div
                  v-for="issue in d.issues"
                  :key="issue.id"
                  class="border-2 border-black bg-white p-3 text-xs dark:border-white/20 dark:bg-[#0D0D0D]"
                >
                  <div class="flex items-center gap-2 font-bold uppercase tracking-wider">
                    <span class="bg-[#FF3000] px-1.5 py-0.5 font-mono text-[10px] text-white">{{ CATEGORIES[issue.type].num }}</span>
                    <span>{{ CATEGORIES[issue.type].label }}</span>
                  </div>
                  <p class="mt-1.5 text-black/80 dark:text-white/80">{{ issue.message }}</p>
                  <p class="mt-1.5 font-mono">
                    <span class="text-[#FF3000] line-through">{{ issue.text }}</span>
                    <span class="mx-1.5">→</span>
                    <span class="font-bold">{{ issue.suggestion }}</span>
                  </p>
                </div>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap gap-2">
              <BaseButton size="sm" @click="openInAnalyze(d.id)">
                <i class="fa-solid fa-wand-magic-sparkles"></i> Buka di Analisis
              </BaseButton>
              <BaseButton variant="secondary" size="sm" @click="openPreview(d)">
                Bandingkan Revisi
              </BaseButton>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>

    <div v-else class="mt-6 border-4 border-black bg-[#F2F2F2] p-8 text-center dark:border-2 dark:border-white/20 dark:bg-[#080808] md:mt-8 md:p-12 lg:px-6 lg:py-16">
      <p class="text-sm font-black uppercase tracking-tight md:text-base">
        {{ historyDocs.length ? 'Tidak ditemukan dokumen yang sesuai.' : 'Riwayat pemeriksaan kosong.' }}
      </p>
      <div class="mt-4 flex flex-wrap justify-center gap-3">
        <BaseButton v-if="q" variant="secondary" size="sm" @click="q = ''">Reset Pencarian</BaseButton>
        <BaseButton to="/analisis" size="sm">Buat Analisis Baru</BaseButton>
      </div>
    </div>

    <!-- Modal Pratinjau -->
    <div
      v-if="previewDoc"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      @click.self="closePreview"
    >
      <div class="max-h-[90vh] w-full max-w-3xl overflow-y-auto border-4 border-black bg-white dark:border-2 dark:border-white/25 dark:bg-[#080808]">
        <div class="flex items-start justify-between gap-4 border-b-4 border-black bg-black p-4 text-white dark:border-b-2 dark:border-white/20 dark:bg-[#050505] md:p-6">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-widest text-[#FF3000]">
              Pratinjau · {{ previewDoc.category }} · {{ previewDoc.date }}
            </p>
            <h2 class="mt-1 text-xl font-black uppercase leading-tight tracking-tight md:text-2xl">
              {{ previewDoc.title }}
            </h2>
            <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/60">
              {{ previewDoc.author }} · {{ previewDoc.words }} kata · Skor {{ previewDoc.score }}
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup pratinjau"
            @click="closePreview"
            class="swiss-snap flex h-10 w-10 shrink-0 items-center justify-center border-2 border-white text-white hover:border-[#FF3000] hover:bg-[#FF3000]"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="p-4 md:p-6">
          <div class="mb-4 grid grid-cols-2 border-2 border-black dark:border-white/25">
            <button
              type="button"
              @click="previewTab = 'original'"
              :class="[
                'min-h-[42px] text-xs font-bold uppercase tracking-widest',
                previewTab === 'original' ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-white text-black hover:bg-[#F2F2F2] dark:bg-transparent dark:text-white dark:hover:bg-white/10',
              ]"
            >
              Teks Asli
            </button>
            <button
              type="button"
              @click="previewTab = 'revised'"
              :class="[
                'min-h-[42px] border-l-2 border-black text-xs font-bold uppercase tracking-widest dark:border-white/25',
                previewTab === 'revised' ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-white text-black hover:bg-[#F2F2F2] dark:bg-transparent dark:text-white dark:hover:bg-white/10',
              ]"
            >
              Hasil Revisi
            </button>
          </div>

          <div class="border-2 border-black bg-[#F2F2F2] p-4 text-sm leading-7 dark:border-white/20 dark:bg-[#0D0D0D] md:p-5 md:text-[15px] md:leading-8">
            <p class="whitespace-pre-wrap">
              {{ previewTab === 'original' ? previewDoc.originalText : (previewDoc.revisedText || previewDoc.originalText) }}
            </p>
          </div>

          <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div class="font-mono text-xs uppercase tracking-widest text-black/60 dark:text-white/60">
              Kemiripan {{ previewDoc.similarityPct }}% · Indikasi AI {{ previewDoc.aiPct }}% ({{ previewDoc.aiLevel }})
            </div>
            <div class="flex gap-2">
              <BaseButton variant="secondary" size="sm" @click="closePreview">Tutup</BaseButton>
              <BaseButton size="sm" @click="openInAnalyze(previewDoc.id)">
                <i class="fa-solid fa-wand-magic-sparkles"></i> Buka di Analisis
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
