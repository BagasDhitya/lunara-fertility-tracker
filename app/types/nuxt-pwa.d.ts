// types/nuxt-pwa.d.ts
import "nuxt";
import type { PWAOptions } from "@vite-pwa/nuxt";

declare module "nuxt/schema" {
  interface NuxtConfig {
    pwa?: PWAOptions;
  }
}
