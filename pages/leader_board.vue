<template>
  <div>
    <AppNavbar />

    <main class="min-h-screen bg-night-900 py-12 px-4">
      <div class="mx-auto max-w-5xl">
        <div class="min-h-screen flex items-center justify-center p-4">
          <div class="w-full max-w-2xl">

            <div class="bg-[#111D36] rounded-2xl p-6 sm:p-8 shadow-lg border border-[#914EFF]/20">

              <!-- Header -->
              <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6845FF] to-[#914EFF] mb-4">
                  <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M8 21h8m-4-4v4m-7-8a4 4 0 01-4-4V5h4m14 8a4 4 0 004-4V5h-4M7 5h10v5a5 5 0 01-10 0V5z" />
                  </svg>
                </div>

                <h1 class="text-3xl font-bold text-[#F5F7FF] mb-2">
                  Leaderboard
                </h1>

                <p class="text-[#A9B5D0]">
                  See who's leading the competition
                </p>
              </div>

              <!-- Loading -->
              <div v-if="isLoading" class="py-16 flex justify-center">
                <svg class="animate-spin h-8 w-8 text-[#914EFF]" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10"
                    stroke="currentColor" stroke-width="4" fill="none" />
                  <path class="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>

              <!-- Error -->
              <div v-else-if="errorMessage"
                class="text-center py-10 text-red-400">
                {{ errorMessage }}
              </div>

              <template v-else>

                <!-- Top 3 Players -->
                <div v-if="leaderboard.length" class="grid grid-cols-3 gap-3 mb-10 items-end">

                  <!-- Second Place -->
                  <div v-if="leaderboard[1]" class="text-center">
                    <div class="w-14 h-14 mx-auto rounded-full bg-[#A9B5D0]/20 border-2 border-[#A9B5D0] flex items-center justify-center mb-3">
                      <span class="text-xl font-bold text-[#A9B5D0]">
                        {{ getInitial(leaderboard[1].username) }}
                      </span>
                    </div>

                    <p class="text-[#F5F7FF] font-semibold truncate text-sm">
                      {{ leaderboard[1].username }}
                    </p>

                    <p class="text-[#A9B5D0] text-xs mt-1">
                      {{ leaderboard[1].total_wins }} Wins
                    </p>

                    <div class="mt-4 h-20 rounded-t-xl bg-gradient-to-b from-[#A9B5D0]/30 to-[#A9B5D0]/5 border-t-2 border-[#A9B5D0] flex items-center justify-center">
                      <span class="text-3xl font-bold text-[#A9B5D0]">2</span>
                    </div>
                  </div>

                  <!-- First Place -->
                  <div v-if="leaderboard[0]" class="text-center">
                    <div class="text-2xl mb-2">👑</div>

                    <div class="w-16 h-16 mx-auto rounded-full bg-[#FBBF24]/20 border-2 border-[#FBBF24] flex items-center justify-center mb-3">
                      <span class="text-2xl font-bold text-[#FBBF24]">
                        {{ getInitial(leaderboard[0].username) }}
                      </span>
                    </div>

                    <p class="text-[#F5F7FF] font-bold truncate text-sm">
                      {{ leaderboard[0].username }}
                    </p>

                    <p class="text-[#FBBF24] text-xs mt-1 font-semibold">
                      {{ leaderboard[0].total_wins }} Wins
                    </p>

                    <div class="mt-4 h-28 rounded-t-xl bg-gradient-to-b from-[#FBBF24]/30 to-[#FBBF24]/5 border-t-2 border-[#FBBF24] flex items-center justify-center">
                      <span class="text-4xl font-bold text-[#FBBF24]">1</span>
                    </div>
                  </div>

                  <!-- Third Place -->
                  <div v-if="leaderboard[2]" class="text-center">
                    <div class="w-14 h-14 mx-auto rounded-full bg-[#CD7F32]/20 border-2 border-[#CD7F32] flex items-center justify-center mb-3">
                      <span class="text-xl font-bold text-[#CD7F32]">
                        {{ getInitial(leaderboard[2].username) }}
                      </span>
                    </div>

                    <p class="text-[#F5F7FF] font-semibold truncate text-sm">
                      {{ leaderboard[2].username }}
                    </p>

                    <p class="text-[#A9B5D0] text-xs mt-1">
                      {{ leaderboard[2].total_wins }} Wins
                    </p>

                    <div class="mt-4 h-16 rounded-t-xl bg-gradient-to-b from-[#CD7F32]/30 to-[#CD7F32]/5 border-t-2 border-[#CD7F32] flex items-center justify-center">
                      <span class="text-3xl font-bold text-[#CD7F32]">3</span>
                    </div>
                  </div>

                </div>

                <!-- Players List -->
                <div>
                  <div class="flex items-center justify-between mb-4">
                    <h2 class="text-lg font-bold text-[#F5F7FF]">
                      All Players
                    </h2>

                    <span class="text-xs text-[#A9B5D0] bg-[#0D1529] px-3 py-1 rounded-full">
                      {{ leaderboard.length }} Players
                    </span>
                  </div>

                  <div class="space-y-3">
                    <div
                      v-for="(player, index) in leaderboard"
                      :key="player.username"
                      class="flex items-center justify-between p-4 rounded-xl bg-[#0D1529] border border-[#914EFF]/10 hover:border-[#914EFF]/40 transition-all"
                    >
                      <div class="flex items-center gap-4 min-w-0">
                        <span class="text-sm font-bold text-[#A9B5D0] w-6 text-center">
                          #{{ index + 1 }}
                        </span>

                        <div class="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-[#6845FF] to-[#914EFF] flex items-center justify-center">
                          <span class="text-white font-bold">
                            {{ getInitial(player.username) }}
                          </span>
                        </div>

                        <div class="min-w-0">
                          <p class="text-[#F5F7FF] font-semibold truncate">
                            {{ player.username }}
                          </p>
                          <p class="text-xs text-[#A9B5D0]">
                            Player
                          </p>
                        </div>
                      </div>

                      <div class="flex items-center gap-2 shrink-0">
                        <span class="text-[#FBBF24]">🏆</span>
                        <span class="text-[#F5F7FF] font-bold">
                          {{ player.total_wins }}
                        </span>
                        <span class="text-xs text-[#A9B5D0]">
                          Wins
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Empty State -->
                  <div v-if="!leaderboard.length"
                    class="text-center py-12">
                    <p class="text-[#A9B5D0]">
                      No players found yet.
                    </p>
                  </div>
                </div>

              </template>

            </div>
          </div>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>


<script setup lang="ts">
definePageMeta({
  layout: false,
})

interface Player {
  username: string
  total_wins: number
}

const { $axios } = useNuxtApp()

const leaderboard = ref<Player[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

const getInitial = (username: string) => {
  return username.charAt(0).toUpperCase()
}

const fetchLeaderboard = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const response = await $axios.get<Player[]>('/leader-board')

    leaderboard.value = response.data.sort(
      (a, b) => b.total_wins - a.total_wins
    )
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message || 'Failed to load leaderboard'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchLeaderboard()
})
</script>
