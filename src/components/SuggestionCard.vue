<script setup>
import { CATEGORIES } from '../assets/dummyData'

defineProps({
  issue: { type: Object, required: true },
  selected: Boolean,
})
defineEmits(['pick'])
</script>

<template>
  <!-- Kartu saran tampilan: menampilkan teks asli dan rekomendasi perbaikan dari data dummy -->
  <article
    @click="$emit('pick', issue.id)"
    :class="[
      'swiss-snap cursor-pointer border-2 p-4',
      selected ? 'border-black bg-black text-white' : 'border-black bg-white hover:bg-[#F2F2F2]',
    ]"
  >
    <div class="mb-2 flex items-center gap-2 text-xs">
      <span class="bg-[#FF3000] px-1.5 py-0.5 font-mono font-bold text-white">{{ CATEGORIES[issue.type].num }}</span>
      <i :class="['fa-solid', CATEGORIES[issue.type].icon]"></i>
      <span class="font-bold uppercase tracking-widest">{{ CATEGORIES[issue.type].label }}</span>
      <i :class="['fa-solid fa-plus ml-auto transition-transform duration-200', selected && 'rotate-90 text-[#FF3000]']"></i>
    </div>
    <p class="text-sm leading-relaxed">{{ issue.message }}</p>
    <div class="mt-3 space-y-1.5 border-t-2 pt-3 text-sm" :class="selected ? 'border-white/30' : 'border-black/10'">
      <p class="text-[#FF3000] line-through decoration-2">{{ issue.text }}</p>
      <p class="border-2 border-black bg-black px-2 py-1 font-medium text-white" :class="selected && '!border-white'">
        {{ issue.suggestion }}
      </p>
    </div>
  </article>
</template>
