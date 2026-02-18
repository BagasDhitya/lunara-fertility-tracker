<template>
    <div>
        <!-- Legend -->
        <div class="flex gap-4 mb-4 text-sm">
            <div class="flex items-center gap-1">
                <span class="w-4 h-4 bg-pink-300 rounded"></span>
                <span>Menstruation</span>
            </div>
            <div class="flex items-center gap-1">
                <span class="w-4 h-4 bg-yellow-200 rounded"></span>
                <span>Fertile Window</span>
            </div>
            <div class="flex items-center gap-1">
                <span class="w-4 h-4 bg-gray-100 rounded border border-gray-300"></span>
                <span>Normal</span>
            </div>
        </div>

        <!-- Calendar -->
        <div class="grid grid-cols-7 gap-2 mt-6 text-sm">
            <div v-for="d in days" :key="d.date.toISOString()" class="p-2 rounded text-center" :class="d.class">
                {{ d.day }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    lastPeriod: string | null
    cycleLength: number
    periodDuration: number
}>()

const days = computed(() => {
    if (!props.lastPeriod) return []

    const base = new Date(props.lastPeriod)
    const result = []

    for (let i = 0; i < 30; i++) {
        const d = new Date(base)
        d.setDate(base.getDate() + i)

        // Default: normal day
        let cls = 'bg-gray-100'

        // Menstruation days
        if (i < props.periodDuration) cls = 'bg-pink-300'

        // Fertile window
        if (i >= props.cycleLength - 19 && i <= props.cycleLength - 14)
            cls = 'bg-yellow-200'

        result.push({
            day: d.getDate(),
            date: d,
            class: cls
        })
    }

    return result
})
</script>
