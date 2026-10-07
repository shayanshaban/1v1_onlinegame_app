<script setup>
const links = [
  { label: 'Home', href: '#', active: true },
  { label: 'Games', href: '#games', active: false },
  { label: 'Leaderboard', href: '#', active: false },
  { label: 'Profile', href: '#', active: false },
]

const mobileOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/5 bg-night-800/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-lg shadow-glow-violet">🎮</span>
        <span class="text-xl font-extrabold tracking-tight text-white">
          Play<span class="text-violet-400">Verse</span>
        </span>
      </a>

      <!-- Desktop nav -->
      <ul class="hidden items-center gap-9 md:flex">
        <li v-for="link in links" :key="link.label">
          <a
            :href="link.href"
            class="border-b-2 pb-1 text-sm font-medium transition-colors"
            :class="link.active
              ? 'border-violet-400 text-white'
              : 'border-transparent text-slate-400 hover:text-white'"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Desktop actions -->
      <div class="hidden items-center gap-3 md:flex">
        <a href="#" class="rounded-xl border border-white/15 px-5 py-2 text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">Login</a>
        <a href="#" class="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white shadow-glow-violet transition hover:bg-primary-dark">Sign Up</a>
      </div>

      <!-- Mobile toggle -->
      <button class="rounded-lg p-2 text-slate-300 hover:bg-white/5 md:hidden" aria-label="Toggle menu" @click="mobileOpen = !mobileOpen">
        <svg v-if="!mobileOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
        <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <div v-if="mobileOpen" class="border-t border-white/5 px-4 pb-6 pt-3 md:hidden">
      <ul class="space-y-1">
        <li v-for="link in links" :key="link.label">
          <a
            :href="link.href"
            class="block rounded-lg px-3 py-2 text-sm font-medium"
            :class="link.active ? 'bg-white/5 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
      <div class="mt-4 flex gap-3">
        <a href="#" class="flex-1 rounded-xl border border-white/15 px-5 py-2.5 text-center text-sm font-semibold text-white">Login</a>
        <a href="#" class="flex-1 rounded-xl bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white">Sign Up</a>
      </div>
    </div>
  </header>
</template>