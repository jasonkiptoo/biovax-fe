<template>
  <header class="bg-ink text-paper border-b-4 border-rust">
    <!-- Top Bar -->
    <div class="bg-ink border-b border-white border-opacity-12 px-4 sm:px-6 lg:px-10 py-2 flex justify-between items-center font-condensed text-9px sm:text-10px tracking-widest uppercase text-rust">
      <span class="hidden sm:inline">{{ currentDate }}</span>
      <span class="text-center flex-1 sm:flex-none">Baringo County, Kenya</span>
      <span class="hidden sm:inline">{{ weather }}</span>
    </div>

    <!-- Logo Section -->
    <div class="text-center py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-10 flex items-center justify-center gap-4">
      <div class="w-12 h-12 sm:w-14 sm:h-14 bg-rust rounded flex-shrink-0 flex items-center justify-center font-display font-black text-lg sm:text-xl text-white">
        B
      </div>
      <div>
        <div class="font-condensed text-9px sm:text-10px tracking-wider uppercase text-rust mb-1">
          Est. 2024 · Independent Community Journalism
        </div>
        <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tighter text-paper">
          Baringo <span class="text-rust">Online</span>
        </h1>
        <div class="font-serif italic text-9px sm:text-10px text-white text-opacity-70 mt-1 tracking-wider">
          "Your Ultimate News Source"
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const currentDate = ref('')
const weather = ref('Kabarnet 24°C ☀️')

onMounted(() => {
  const date = new Date()
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }
  currentDate.value = date.toLocaleDateString('en-US', options)
})
</script>

<style scoped>
.text-11px {
  font-size: 11px;
}
</style>
