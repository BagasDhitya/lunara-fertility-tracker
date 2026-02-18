<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import Calendar from '~/components/Calendar.vue'

// ------------------- TYPES -------------------
interface CycleData {
  lastPeriod: string | null
  cycleLength: number
  periodDuration: number
}

// ------------------- ROUTER -------------------
const router = useRouter()

// ------------------- STATE -------------------
const cycle = ref<CycleData>({
  lastPeriod: null,
  cycleLength: 28,
  periodDuration: 5,
})

const nextPeriod = ref<Date | null>(null)
const ovulationDay = ref<Date | null>(null)
const currentPhase = ref('')

// ------------------- CYCLE LOGIC -------------------
function calculateCycle(c: CycleData) {
  if (!c.lastPeriod) return { nextPeriod: null, ovulationDay: null, currentPhase: '' }

  const last = new Date(c.lastPeriod)
  const next = new Date(last)
  next.setDate(last.getDate() + c.cycleLength)

  const ovulation = new Date(last)
  ovulation.setDate(last.getDate() + Math.floor(c.cycleLength / 2))

  const today = new Date()
  const daysSinceLast = Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))

  let phase = ''
  if (daysSinceLast < c.periodDuration) phase = 'Menstrual'
  else if (daysSinceLast < c.cycleLength / 2 - 1) phase = 'Follicular'
  else if (daysSinceLast < c.cycleLength / 2 + 1) phase = 'Fertile Window'
  else phase = 'Luteal'

  return { nextPeriod: next, ovulationDay: ovulation, currentPhase: phase }
}

// ------------------- FORMAT TANGGAL -------------------
function formatDate(date: Date | null) {
  if (!date) return ''
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

// ------------------- SCHEDULE NOTIFICATION -------------------
async function scheduleCycleNotification() {
  if (!("Notification" in window) || !("serviceWorker" in navigator)) return

  let permission = Notification.permission
  if (permission === "default") permission = await Notification.requestPermission()
  if (permission !== "granted") return

  const registration = await navigator.serviceWorker.ready
  if (!nextPeriod.value || !ovulationDay.value) return

  // Pesan notif sinkron dengan fase
  const body = `
Phase: ${currentPhase.value}
Next period: ${nextPeriod.value.toLocaleDateString()}
Ovulation: ${ovulationDay.value.toLocaleDateString()}
Take care and stay healthy!
  `.trim()

  // Jadwal notif jam 9 pagi hari ini
  const now = new Date()
  const today9am = new Date()
  today9am.setHours(9, 0, 0, 0)
  if (today9am.getTime() < now.getTime()) today9am.setDate(today9am.getDate() + 1)

  // Show notification immediately
  registration.showNotification("Cycle Reminder", {
    body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: "cycle-reminder"
  } as any)
  console.log("Notification scheduled for:", today9am.toLocaleString())
}

// ------------------- CLIENT LOAD -------------------
onMounted(() => {
  const saved = localStorage.getItem('cycle-data')
  if (saved) Object.assign(cycle.value, JSON.parse(saved))

  if (!cycle.value.lastPeriod) {
    router.replace('/')
    return
  }

  const result = calculateCycle(cycle.value)
  nextPeriod.value = result.nextPeriod
  ovulationDay.value = result.ovulationDay
  currentPhase.value = result.currentPhase

  // Jadwalkan notif
  scheduleCycleNotification()
})

// ------------------- WATCH -------------------
watch(cycle, () => {
  const result = calculateCycle(cycle.value)
  nextPeriod.value = result.nextPeriod
  ovulationDay.value = result.ovulationDay
  currentPhase.value = result.currentPhase
  scheduleCycleNotification()
}, { deep: true })

// ------------------- PHASE UI -------------------
const phaseTip = computed(() => {
  switch (currentPhase.value) {
    case 'Follicular': return 'Energy is rising. A good time to start things.'
    case 'Fertile Window': return 'Your fertile window is near. Stay nourished and hydrated.'
    case 'Luteal': return 'Slow down. Prioritize rest and gentle routines.'
    case 'Menstrual': return 'Rest and care for yourself.'
    default: return ''
  }
})

const phaseColor = computed(() => {
  switch (currentPhase.value) {
    case 'Fertile Window': return 'bg-green-100 text-green-700'
    case 'Menstrual': return 'bg-rose-100 text-rose-700'
    default: return 'bg-pink-100 text-pink-700'
  }
})
</script>

<template>
  <div class="min-h-svh bg-pink-50 px-4 py-8">
    <div class="max-w-md mx-auto space-y-6">
      <div class="text-center">
        <h1 class="text-2xl font-semibold text-pink-600">Your cycle today</h1>
        <p class="text-sm text-gray-500 mt-1">A gentle overview of where you are right now</p>
      </div>

      <div v-if="!cycle.lastPeriod" class="bg-white rounded-2xl p-6 text-center">
        <p class="text-gray-600 mb-4">No cycle data yet.</p>
        <NuxtLink to="/period" class="inline-block bg-pink-500 text-white px-6 py-3 rounded-full font-medium">
          Add your first period
        </NuxtLink>
      </div>

      <div v-else class="space-y-5">
        <div class="bg-white rounded-2xl p-5">
          <p class="text-xs text-gray-400 mb-1">Current phase</p>
          <div class="flex items-center justify-between">
            <span class="font-semibold text-gray-800">{{ currentPhase }}</span>
            <span class="text-xs px-3 py-1 rounded-full" :class="phaseColor">Today</span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl p-4">
            <p class="text-xs text-gray-400 mb-1">Next period</p>
            <p class="font-medium text-gray-800">{{ formatDate(nextPeriod) }}</p>
          </div>
          <div class="bg-white rounded-2xl p-4">
            <p class="text-xs text-gray-400 mb-1">Ovulation</p>
            <p class="font-medium text-gray-800">{{ formatDate(ovulationDay) }}</p>
          </div>
        </div>

        <div class="rounded-2xl p-5 bg-gradient-to-br from-pink-100 to-rose-100">
          <p class="text-sm text-gray-700">{{ phaseTip }}</p>
        </div>

        <div class="bg-white rounded-2xl p-4">
          <Calendar :last-period="cycle.lastPeriod" :cycle-length="cycle.cycleLength"
            :period-duration="cycle.periodDuration" />
        </div>

        <NuxtLink to="/period"
          class="block text-center bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-semibold transition">
          Update cycle data
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
