<template>
    <div class="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-white min-h-screen">
        <!-- 🌸 BACKGROUND BLOBS -->
        <div v-motion :initial="{ opacity: 0, scale: 0.8 }" :enter="{ opacity: 0.6, scale: 1 }"
            :transition="{ duration: 1 }"
            class="absolute -top-40 -left-40 w-[480px] h-[480px] bg-pink-300 rounded-full blur-3xl" />
        <div v-motion :initial="{ opacity: 0, scale: 0.8 }" :enter="{ opacity: 0.5, scale: 1 }"
            :transition="{ duration: 1.2, delay: 0.2 }"
            class="absolute top-1/3 -right-40 w-[420px] h-[420px] bg-rose-300 rounded-full blur-3xl" />
        <div v-motion :initial="{ opacity: 0, scale: 0.8 }" :enter="{ opacity: 0.4, scale: 1 }"
            :transition="{ duration: 1.4, delay: 0.4 }"
            class="absolute bottom-0 left-1/4 w-[360px] h-[360px] bg-pink-200 rounded-full blur-3xl" />

        <!-- 🌙 HERO -->
        <section class="min-h-svh relative z-10 flex flex-col justify-center items-center text-center px-6 py-32">
            <div class="max-w-2xl">
                <h1 class="text-4xl md:text-5xl font-bold text-pink-600 mb-6 leading-tight">
                    Meet <span class="text-pink-500">Lunara</span><br />
                    Your Personal Cycle Companion
                </h1>

                <p class="text-gray-600 text-lg mb-12">
                    Understand your menstrual and fertility cycle — calmly, privately, and on your own terms.
                </p>

                <button v-motion :enter="{ scale: [1, 1.05, 1] }"
                    :transition="{ duration: 2, repeat: Infinity, ease: 'easeInOut' }" @click="goNext" class="bg-pink-500 hover:bg-pink-600 text-white
                       px-10 py-4 rounded-full font-semibold text-lg
                       shadow-lg hover:shadow-xl
                       transition transform hover:scale-110">
                    {{ hasData ? 'Continue with Lunara' : 'Start my cycle with Lunara' }}
                </button>

                <p class="mt-6 text-xs text-gray-400">
                    Works fully offline • Lunara keeps your data on your device
                </p>

                <p v-if="hasData" class="mt-4 text-sm text-gray-500">
                    Existing cycle data found on this device.
                </p>
            </div>
        </section>

        <!-- ✨ FEATURES -->
        <section id="features" class="min-h-svh relative z-10 py-28 px-6 bg-white/50 backdrop-blur">
            <div class="max-w-4xl mx-auto text-center mb-16">
                <h2 class="text-3xl font-semibold text-gray-800 mb-4">
                    Thoughtfully designed, just for you
                </h2>
                <p class="text-gray-600">
                    Lunara is built to respect your body, your rhythm, and your privacy.
                </p>
            </div>

            <ul v-motion :initial="{ opacity: 0 }" :enter="{ opacity: 1 }" :transition="{ staggerChildren: 0.15 }"
                class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <li v-for="item in features" :key="item.title" v-motion :initial="{ opacity: 0, y: 20 }"
                    :enter="{ opacity: 1, y: 0 }" class="bg-white/70 backdrop-blur rounded-2xl p-8 shadow-sm text-left">
                    <div class="flex items-start gap-4">
                        <span class="text-2xl">{{ item.icon }}</span>
                        <div>
                            <h3 class="font-semibold text-gray-800 mb-1">
                                {{ item.title }}
                            </h3>
                            <p class="text-gray-600 text-sm">
                                {{ item.text }}
                            </p>
                        </div>
                    </div>
                </li>
            </ul>
        </section>

        <!-- 🔐 PRIVACY STATEMENT -->
        <section id="privacy" class="min-h-1/2 relative z-10 py-32 px-6 text-center">
            <div class="max-w-2xl mx-auto">
                <h2 class="text-2xl font-semibold text-gray-800 mb-6">
                    Privacy is Lunara’s core — not a feature
                </h2>
                <p class="text-gray-600 text-lg mb-6">
                    Menstrual and fertility data is deeply personal.
                    That’s why Lunara processes everything locally on your device.
                </p>
                <p class="text-gray-500">
                    No servers. No analytics. No hidden data collection.
                </p>
            </div>
        </section>

    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const hasData = ref(false)

onMounted(() => {
    hasData.value = !!localStorage.getItem('cycle-data')
})

function goNext() {
    router.push(hasData.value ? '/dashboard' : '/period')
}

// Features array
const features = [
    {
        icon: '🌙',
        title: 'No account, ever',
        text: 'Lunara never asks for emails, logins, or personal identity.'
    },
    {
        icon: '📴',
        title: 'Offline-first',
        text: 'Track your cycle anytime — even without internet.'
    },
    {
        icon: '🧬',
        title: 'Cycle-aware estimation',
        text: 'Fertility windows calculated using established menstrual science.'
    },
    {
        icon: '🔐',
        title: 'Your data is yours',
        text: 'All cycle data stays locally on your device — always.'
    }
]
</script>
