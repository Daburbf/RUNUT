<script setup>
import { ref, computed, onMounted, watch } from 'vue'
const props = defineProps({ score: Number })
// Dokumentasi: skor Swiss = angka raksasa hitam + bilah blok merah.
// Tanpa ring gradien. Merah hanya untuk angka/bilah.
const barWidth = ref(0)
const bar = computed(() => `${barWidth.value}%`)
const grade = computed(() => (props.score >= 80 ? 'AMAN' : props.score >= 55 ? 'LUMAYAN' : 'BANYAK PR'))

onMounted(() => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      barWidth.value = props.score ?? 0
    })
  })
})

watch(
  () => props.score,
  (val) => {
    barWidth.value = val ?? 0
  }
)
</script>
<template>
  <div class="flex items-end gap-6">
    <p class="text-6xl font-black leading-none tracking-tighter sm:text-7xl lg:text-8xl">{{ score }}</p>
    <div class="flex-1 pb-2">
      <p class="mb-2 inline-block bg-[#FF3000] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-white">{{ grade }}</p>
      <div class="h-4 w-full overflow-hidden border-2 border-black bg-white dark:border-white/25 dark:bg-[#0D0D0D]" role="img" :aria-label="`Skor ${score} dari 100`">
        <div class="h-full bg-[#FF3000] transition-[width] duration-700 ease-out" :style="{ width: bar }"></div>
      </div>
      <p class="mt-1 font-mono text-[11px] uppercase tracking-widest text-black/60 dark:text-white/60">Nilai / 100</p>
    </div>
  </div>
</template>
