<script setup lang="ts">
defineProps<{item: {title:string, image:string, alt:string, category:string, description:string, href:string | null, label:string | null}}>()
</script>
<template>
  <div><div class="bg-surface rounded-2xl p-8 border border-secondary/10 flex flex-col h-full hover:border-tertiary/30 transition-all duration-300">
    <div class="relative aspect-video mb-8 overflow-hidden rounded-xl bg-neutral grayscale-[30%] hover:grayscale-0 transition-all duration-500"><img :alt="item.alt" :src="item.image" class="object-cover" loading="eager" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent"></div>
    <div class="space-y-4 flex-grow"><span class="text-label text-tertiary uppercase font-bold tracking-widest text-[10px]">{{ item.category }}</span><h3 class="text-2xl text-primary font-bold">{{ item.title }}</h3><p class="text-secondary text-sm leading-relaxed">{{ item.description }}</p></div>
    <div class="mt-10 pt-6 border-t border-secondary/10"><a v-if="item.href" class="btn-primary w-full text-center text-xs tracking-[0.2em]" :href="item.href" target="_blank" rel="noopener noreferrer">{{ item.label }}</a></div>
  </div></div>
</template>
