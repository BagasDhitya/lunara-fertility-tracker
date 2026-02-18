<template>
    <header class="z-20 fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4
        bg-white/30 backdrop-blur-md shadow-md">
        <!-- Logo -->
        <div class="flex items-center gap-3 cursor-pointer" @click="goHome">
            <img src="/favicon.png" alt="Lunara Logo" class="w-10 h-10 rounded-full" />
            <span class="text-2xl font-bold text-pink-600">Lunara</span>
        </div>

        <!-- Navigation Links Desktop -->
        <nav class="hidden md:flex gap-6 text-gray-700 font-medium">
            <a href="/dashboard" @click.prevent="goDashboard" class="hover:text-pink-500 transition">Dashboard</a>
            <a href="/period" class="hover:text-pink-500 transition">Period</a>
        </nav>

        <!-- Hamburger Mobile -->
        <button class="md:hidden text-gray-700 text-2xl" @click="toggleMobile">☰</button>

        <!-- Sidebar Mobile -->
        <transition name="slide">
            <aside v-if="mobileOpen"
                class="fixed top-0 left-0 w-30 h-screen bg-white/80 backdrop-blur-md shadow-lg z-30 flex flex-col p-6 gap-6 md:hidden">
                <button class="self-end text-gray-700 text-2xl" @click="toggleMobile">×</button>
                <a href="#" @click.prevent="goDashboard" class="hover:text-pink-500 transition">Dashboard</a>
                <a href="/period" @click="toggleMobile" class="hover:text-pink-500 transition">Period</a>
            </aside>
        </transition>

        <!-- Overlay -->
        <transition name="fade">
            <div v-if="mobileOpen" class="fixed inset-0 bg-black/30 z-20" @click="toggleMobile"></div>
        </transition>
    </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const mobileOpen = ref(false)
const router = useRouter()

function toggleMobile() {
    mobileOpen.value = !mobileOpen.value
}

function goHome() {
    router.push('/')
    mobileOpen.value = false
}

function goDashboard() {
    if (typeof window !== 'undefined') {
        const cycleDataRaw = localStorage.getItem('cycle-data')
        const cycleData = cycleDataRaw ? JSON.parse(cycleDataRaw) : null

        if (!cycleData || !cycleData.lastPeriod) {
            alert('Please input your period before accessing dashboard!')
            return
        }
    }

    router.push('/dashboard')
    mobileOpen.value = false
}
</script>

<style>
/* Animasi slide sidebar */
.slide-enter-active,
.slide-leave-active {
    transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
    transform: translateX(-100%);
}

.slide-enter-to,
.slide-leave-from {
    transform: translateX(0);
}

/* Animasi fade overlay */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}
</style>
