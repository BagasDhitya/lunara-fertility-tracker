<template>
  <NuxtLayout>
    <ClientOnly>
      <Navbar />
    </ClientOnly>

    <ClientOnly>
      <NuxtPage />
    </ClientOnly>
  </NuxtLayout>
</template>

<script setup lang="ts">
import Navbar from '~/components/Navbar.vue'
</script>
