<script setup>
import { ref, computed, watch, watchEffect, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import SectionHeading from '../components/SectionHeading.vue'
import BaseCard from '../components/BaseCard.vue'
import ScoreRing from '../components/ScoreRing.vue'
import SuggestionCard from '../components/SuggestionCard.vue'
import { DOCUMENTS, CATEGORIES } from '../assets/dummyData'
import {
  analyzeTextDummy,
  addHistoryDoc,
  computeMetricsFromIssues,
  findDocById,
} from '../assets/dummyStore'
import { currentUser } from '../assets/auth'

const route = useRoute()
const router = useRouter()

watchEffect(() => {
  if (!currentUser.value) {
    router.replace({ path: '/masuk', query: { mode: 'masuk', redirect: route.fullPath || '/analisis' } })
  }
})

const MAX = 5000
const MIN = 20

const sampleIndex = ref(0)
const title = ref(DOCUMENTS[0].title)
const text = ref(DOCUMENTS[0].originalText)
const errorMsg = ref('')
const isAnalyzing = ref(false)
const selectedIssueId = ref(null)
const copied = ref(false)
const resultSection = ref(null)

function cloneDoc(doc) {
  return {
    ...doc,
    summary: doc.summary.map((s) => ({ ...s })),
    issues: doc.issues.map((i) => ({ ...i })),
  }
}

const activeResult = ref(cloneDoc(DOCUMENTS[0]))

function loadFromQuery() {
  const docId = typeof route.query.doc === 'string' ? route.query.doc : ''
  if (!docId) return
  const found = findDocById(docId)
  if (found) {
    const copy = cloneDoc(found)
    title.value = copy.title
    text.value = copy.originalText
    activeResult.value = copy
    selectedIssueId.value = null
    errorMsg.value = ''
  }
}

loadFromQuery()
watch(() => route.query.doc, loadFromQuery)

const words = computed(() => (text.value.trim() ? text.value.trim().split(/\s+/).length : 0))

const highlightedParts = computed(() => {
  if (!activeResult.value) return []
  const raw = activeResult.value.originalText
  const matches = []
  activeResult.value.issues.forEach((issue) => {
    const idx = raw.toLowerCase().indexOf(issue.text.toLowerCase())
    if (idx !== -1) matches.push({ start: idx, end: idx + issue.text.length, issue })
  })
  matches.sort((a, b) => a.start - b.start)
  const parts = []
  let pos = 0
  for (const m of matches) {
    if (m.start < pos) continue
    if (m.start > pos) parts.push({ text: raw.slice(pos, m.start) })
    parts.push({ text: raw.slice(m.start, m.end), issue: m.issue })
    pos = m.end
  }
  if (pos < raw.length) parts.push({ text: raw.slice(pos) })
  return parts
})

function fillSampleText() {
  sampleIndex.value = (sampleIndex.value + 1) % DOCUMENTS.length
  const sample = DOCUMENTS[sampleIndex.value]
  title.value = sample.title
  text.value = sample.originalText
  errorMsg.value = ''
}

function clearForm() {
  title.value = ''
  text.value = ''
  errorMsg.value = ''
  activeResult.value = null
  selectedIssueId.value = null
}

function runAnalysis() {
  errorMsg.value = ''
  if (words.value < MIN) {
    errorMsg.value = `Minimal ${MIN} kata untuk dianalisis (saat ini ${words.value} kata).`
    return
  }
  if (words.value > MAX) {
    errorMsg.value = `Maksimal ${MAX.toLocaleString('id-ID')} kata (saat ini ${words.value.toLocaleString('id-ID')} kata).`
    return
  }

  isAnalyzing.value = true
  selectedIssueId.value = null

  setTimeout(async () => {
    const result = analyzeTextDummy(title.value, text.value)
    activeResult.value = cloneDoc(result)
    addHistoryDoc(cloneDoc(result))
    isAnalyzing.value = false
    await nextTick()
    resultSection.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 300)
}

function toggleSelectIssue(id) {
  selectedIssueId.value = selectedIssueId.value === id ? null : id
}

function recalcActiveResult() {
  if (!activeResult.value) return
  const metrics = computeMetricsFromIssues(activeResult.value.originalText, activeResult.value.issues)
  activeResult.value = {
    ...activeResult.value,
    ...metrics,
  }
}

function applyIssue(id) {
  if (!activeResult.value) return
  const idx = activeResult.value.issues.findIndex((i) => i.id === id)
  if (idx === -1) return
  const issue = activeResult.value.issues[idx]
  if (!issue.suggestion.includes('(')) {
    const pos = activeResult.value.originalText.toLowerCase().indexOf(issue.text.toLowerCase())
    if (pos !== -1) {
      activeResult.value.originalText =
        activeResult.value.originalText.slice(0, pos) +
        issue.suggestion +
        activeResult.value.originalText.slice(pos + issue.text.length)
      text.value = activeResult.value.originalText
    }
  }
  activeResult.value.issues.splice(idx, 1)
  if (selectedIssueId.value === id) selectedIssueId.value = null
  recalcActiveResult()
}

function dismissIssue(id) {
  if (!activeResult.value) return
  activeResult.value.issues = activeResult.value.issues.filter((i) => i.id !== id)
  if (selectedIssueId.value === id) selectedIssueId.value = null
  recalcActiveResult()
}

function applyAllIssues() {
  if (!activeResult.value || !activeResult.value.issues.length) return
  const ids = activeResult.value.issues.map((i) => i.id)
  for (const id of ids) {
    applyIssue(id)
  }
}

async function copyAnalyzedText() {
  if (!activeResult.value) return
  try {
    await navigator.clipboard.writeText(activeResult.value.originalText)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  }
}
</script>

<template>
  <div>
    <!-- Bagian Input -->
    <section class="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
      <div class="grid gap-6 md:grid-cols-[5fr_7fr] lg:gap-8">
        <div>
          <SectionHeading>Analisis</SectionHeading>
          <h1 class="mt-4 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl lg:text-6xl lg:leading-[0.9]">
            Periksa tulisan Anda
          </h1>
          <p class="mt-3 text-sm text-black/70 dark:text-white/70 lg:mt-4 lg:text-base">
            Tulis atau tempel teks pada kolom di bawah, lalu tekan tombol Analisis. Hasil pemeriksaan akan muncul di halaman ini.
          </p>
          <div class="swiss-dots mt-6 hidden border-2 border-black bg-[#F2F2F2] p-5 dark:border-white/20 dark:bg-[#080808] md:block lg:mt-8 lg:p-6">
            <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">Ketentuan</p>
            <ul class="mt-3 space-y-2 text-xs font-bold uppercase tracking-wide lg:text-sm">
              <li class="flex gap-2"><span class="text-[#FF3000]">■</span> Minimal 20 kata</li>
              <li class="flex gap-2"><span class="text-[#FF3000]">■</span> Maksimal 5.000 kata</li>
              <li class="flex gap-2"><span class="text-[#FF3000]">■</span> Bahasa Indonesia</li>
            </ul>
          </div>
        </div>

        <BaseCard class="flex flex-col">
          <div class="border-b-2 border-black p-4 dark:border-white/20 lg:p-6">
            <input
              v-model="title"
              type="text"
              placeholder="JUDUL NASKAH…"
              class="w-full bg-transparent text-base font-black uppercase tracking-tight placeholder:text-black/30 focus:outline-none dark:placeholder:text-white/30 md:text-lg lg:text-xl"
            />
          </div>
          <textarea
            v-model="text"
            rows="9"
            placeholder="Tulis atau tempel naskah berbahasa Indonesia di sini (minimal 20 kata)…"
            class="w-full flex-1 resize-none bg-transparent p-4 text-sm leading-7 placeholder:text-black/35 focus:outline-none dark:placeholder:text-white/30 lg:resize-y lg:p-6 lg:text-[15px]"
          ></textarea>
          <p
            v-if="errorMsg"
            role="alert"
            class="border-t-2 border-black bg-[#FF3000] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white dark:border-white/20 lg:px-6"
          >
            <i class="fa-solid fa-triangle-exclamation mr-1.5"></i>{{ errorMsg }}
          </p>
          <div class="flex flex-col gap-3 border-t-2 border-black p-4 dark:border-white/20 sm:flex-row sm:items-center sm:justify-between lg:p-6">
            <div class="flex items-center justify-between gap-2 sm:justify-start">
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  @click="fillSampleText"
                  class="swiss-snap inline-flex min-h-[40px] items-center border-2 border-black bg-white px-3 py-2 text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white dark:border-white/25 dark:bg-[#0D0D0D] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black lg:min-h-[44px]"
                >
                  <i class="fa-regular fa-file-lines mr-1.5"></i>Isi Teks
                </button>
                <button
                  type="button"
                  @click="clearForm"
                  class="swiss-snap inline-flex min-h-[40px] items-center border-2 border-transparent px-3 py-2 text-xs font-bold uppercase tracking-widest text-black/60 hover:border-black hover:text-black dark:text-white/60 dark:hover:border-white/35 dark:hover:text-white lg:min-h-[44px]"
                >
                  Bersihkan
                </button>
              </div>
              <span class="font-mono text-xs font-bold sm:hidden" :class="words < MIN || words > MAX ? 'text-[#FF3000]' : ''">
                {{ words }} / {{ MAX }} kata
              </span>
            </div>
            <div class="flex items-center gap-4">
              <span class="hidden font-mono text-xs font-bold sm:inline" :class="words < MIN || words > MAX ? 'text-[#FF3000]' : ''">
                {{ words }} / {{ MAX }} kata
              </span>
              <BaseButton
                type="button"
                :disabled="isAnalyzing"
                @click="runAnalysis"
                class="w-full sm:w-auto"
              >
                <i :class="['fa-solid', isAnalyzing ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles']"></i>
                {{ isAnalyzing ? 'Menganalisis…' : 'Analisis' }}
              </BaseButton>
            </div>
          </div>
        </BaseCard>
      </div>
    </section>

    <!-- Hasil Analisis -->
    <section v-if="activeResult" ref="resultSection" class="mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-14 lg:pb-16">
      <div class="border-t-4 border-black pt-8 dark:border-t-2 dark:border-white/20 lg:pt-10">
        <div>
          <SectionHeading>Hasil Analisis</SectionHeading>
          <h2 class="mt-3 max-w-4xl text-2xl font-black uppercase leading-tight tracking-tighter md:text-4xl md:leading-[0.95] lg:mt-4 lg:text-6xl">
            {{ activeResult.title }}
          </h2>
          <p class="mt-2 font-mono text-[11px] uppercase tracking-widest text-black/60 dark:text-white/60 md:text-xs lg:mt-3">
            {{ activeResult.words }} kata · {{ activeResult.sentences }} kalimat · {{ activeResult.issues.length }} temuan
          </p>
        </div>

        <div class="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[7fr_5fr]">
          <div class="flex flex-col gap-5 md:gap-6">
            <BaseCard class="p-5 md:p-6 lg:p-8">
              <ScoreRing :key="activeResult.id" :score="activeResult.score" />
              <div class="mt-5 grid grid-cols-2 gap-3 md:mt-6 md:gap-4">
                <div class="border-2 border-black p-3 dark:border-white/20 dark:bg-[#0D0D0D] md:p-4">
                  <p class="font-mono text-[10px] uppercase tracking-widest text-[#FF3000] md:text-xs">
                    <i class="fa-solid fa-clone mr-1 md:mr-1.5"></i>Kemiripan Teks
                  </p>
                  <p class="mt-1 text-2xl font-black tracking-tighter md:mt-2 md:text-3xl lg:text-4xl">
                    {{ activeResult.similarityPct }}<span class="text-base md:text-lg">%</span>
                  </p>
                  <p class="mt-1 hidden text-xs text-black/60 dark:text-white/60 sm:block">Estimasi kemiripan antarbagian</p>
                </div>
                <div class="border-2 border-black p-3 dark:border-white/20 dark:bg-[#0D0D0D] md:p-4">
                  <p class="font-mono text-[10px] uppercase tracking-widest text-[#FF3000] md:text-xs">
                    <i class="fa-solid fa-robot mr-1 md:mr-1.5"></i>Indikasi AI
                  </p>
                  <p class="mt-1 text-2xl font-black tracking-tighter md:mt-2 md:text-3xl lg:text-4xl">
                    {{ activeResult.aiPct }}<span class="text-base md:text-lg">%</span>
                  </p>
                  <p class="mt-1 hidden bg-black px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white dark:bg-white dark:text-black sm:inline-block">
                    {{ activeResult.aiLevel }}
                  </p>
                </div>
              </div>
              <div v-if="activeResult.summary.length" class="mt-5 border-t-2 border-black pt-5 dark:border-white/20 md:mt-6 md:pt-6">
                <div class="border-2 border-black dark:border-white/20">
                  <div
                    v-for="s in activeResult.summary"
                    :key="s.type"
                    class="flex items-center gap-3 border-b-2 border-black px-3 py-2.5 last:border-b-0 dark:border-white/15 md:gap-4 md:px-4 md:py-3"
                  >
                    <span class="font-mono text-xs font-medium text-[#FF3000]">{{ CATEGORIES[s.type].num }}</span>
                    <i :class="['fa-solid w-4 text-sm', CATEGORIES[s.type].icon]"></i>
                    <span class="flex-1 text-xs font-bold uppercase tracking-wide">{{ CATEGORIES[s.type].label }}</span>
                    <span class="font-mono text-lg font-black tabular-nums md:text-xl lg:text-2xl">{{ s.count }}</span>
                  </div>
                </div>
              </div>
            </BaseCard>

            <BaseCard>
              <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black px-5 py-3 dark:border-white/20 md:px-6 lg:px-8">
                <p class="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3000]">Teks Dengan Sorotan</p>
                <span class="font-mono text-[10px] uppercase tracking-widest text-black/50 dark:text-white/50">Klik sorotan untuk memilih saran</span>
              </div>
              <div class="whitespace-pre-wrap p-5 text-sm leading-7 text-black dark:text-white md:p-6 md:text-[15px] md:leading-8 lg:p-8">
                <template v-for="(p, idx) in highlightedParts" :key="idx">
                  <mark
                    v-if="p.issue"
                    @click="toggleSelectIssue(p.issue.id)"
                    :class="[
                      'swiss-mark',
                      selectedIssueId === p.issue.id ? '!bg-[#FF3000] !text-white' : 'bg-transparent hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black',
                    ]"
                  >{{ p.text }}</mark>
                  <span v-else>{{ p.text }}</span>
                </template>
              </div>
              <div class="flex flex-col gap-3 border-t-2 border-black bg-[#F2F2F2] px-5 py-3.5 dark:border-white/20 dark:bg-[#0D0D0D] sm:flex-row sm:items-center sm:justify-between md:px-6 lg:px-8">
                <span class="font-mono text-[11px] uppercase tracking-widest text-black/60 dark:text-white/60">
                  {{ activeResult.words }} kata · {{ activeResult.sentences }} kalimat
                </span>
                <BaseButton variant="secondary" size="sm" @click="copyAnalyzedText" class="w-full sm:w-auto">
                  <i :class="['fa-regular', copied ? 'fa-circle-check' : 'fa-copy']"></i>
                  {{ copied ? 'Tersalin' : 'Salin Teks' }}
                </BaseButton>
              </div>
            </BaseCard>
          </div>

          <aside class="lg:relative">
            <BaseCard class="flex flex-col lg:absolute lg:inset-0">
              <div class="flex shrink-0 items-center justify-between border-b-2 border-black px-4 py-3 dark:border-white/20">
                <h3 class="text-sm font-black uppercase tracking-tight md:text-base">Daftar Saran</h3>
                <span class="font-mono text-[11px] uppercase tracking-widest text-[#FF3000]">
                  {{ activeResult.issues.length }} Temuan
                </span>
              </div>
              <template v-if="activeResult.issues.length">
                <div class="grid content-start gap-3 p-4 md:grid-cols-2 lg:min-h-0 lg:flex-1 lg:grid-cols-1 lg:overflow-y-auto">
                  <SuggestionCard
                    v-for="i in activeResult.issues"
                    :key="i.id"
                    :issue="i"
                    :selected="selectedIssueId === i.id"
                    @pick="toggleSelectIssue"
                    @apply="applyIssue"
                    @dismiss="dismissIssue"
                  />
                </div>
                <div class="shrink-0 border-t-2 border-black bg-[#F2F2F2] p-4 dark:border-white/20 dark:bg-[#0D0D0D]">
                  <BaseButton variant="accent" size="sm" @click="applyAllIssues" class="w-full">
                    <i class="fa-solid fa-check-double"></i>
                    Terapkan Semua ({{ activeResult.issues.length }})
                  </BaseButton>
                </div>
              </template>
              <div v-else class="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <i class="fa-solid fa-circle-check text-2xl text-[#FF3000]"></i>
                <p class="mt-2 text-sm font-black uppercase tracking-tight">Tulisan sudah runut!</p>
                <p class="mt-1 text-xs text-black/60 dark:text-white/60">Tidak ada temuan yang tersisa pada naskah ini.</p>
              </div>
            </BaseCard>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>
