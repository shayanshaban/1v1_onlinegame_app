<script setup>
import { UseImager } from '~/composables/UserImager';
const {Imager} = UseImager();
defineProps({
  game: { type: Object, required: true },
})
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-night-700 transition duration-300 hover:-translate-y-1.5 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/40">
    <div class="relative h-48 overflow-hidden">
      <img :src="Imager(game.image)" :alt="game.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
    </div>

    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-bold text-white">{{ game.name }}</h3>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{{ game.description }}</p>

      <div class="mt-6 flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-2 text-sm text-slate-400">
          <img src="/icons/player.svg" alt="">
          {{ game.player_count }} Players
        </span>

        <a :href="game.href" class="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark">
          Play Online
          <img src="/icons/arrow.svg" alt="">
        </a>
      </div>
    </div>
  </article>
</template>