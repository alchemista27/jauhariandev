<script setup lang="ts">
defineProps<{ item: { title: string, image: string, alt: string, category: string, description: string, href: string | null, label: string | null, number: string | null, repoHref?: string }, theme?: boolean }>()
</script>
<template>
  <div data-testid="work-card"><div class="group space-y-8">
    <div class="relative aspect-video overflow-hidden rounded-2xl bg-surface shadow-sm ">
      <div class="absolute top-4 left-4 z-10 bg-neutral/80 backdrop-blur-sm  w-10 h-10 rounded-full flex items-center justify-center text-xs font-mono font-bold text-primary">{{ item.number }}</div>
      <img :src="item.image" :alt="item.alt" class="object-cover transition-transform duration-1000 group-hover:scale-105 " loading="eager" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent">
    </div>
    <div class="space-y-4 px-2"><div class="flex flex-col justify-between items-start gap-4" :class="theme ? 'sm:flex-row sm:items-center' : 'xl:flex-row xl:items-center'">
      <div class="space-y-1"><span class="text-label text-tertiary uppercase font-bold tracking-widest text-[10px]">{{ item.category }}</span><h3 class="text-primary group-hover:text-tertiary transition-colors" :class="theme ? 'text-3xl' : 'text-2xl'">{{ item.title }}</h3></div>
      <div class="flex flex-wrap gap-2">
        <a v-if="item.href" class="btn-primary text-xs py-2 px-6 rounded-full whitespace-nowrap" :href="item.href" target="_blank" rel="noopener noreferrer">{{ item.label }}</a>
        <a v-if="item.repoHref" class="btn-primary text-xs py-2 px-6 rounded-full whitespace-nowrap" :href="item.repoHref" target="_blank" rel="noopener noreferrer">Source Code</a>
      </div>
    </div><p class="text-secondary leading-relaxed max-w-xl" :class="{'text-sm': !theme}">{{ item.description }}</p></div>
  </div></div>
</template>
