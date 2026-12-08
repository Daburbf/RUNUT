<script setup>
import { CATEGORIES } from '../assets/dummyData'

defineProps({
  issue: { type: Object, required: true },
  selected: Boolean,
  interactive: { type: Boolean, default: true },
})
defineEmits(['pick', 'apply', 'dismiss'])
</script>

<template>
  <article
    @click="$emit('pick', issue.id)"
    :class="[
      'swiss-snap cursor-pointer border-2 p-4',
      selected
        ? 'border-black bg-black text-white dark:border-[#FF3000] dark:bg-[#121212] dark:text-white'
        : 'border-black bg-white hover:bg-[#F2F2F2] dark:border-white/20 dark:bg-[#0A0A0A] dark:hover:border-white/40 dark:hover:bg-[#111111]',
    ]"
  >
    <div class="mb-2 flex items-center gap-2 text-xs">
      <span class="bg-[#FF3000] px-1.5 py-0.5 font-mono font-bold text-white">{{ CATEGORIES[issue.type].num }}</span>
      <i :class="['fa-solid', CATEGORIES[issue.type].icon]"></i>
      <span class="font-bold uppercase tracking-widest">{{ CATEGORIES[issue.type].label }}</span>
      <i :class="['fa-solid fa-plus ml-auto transition-transform duration-200', selected && 'rotate-90 text-[#FF3000]']"></i>
    </div>
    <p class="text-sm leading-relaxed">{{ issue.message }}</p>
    <div class="mt-3 space-y-1.5 border-t-2 pt-3 text-sm" :class="selected ? 'border-white/30 dark:border-white/15' : 'border-black/10 dark:border-white/10'">
      <p class="text-[#FF3000] line-through decoration-2">{{ issue.text }}</p>
      <p
        class="border-2 px-2 py-1 font-medium"
        :class="
          selected
            ? 'border-white bg-black text-white dark:border-white/30 dark:bg-black dark:text-white'
            : 'border-black bg-black text-white dark:border-white/20 dark:bg-black dark:text-white'
        "
      >
        {{ issue.suggestion }}
      </p>
    </div>
    <div v-if="interactive" class="mt-3 flex gap-2 pt-1">
      <button
        type="button"
        @click.stop="$emit('apply', issue.id)"
        :class="[
          'swiss-snap flex-1 border-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest',
          selected
            ? 'border-[#FF3000] bg-[#FF3000] text-white hover:bg-white hover:border-white hover:text-black'
            : 'border-black bg-black text-white hover:border-[#FF3000] hover:bg-[#FF3000] dark:border-white dark:bg-white dark:text-black dark:hover:border-[#FF3000] dark:hover:bg-[#FF3000] dark:hover:text-white',
        ]"
      >
        <i class="fa-solid fa-check mr-1"></i>Terapkan
      </button>
      <button
        type="button"
        @click.stop="$emit('dismiss', issue.id)"
        :class="[
          'swiss-snap border-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest',
          selected
            ? 'border-white/40 text-white hover:border-white hover:bg-white hover:text-black'
            : 'border-black bg-white text-black hover:bg-black hover:text-white dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black',
        ]"
      >
        Abaikan
      </button>
    </div>
  </article>
</template>
