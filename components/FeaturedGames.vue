<script setup>
const { $axios } = useNuxtApp()

const games = ref([
  {
    name: 'Tic-Tac-Toe',
    description: 'A classic game of strategy. Get 3 in a row and win!',
    players: 2,
    image: 'games/tic_tac_toe.png',
  },
  {
    name: 'Rock Paper Scissors',
    description: 'Simple rules, endless fun. Choose wisely!',
    players: 2,
    image: 'games/rock_paper_scissors.png',
  },
  {
    name: 'Connect Four',
    description: 'Drop your discs and be the first to get four in a row!',
    players: 2,
    image: 'games/connect_four.png',
  },
])

const fetchGames = async () => {
  try {
    const response = await $axios.get('/games/list')
    games.value = response.data
  } catch (error) {
    console.error('Failed to fetch games:', error)
  }
}

onMounted(fetchGames)
</script>

<template>
  <section id="games" class="bg-night-800 py-20 ">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Featured Games</h2>
          <p class="mt-2 text-slate-400">Choose your game and find your opponent. It's that simple.</p>
        </div>
        <a href="#" class="group inline-flex items-center gap-2 font-semibold text-violet-400 transition hover:text-violet-300">
          View All Games
          <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <GameCard v-for="game in games" :key="game.name" :game="game" />
      </div>
    </div>
  </section>
</template>