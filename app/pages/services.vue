<script setup lang="ts">
import { services } from "~/data/services"
</script>
<template>

<div class="flex-grow"><main class="section-padding py-8 md:py-16 space-y-16 pb-16"><section class="max-w-3xl space-y-8"><div style="opacity: 1; transform: none;"><div><span class="text-label text-tertiary uppercase font-bold tracking-[0.2em] block mb-4">Strategic Offerings</span><h1 class="text-display text-primary">Expert Services</h1></div><p class="text-xl md:text-2xl font-h1 text-secondary leading-relaxed">From precise graphic design to complex enterprise software systems, I provide tailored digital solutions designed to accelerate your business growth.</p></div></section><section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-16"><ServiceCard :item="item" :key="item.title" v-for="item in services"></ServiceCard></section></main><!--$--><!--/$--></div>

</template>
