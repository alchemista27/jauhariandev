<script setup lang="ts">
const open = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const route = useRoute()
const links = [ ['Home','/'], ['About','/about'], ['Work','/work'], ['WordPress Themes','/wordpress-themes'], ['Services','/services'], ['Contact','/contact'] ]
watch(() => route.fullPath, () => { open.value = false })
</script>
<template>
  <header class="relative z-50 w-full border-b border-secondary/10" @keydown.esc="open = false">
    <nav class="px-6 py-6 md:py-10 md:px-12 lg:px-24 max-w-7xl mx-auto flex items-center justify-between" aria-label="Main navigation">
      <NuxtLink to="/" class="flex items-center gap-4 group"><span class="overflow-hidden rounded-lg border border-secondary/20"><img src="/images/logo-jauhariandev.webp" alt="Jauhariandev Logo" width="40" height="40"></span><span class="text-label uppercase font-bold tracking-[0.2em]">Jauhariandev</span></NuxtLink>
      <div class="hidden md:flex gap-10 text-label uppercase font-bold tracking-widest text-[10px]"><NuxtLink v-for="[label, href] in links" :key="href" :to="href" class="transition-colors relative py-1" :class="{ 'text-tertiary': route.path === href || (href === '/work' && route.path.startsWith('/work/')) }">{{ label }}</NuxtLink></div>
      <UButton color="neutral" variant="ghost" class="md:hidden text-primary p-2 rounded-lg bg-surface border border-secondary/10" aria-label="Toggle Menu" :disabled="!mounted" :aria-expanded="open" aria-controls="mobile-menu" @click="open = !open">☰</UButton>
    </nav>
    <div v-if="open" id="mobile-menu" class="mobile-menu md:hidden"><NuxtLink v-for="[label, href] in links" :key="href" :to="href" @click="open = false">{{ label }}</NuxtLink></div>
  </header>
</template>
