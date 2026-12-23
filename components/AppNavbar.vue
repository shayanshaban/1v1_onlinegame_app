<script setup>
const { $axios } = useNuxtApp()
const route = useRoute()
const links = [
  { label: 'Home', href: '/', active: false },
  // { label: 'Games', href: '#games', active: false },
  { label: 'Leaderboard', href: '/leader_board', active: false },
  // { label: 'Profile', href: '#', active: false },
]

const isActive = (href) => {
  return route.path === href
}

const mobileOpen = ref(false)

// Check if user is authenticated
const authToken = useCookie('auth_token')
const isAuthenticated = computed(() => !!authToken.value)

// Logout handler
const handleLogout = async () => {
  try {
    await $axios.post('/auth/logout')
    authToken.value = null
    navigateTo('/login')
  } catch (error) {
    console.error('Failed to Logout:', error)
  }
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/5 bg-night-800/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-2.5">
        <img src="/logo.png" class="size-9" alt="">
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
            :class="isActive(link.href)
              ? 'border-violet-400 text-white'
              : 'border-transparent text-slate-400 hover:text-white'"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Desktop actions -->
      <div class="hidden items-center gap-3 md:flex">
        <!-- Not authenticated -->
        <Transition mode="out-in">
          <!-- Not authenticated -->
          <div v-if="!isAuthenticated" class="flex items-center gap-3">
            <a href="/login" class="rounded-xl border border-white/15 px-5 py-2 text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">Login</a>
            <a href="/register" class="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white shadow-glow-violet transition hover:bg-primary-dark">Sign Up</a>
          </div>
          <!-- Authenticated -->
          <div v-else class="flex items-center gap-3">
            <a href="/account" class="rounded-xl border border-white/15 px-5 py-2 text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">
              <svg class="w-4 h-4 inline-block mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
              </svg>
              Account
            </a>
            <button
              @click="handleLogout"
              class="rounded-xl bg-red-500/20 px-5 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/30 border border-red-500/20"
            >
              Logout
            </button>
          </div>
        </Transition>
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
            :class="isActive(link.href) ? 'bg-white/5 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
      <div class="mt-4 flex gap-3">
        <!-- Not authenticated -->
        <template v-if="!isAuthenticated">
          <a href="/login" class="flex-1 rounded-xl border border-white/15 px-5 py-2.5 text-center text-sm font-semibold text-white">Login</a>
          <a href="/register" class="flex-1 rounded-xl bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white shadow-glow-violet transition hover:bg-primary-dark">Sign Up</a>
        </template>
        <!-- Authenticated -->
        <template v-else>
          <a href="/account" class="flex-1 rounded-xl border border-white/15 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">
            <svg class="w-4 h-4 inline-block mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
            Account
          </a>
          <button
            @click="handleLogout"
            class="flex-1 rounded-xl bg-red-500/20 px-5 py-2.5 text-center text-sm font-semibold text-red-400 transition hover:bg-red-500/30 border border-red-500/20"
          >
            Logout
          </button>
        </template>
      </div>
    </div>
  </header>
</template>