<template>
  <footer class="bg-ink text-white py-8 sm:py-10 lg:py-12 border-t-4 border-rust">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Footer Grid -->
      <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
        <!-- Brand -->
        <div>
          <h2 class="font-display text-2xl sm:text-3xl font-black text-paper mb-2">
            Baringo <span class="text-rust">Online</span>
          </h2>
          <p class="text-xs sm:text-sm leading-relaxed text-white text-opacity-70 mb-3">
            Independent community journalism from Baringo County, Kenya.
          </p>
          <a href="mailto:editor@baringoonline.com" class="text-rust font-condensed text-10px sm:text-11px tracking-wider inline-block hover:text-rust-dark transition-colors">
            editor@baringoonline.com
          </a>
        </div>

        <!-- Categories -->
        <div>
          <h4 class="font-condensed text-10px font-bold tracking-wider uppercase text-paper border-b border-white border-opacity-20 pb-2 mb-3">
            Categories
          </h4>
          <ul class="flex flex-col gap-2">
            <li v-for="item in categories" :key="item">
              <NuxtLink :to="`/category/${item.toLowerCase()}`" class="text-xs sm:text-sm text-white text-opacity-70 hover:text-rust transition-colors">
                {{ item }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Information -->
        <div>
          <h4 class="font-condensed text-10px font-bold tracking-wider uppercase text-paper border-b border-white border-opacity-20 pb-2 mb-3">
            Information
          </h4>
          <ul class="flex flex-col gap-2">
            <li><NuxtLink to="/about" class="text-xs sm:text-sm text-white text-opacity-70 hover:text-rust transition-colors">About Us</NuxtLink></li>
            <li><NuxtLink to="/contact" class="text-xs sm:text-sm text-white text-opacity-70 hover:text-rust transition-colors">Contact</NuxtLink></li>
            <li><NuxtLink to="/subscribe" class="text-xs sm:text-sm text-white text-opacity-70 hover:text-rust transition-colors">Subscribe</NuxtLink></li>
          </ul>
        </div>

        <!-- Legal -->
        <div>
          <h4 class="font-condensed text-10px font-bold tracking-wider uppercase text-paper border-b border-white border-opacity-20 pb-2 mb-3">
            Legal
          </h4>
          <ul class="flex flex-col gap-2">
            <li><NuxtLink to="/privacy" class="text-xs sm:text-sm text-white text-opacity-70 hover:text-rust transition-colors">Privacy Policy</NuxtLink></li>
            <li><NuxtLink to="/terms" class="text-xs sm:text-sm text-white text-opacity-70 hover:text-rust transition-colors">Terms of Service</NuxtLink></li>
          </ul>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="border-t border-white border-opacity-10 pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 font-condensed text-9px sm:text-10px tracking-wider uppercase text-white text-opacity-60">
        <span>&copy; 2024-{{ currentYear }} Baringo Online. All rights reserved.</span>
        <div class="flex gap-3 sm:gap-4">
          <a href="#" class="text-rust hover:text-rust-dark transition-colors">Follow on X</a>
          <a href="#" class="text-rust hover:text-rust-dark transition-colors">Like on Facebook</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const currentYear = ref(new Date().getFullYear())

const categories = [
  'Politics',
  'Health',
  'Budget',
  'Business',
  'Education',
  'Community',
  'Opinion',
]
</script>

<style scoped>
.text-11px { font-size: 11px; }
.text-13px { font-size: 13px; }
.text-28px { font-size: 28px; }
.mb-2.5 { margin-bottom: 10px; }
.pb-2.5 { padding-bottom: 10px; }
.mb-4 { margin-bottom: 16px; }
.mb-10 { margin-bottom: 40px; }
.pt-12 { padding-top: 48px; }
.pb-6 { padding-bottom: 24px; }
.pt-5 { padding-top: 20px; }
.gap-10 { gap: 40px; }
</style>
