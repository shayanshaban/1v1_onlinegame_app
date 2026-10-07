<script setup>
defineProps({
  game: { type: Object, required: true },
})
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-night-700 transition duration-300 hover:-translate-y-1.5 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/40">
    <div class="relative h-48 overflow-hidden">
      <img :src="game.image" :alt="game.title" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
      <div class="absolute inset-0 bg-gradient-to-t from-night-700 via-transparent to-transparent" />
    </div>

    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-bold text-white">{{ game.title }}</h3>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{{ game.description }}</p>

      <div class="mt-6 flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-2 text-sm text-slate-400">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
          </svg>
          {{ game.players }} Players
        </span>

        <a href="#" class="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark">
          Play Online
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>
    </div>
  </article>
</template>