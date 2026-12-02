<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import SectionHeading from '../components/SectionHeading.vue'
import BaseCard from '../components/BaseCard.vue'
import ScoreRing from '../components/ScoreRing.vue'
import SuggestionCard from '../components/SuggestionCard.vue'
import { DOCUMENTS, CATEGORIES } from '../assets/dummyData'
import { currentUser } from '../assets/auth'

const router = useRouter()
watchEffect(() => {
  if (!currentUser.value) {
    router.replace({ path: '/masuk', query: { mode: 'masuk', redirect: '/analisis' } })
  }
})

const dummyDoc = DOCUMENTS[0]
const title = ref(dummyDoc.title)
const text = ref(dummyDoc.originalText)
const MAX = 5000
const words = computed(() => (text.value.trim() ? text.value.trim().split(/\s+/).length : 0))

const highlightedParts = computed(() => {
  const raw = dummyDoc.originalText
  const matches = []
  dummyDoc.issues.forEach((issue) => {
    const idx = raw.indexOf(issue.text)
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
          <p class="mt-3 text-sm text-black/70 lg:mt-4 lg:text-base">
            Salin dan tempel teks pada kolom di bawah. Hasil analisis akan tampil di halaman yang sama.
          </p>
          <div class="swiss-dots mt-6 hidden border-2 border-black bg-[#F2F2F2] p-5 md:block lg:mt-8 lg:p-6">
            <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">Ketentuan</p>
            <ul class="mt-3 space-y-2 text-xs font-bold uppercase tracking-wide lg:text-sm">
              <li class="flex gap-2"><span class="text-[#FF3000]">■</span> Minimal 20 kata</li>
              <li class="flex gap-2"><span class="text-[#FF3000]">■</span> Maksimal 5.000 kata</li>
              <li class="flex gap-2"><span class="text-[#FF3000]">■</span> Bahasa Indonesia</li>
            </ul>
          </div>
        </div>

        <BaseCard class="flex flex-col">
          <div class="border-b-2 border-black p-4 lg:p-6">
            <input
              v-model="title"
              readonly
              class="w-full bg-transparent text-base font-black uppercase tracking-tight focus:outline-none md:text-lg lg:text-xl"
            />
          </div>
          <textarea
            v-model="text"
            readonly
            rows="9"
            class="w-full flex-1 resize-none bg-transparent p-4 text-sm leading-7 focus:outline-none lg:resize-y lg:p-6 lg:text-[15px]"
          ></textarea>
          <div class="flex flex-col gap-3 border-t-2 border-black p-4 sm:flex-row sm:items-center sm:justify-between lg:p-6">
            <div class="pointer-events-none flex items-center justify-between gap-2 select-none sm:justify-start">
              <span class="inline-flex min-h-[40px] items-center border-2 border-black bg-white px-3 py-2 text-xs font-bold uppercase tracking-widest text-black lg:min-h-[44px]">
                <i class="fa-regular fa-file-lines mr-1.5"></i>Isi Teks
              </span>
              <span class="hidden min-h-[44px] items-center px-3 py-2 text-xs font-bold uppercase tracking-widest text-black/60 lg:inline-flex">
                Bersihkan
              </span>
              <span class="font-mono text-xs font-bold sm:hidden">{{ words }} / {{ MAX }} kata</span>
            </div>
            <div class="flex items-center gap-4">
              <span class="hidden font-mono text-xs font-bold sm:inline">{{ words }} / {{ MAX }} kata</span>
              <span class="pointer-events-none w-full select-none sm:w-auto">
                <BaseButton tabindex="-1" class="w-full sm:w-auto">
                  <i class="fa-solid fa-wand-magic-sparkles"></i> Analisis
                </BaseButton>
              </span>
            </div>
          </div>
        </BaseCard>
      </div>
    </section>

    <!-- Hasil Analisis -->
    <section class="mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-14 lg:pb-16">
      <div class="border-t-4 border-black pt-8 lg:pt-10">
        <SectionHeading>Hasil Analisis</SectionHeading>
        <div class="mb-6 mt-3 lg:mb-8 lg:mt-4">
          <h2 class="max-w-3xl text-2xl font-black uppercase leading-tight tracking-tighter md:text-4xl md:leading-[0.95] lg:text-6xl">
            {{ dummyDoc.title }}
          </h2>
          <p class="mt-2 font-mono text-[11px] uppercase tracking-widest text-black/60 md:text-xs lg:mt-3">
            {{ dummyDoc.words }} kata · {{ dummyDoc.sentences }} kalimat · {{ dummyDoc.issues.length }} temuan
          </p>
        </div>

        <div class="grid gap-6 lg:grid-cols-[7fr_5fr]">
          <div class="flex flex-col gap-5 md:gap-6">
            <BaseCard class="p-5 md:p-6 lg:p-8">
              <ScoreRing :score="dummyDoc.score" />
              <div class="mt-5 grid grid-cols-2 gap-3 md:mt-6 md:gap-4">
                <div class="border-2 border-black p-3 md:p-4">
                  <p class="font-mono text-[10px] uppercase tracking-widest text-[#FF3000] md:text-xs">
                    <i class="fa-solid fa-clone mr-1 md:mr-1.5"></i>Kemiripan Teks
                  </p>
                  <p class="mt-1 text-2xl font-black tracking-tighter md:mt-2 md:text-3xl lg:text-4xl">
                    {{ dummyDoc.similarityPct }}<span class="text-base md:text-lg">%</span>
                  </p>
                  <p class="mt-1 hidden text-xs text-black/60 sm:block">Estimasi kemiripan antarbagian</p>
                </div>
                <div class="border-2 border-black p-3 md:p-4">
                  <p class="font-mono text-[10px] uppercase tracking-widest text-[#FF3000] md:text-xs">
                    <i class="fa-solid fa-robot mr-1 md:mr-1.5"></i>Indikasi AI
                  </p>
                  <p class="mt-1 text-2xl font-black tracking-tighter md:mt-2 md:text-3xl lg:text-4xl">
                    {{ dummyDoc.aiPct }}<span class="text-base md:text-lg">%</span>
                  </p>
                  <p class="mt-1 hidden bg-black px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white sm:inline-block">
                    {{ dummyDoc.aiLevel }}
                  </p>
                </div>
              </div>
              <div class="mt-5 border-t-2 border-black pt-5 md:mt-6 md:pt-6">
                <div class="border-2 border-black">
                  <div
                    v-for="s in dummyDoc.summary"
                    :key="s.type"
                    class="flex items-center gap-3 border-b-2 border-black px-3 py-2.5 last:border-b-0 md:gap-4 md:px-4 md:py-3"
                  >
                    <span class="font-mono text-xs font-medium text-[#FF3000]">{{ CATEGORIES[s.type].num }}</span>
                    <i :class="['fa-solid w-4 text-sm', CATEGORIES[s.type].icon]"></i>
                    <span class="flex-1 text-xs font-bold uppercase tracking-wide">{{ CATEGORIES[s.type].label }}</span>
                    <span class="font-mono text-lg font-black tabular-nums md:text-xl lg:text-2xl">{{ s.count }}</span>
                  </div>
                </div>
              </div>
            </BaseCard>

            <BaseCard class="p-5 md:p-6 lg:p-8">
              <p class="mb-3 font-mono text-xs uppercase tracking-widest text-[#FF3000] lg:mb-4">Teks Dengan Sorotan</p>
              <div class="pointer-events-none whitespace-pre-wrap text-sm leading-7 text-black md:text-[15px] md:leading-8">
                <template v-for="(p, idx) in highlightedParts" :key="idx">
                  <mark v-if="p.issue" class="swiss-mark">{{ p.text }}</mark>
                  <span v-else>{{ p.text }}</span>
                </template>
              </div>
            </BaseCard>
          </div>

          <aside class="lg:sticky lg:top-24 lg:self-start">
            <BaseCard>
              <div class="flex items-center justify-between border-b-2 border-black px-4 py-3">
                <h3 class="text-sm font-black uppercase tracking-tight md:text-base">Daftar Saran</h3>
                <span class="font-mono text-[11px] uppercase tracking-widest text-[#FF3000]">
                  {{ dummyDoc.issues.length }} Temuan
                </span>
              </div>
              <div class="pointer-events-none grid gap-3 p-4 md:grid-cols-2 lg:grid-cols-1">
                <SuggestionCard v-for="i in dummyDoc.issues" :key="i.id" :issue="i" :selected="false" />
              </div>
            </BaseCard>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>
