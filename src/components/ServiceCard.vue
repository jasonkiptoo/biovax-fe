<template>
  <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
    <!-- Service Header -->
    <div class="w-full px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 bg-gradient-to-r from-primary/5 to-primary/10 border-b border-primary/20">
      <div class="flex items-start gap-3">
        <span class="text-3xl sm:text-4xl">💳</span>
        <div class="flex-grow">
          <h3 class="text-lg sm:text-xl font-bold text-gray-800 line-clamp-2">{{ service.name }}</h3>
        </div>
      </div>
    </div>

    <!-- Service Details -->
    <div class="p-4 sm:p-6 flex flex-col flex-grow">
      <p class="text-gray-600 text-sm sm:text-base mb-4 flex-grow line-clamp-3">{{ service.description }}</p>

      <!-- Pricing Section -->
      <div class="mb-5 pt-4 border-t border-gray-200">
        <p class="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wide">Pricing</p>
        <div v-if="service.discount" class="space-y-2">
          <div class="flex items-center gap-3">
            <span class="text-gray-400 line-through text-sm">KES {{ formatPrice(service.price) }}</span>
            <span class="bg-red-50 text-red-600 px-2.5 py-1 rounded-full text-xs font-semibold">{{ discountPercentage }}% OFF</span>
          </div>
          <div class="text-3xl font-bold text-primary">KES {{ formatPrice(discountedPrice) }}</div>
        </div>
        <div v-else class="text-3xl font-bold text-gray-800">KES {{ formatPrice(service.price) }}</div>
      </div>

      <!-- Subscribe Button -->
      <AppButton
        variant="primary"
        size="md"
        class="w-full mt-auto"
        :loading="isLoading"
        label="Subscribe Now"
        @click="handleSubscribe"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import AppButton from './AppButton.vue'

/**
 * ServiceCard Component
 * Display service with pricing and subscribe button - mobile responsive
 */
const props = defineProps({
  service: {
    type: Object,
    required: true,
  },
  isLoading: Boolean,
})

const emit = defineEmits(['subscribe'])

const discountPercentage = computed(() => {
  if (!props.service.discount) return 0
  const percentage = (props.service.discount / props.service.price) * 100
  return Math.round(percentage)
})

const discountedPrice = computed(() => {
  if (!props.service.discount) return props.service.price
  return props.service.price - props.service.discount
})

const formatPrice = (price) => {
  return Number(price).toLocaleString()
}

const handleSubscribe = () => {
  emit('subscribe', props.service.id)
}
</script>
