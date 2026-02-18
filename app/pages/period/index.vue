<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ---------- FORM STATE ----------
const lastPeriod = ref<string | null>(null)
const cycleLength = ref<number>(28)
const periodDuration = ref<number>(5)

// ---------- GUIDE STATE ----------
const showGuide = ref(false)
const step = ref(-1)
const steps = [
  { title: 'Last period start', text: 'Select the first day of your last period.' },
  { title: 'Cycle length', text: 'Average number of days in one cycle.' },
  { title: 'Period duration', text: 'How many days your period usually lasts.' }
]

// ---------- CLIENT ONLY ----------
onMounted(() => {
  if (typeof window === 'undefined') return
  const saved = localStorage.getItem('cycle-data')
  if (saved) Object.assign({ lastPeriod, cycleLength, periodDuration }, JSON.parse(saved))

  if (!localStorage.getItem('cycle-guide-seen')) {
    showGuide.value = true
    step.value = 0
  }
})

function nextStep() {
  if (step.value < steps.length - 1) step.value++
  else {
    showGuide.value = false
    step.value = -1
    localStorage.setItem('cycle-guide-seen', 'true')
  }
}

// ---------- SAVE ----------
function save() {
  if (typeof window !== 'undefined') {
    localStorage.setItem('cycle-data', JSON.stringify({
      lastPeriod: lastPeriod.value,
      cycleLength: cycleLength.value,
      periodDuration: periodDuration.value
    }))
  }
  router.push('/dashboard')
}

// ---------- HIGHLIGHT ----------
function highlight(active: boolean) {
  return active ? 'relative z-30 ring-2 ring-pink-400 rounded-xl p-1 bg-white transition' : ''
}
</script>

<template>
  <div class="min-h-svh bg-pink-50 flex items-center px-4 relative">
    <div class="w-full max-w-md mx-auto bg-white rounded-2xl p-6 relative z-10">
      <h1 class="text-xl font-semibold text-pink-600 mb-1">Update your cycle</h1>
      <p class="text-sm text-gray-500 mb-6">Just three details. Your data stays on this device.</p>

      <form @submit.prevent="save" class="space-y-5">
        <div :class="highlight(step === 0)">
          <label class="block text-sm font-medium mb-1">Last period start date</label>
          <input type="date" v-model="lastPeriod" required class="w-full border border-gray-300 rounded-lg p-3" />
        </div>

        <div :class="highlight(step === 1)">
          <label class="block text-sm font-medium mb-1">Cycle length (days)</label>
          <p class="text-xs text-gray-500 mb-2">Usually 26–32 days.</p>
          <input type="number" v-model.number="cycleLength" min="20" max="45"
            class="w-full border border-gray-300 rounded-lg p-3" />
        </div>

        <div :class="highlight(step === 2)">
          <label class="block text-sm font-medium mb-1">Period duration (days)</label>
          <p class="text-xs text-gray-500 mb-2">Commonly 3–7 days.</p>
          <input type="number" v-model.number="periodDuration" min="1" max="10"
            class="w-full border border-gray-300 rounded-lg p-3" />
        </div>

        <button type="submit"
          class="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-semibold transition">Save</button>
      </form>

      <p class="mt-4 text-xs text-gray-400 text-center">You can update this anytime.</p>
    </div>

    <!-- GUIDE OVERLAY -->
    <div v-if="showGuide" class="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-20">
      <div class="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center">
        <h3 class="font-semibold text-pink-600 mb-2">{{ steps[step]?.title }}</h3>
        <p class="text-sm text-gray-600 mb-5">{{ steps[step]?.text }}</p>
        <button @click="nextStep"
          class="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-full font-medium transition">
          {{ step === steps.length - 1 ? 'Got it' : 'Next' }}
        </button>
      </div>
    </div>
  </div>
</template>
