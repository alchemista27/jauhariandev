<script setup lang="ts">
const social = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const links = [['LinkedIn','https://www.linkedin.com/in/aku-septian/'],['Threads','https://www.threads.com/@jauharian.dev'],['Instagram','https://www.instagram.com/jauharian.data/'],['Github','https://github.com/alchemista27']]
</script>
<template>
  <div class="fixed bottom-24 right-6 z-[60] flex flex-col items-end gap-3">
    <div v-if="social" class="social-menu"><a v-for="[name, href] in links" :key="href" :href="href" target="_blank" rel="noopener noreferrer">{{ name }}</a></div>
    <UButton class="floating-button" aria-label="Toggle Social Links" :disabled="!mounted" :aria-expanded="social" @click="social = !social"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg></UButton>
  </div>
  <div class="fixed bottom-6 right-6 z-[60]"><a class="floating-button" href="https://jauhariandev.my.id/contact" target="_blank" rel="noopener noreferrer" aria-label="Open contact on original website"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8z"/></svg></a></div>
</template>
