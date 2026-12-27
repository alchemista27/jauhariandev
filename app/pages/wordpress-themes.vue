<script setup lang="ts">
import { themes } from "~/data/themes"
</script>
<template>

<div class="flex-grow"><main class="section-padding py-8 md:py-16 space-y-16 pb-16"><section class="max-w-3xl space-y-8"><div style="opacity: 1; transform: none;"><div><span class="text-label text-tertiary uppercase font-bold tracking-[0.2em] block mb-4">Premium Collection</span><h1 class="text-display text-primary">WordPress Themes</h1></div><p class="text-xl md:text-2xl font-h1 text-secondary leading-relaxed">A premium collection of WordPress themes designed for various needs: from blogs and e-commerce to online media and specialized marketplaces with optimal performance.</p></div></section><section class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 pb-16"><ProjectCard :item="item" :key="item.title" theme="" v-for="item in themes"></ProjectCard></section><section><div style="opacity: 1; transform: none;"><div class="bg-surface rounded-3xl p-12 md:p-24 text-center border border-secondary/5"><h2 class="text-display text-primary mb-8">Find Your Perfect Theme</h2><p class="text-xl text-secondary mb-12 max-w-2xl mx-auto">Every theme is designed with optimal performance, full features, and professional support for your website's success.</p><a class="btn-primary text-label font-bold tracking-[0.2em] px-12 py-6 uppercase" href="/contact">Consult Theme</a></div></div></section></main><!--$--><!--/$--></div>

</template>
