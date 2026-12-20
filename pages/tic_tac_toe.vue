<template>
  <div class="min-h-screen flex items-center justify-center px-2 py-2 sm:px-6 sm:py-6 lg:p-8 bg-[#0D1529]">

    <div class="w-full max-w-2xl">

      <div class="rounded-none p-0 bg-transparent border-0 shadow-none sm:rounded-2xl sm:p-6 sm:bg-[#111D36] sm:border sm:border-[#914EFF]/20 sm:shadow-lg lg:p-8">

        <!-- Header -->
        <div class="text-center mb-5 sm:mb-8">

          <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-r from-[#6845FF] to-[#914EFF] flex items-center justify-center text-white text-3xl sm:text-4xl font-bold shadow-lg shadow-[#6845FF]/20">
            XO
          </div>

          <h1 class="text-2xl sm:text-3xl font-bold text-[#F5F7FF] mb-1 sm:mb-2">
            Tic Tac Toe
          </h1>

          <p class="text-sm sm:text-base text-[#A9B5D0]">
            Multiplayer Online Game
          </p>

        </div>

        <!-- Idle -->
        <div v-if="gameStatus === 'idle'" class="text-center">

          <div class="grid grid-cols-3 gap-2 sm:gap-3 max-w-[190px] sm:max-w-[220px] mx-auto mb-6 sm:mb-8">

            <div
              v-for="(item, index) in ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O']"
              :key="index"
              class="aspect-square rounded-xl bg-[#0D1529] border border-[#914EFF]/20 flex items-center justify-center text-2xl sm:text-3xl font-bold"
              :class="item === 'X' ? 'text-[#914EFF]' : 'text-[#4DD9FF]'"
            >
              {{ item }}
            </div>

          </div>

          <h2 class="text-lg sm:text-xl font-bold text-[#F5F7FF] mb-2 sm:mb-3">
            Ready to Play?
          </h2>

          <p class="text-[#A9B5D0] text-sm mb-6 sm:mb-8">
            Find an opponent and start a new match.
          </p>

          <button
            @click="startGame"
            :disabled="isStarting"
            class="w-full min-h-12 py-3 sm:py-4 px-4 sm:px-6 bg-gradient-to-r from-[#6845FF] to-[#914EFF] text-white font-bold rounded-xl hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {{ isStarting ? 'Starting...' : 'Find Opponent' }}
          </button>

        </div>


        <!-- Waiting -->
        <div v-else-if="gameStatus === 'waiting'" class="text-center">

          <div class="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 sm:mb-8">

            <div class="absolute inset-0 rounded-full border-4 border-[#914EFF]/20"></div>

            <div class="absolute inset-0 rounded-full border-4 border-transparent border-t-[#914EFF] animate-spin"></div>

            <div class="absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">
              🎮
            </div>

          </div>

          <h2 class="text-xl sm:text-2xl font-bold text-[#F5F7FF] mb-2 sm:mb-3">
            Searching for Opponent
          </h2>

          <p class="text-sm sm:text-base text-[#A9B5D0] mb-6 sm:mb-8">
            Waiting for another player to join...
          </p>

          <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4 sm:p-5 mb-5 sm:mb-6">

            <div class="flex justify-between items-center mb-3 sm:mb-4">

              <span class="text-sm text-[#A9B5D0]">
                Game Session
              </span>

              <span class="text-sm font-bold text-[#914EFF]">
                #{{ sessionId }}
              </span>

            </div>

            <div class="flex justify-between items-center mb-3 sm:mb-4">

              <span class="text-sm text-[#A9B5D0]">
                Players
              </span>

              <span class="text-sm font-bold text-[#F5F7FF]">
                {{ playersCount }} / {{ requiredPlayers }}
              </span>

            </div>

            <div class="flex gap-2">

              <div
                v-for="number in requiredPlayers"
                :key="number"
                class="h-2 flex-1 rounded-full transition-all"
                :class="number <= playersCount
                  ? 'bg-[#914EFF]'
                  : 'bg-[#914EFF]/20'"
              ></div>

            </div>

          </div>

          <div class="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#A9B5D0]">

            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

            {{ isConnected ? 'Connected to game server' : 'Connecting to game server...' }}

          </div>

        </div>


        <!-- Ready / Playing / Finished -->
        <div v-else-if="gameStatus !== 'idle' && gameStatus !== 'waiting'" class="text-center">

          <div class="mb-5 sm:mb-6">

            <div
              class="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center text-3xl sm:text-4xl"
              :class="isGameOver
                ? 'bg-[#914EFF]/10 border border-[#914EFF]/20'
                : 'bg-green-500/10 border border-green-500/20'"
            >
              {{ isGameOver ? '🏁' : '✓' }}
            </div>

            <h2 class="text-xl sm:text-2xl font-bold text-[#F5F7FF] mb-2">
              {{ gameStatus === 'playing' ? 'Opponent Found!' : 'Game Over' }}
            </h2>

            <p class="text-sm" :class="isGameOver ? 'text-[#A9B5D0]' : 'text-green-400'">
              {{ gameStatus === 'playing'
                ? 'Both players are connected to the match.'
                : gameResultMessage }}
            </p>

          </div>

          <!-- Session + board -->
          <div class="lg:grid lg:grid-cols-[minmax(180px,0.7fr)_minmax(330px,390px)] lg:items-start lg:justify-center lg:gap-5">

            <div class="flex items-center justify-between px-1 mb-3 lg:hidden">

              <div class="flex items-center gap-1.5">
                <span class="text-xs text-[#A9B5D0]">Session ID</span>
                <span class="text-xs font-bold text-[#914EFF]">#{{ sessionId }}</span>
              </div>

              <div class="flex items-center gap-1.5">
                <span class="text-xs text-[#A9B5D0]">Players</span>
                <span class="text-xs font-bold text-green-400">{{ playersCount }} / {{ requiredPlayers }}</span>
              </div>

            </div>

            <div class="hidden lg:block bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4 sm:p-5 mb-5 lg:mb-0 lg:text-left">

              <div class="flex justify-between items-center mb-3">

                <span class="text-sm text-[#A9B5D0]">
                  Session ID
                </span>

                <span class="text-sm font-bold text-[#914EFF]">
                  #{{ sessionId }}
                </span>

              </div>

              <div class="flex justify-between items-center">

                <span class="text-sm text-[#A9B5D0]">
                  Players
                </span>

                <span class="text-sm font-bold text-green-400">
                  {{ playersCount }} / {{ requiredPlayers }}
                </span>

              </div>

            </div>

            <div class="w-[min(56vw,220px)] sm:w-80 lg:w-[390px] mx-auto mb-2 sm:mb-4 lg:mb-0">

              <h3 class="text-base sm:text-lg font-bold text-[#F5F7FF] mb-3 sm:mb-4">
                Game Board
              </h3>

              <div class="grid grid-cols-3 gap-2">

                <button
                  v-for="(cell, index) in flatBoard"
                  :key="index"
                  type="button"
                  :aria-label="`Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}${cell ? `: ${cell}` : ''}`"
                  :disabled="!canMakeMove || cell !== null"
                  @click="makeMove(index)"
                  class="aspect-square rounded-xl bg-[#0D1529] border border-[#914EFF]/20 flex items-center justify-center text-3xl sm:text-4xl font-bold transition-colors"
                  :class="{
                    'text-[#914EFF]': cell === 'X',
                    'text-[#4DD9FF]': cell === 'O',
                    'cursor-pointer hover:border-[#914EFF] active:scale-[0.97]': canMakeMove && cell === null,
                    'cursor-not-allowed opacity-70': !canMakeMove || cell !== null
                  }"
                >
                  {{ cell ?? '' }}
                </button>

              </div>

            </div>

          </div>

          <!-- Current Turn -->
          <div v-if="gameStatus === 'playing'" class="bg-[#0D1529] rounded-xl py-1.5 px-3 sm:p-3 mt-2 sm:mt-3 mb-2 sm:mb-3 flex items-center justify-between sm:justify-center sm:gap-4">

            <p class="text-xs sm:text-sm text-[#A9B5D0]">
              Current Turn
            </p>

            <span
              class="text-xl sm:text-2xl font-bold"
              :class="gameState.current_turn === 'X'
                ? 'text-[#914EFF]'
                : 'text-[#4DD9FF]'"
            >
              {{ gameState.current_turn || '-' }}
            </span>

          </div>

          <div v-if="gameStatus === 'playing'" class="flex items-center justify-center gap-2 text-xs text-green-400">

            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

            Live connection active

          </div>

          <button
            v-if="isGameOver"
            type="button"
            @click="rematch"
            :disabled="isStarting"
            class="w-full max-w-sm min-h-12 mx-auto mt-2 sm:mt-3 py-2 sm:py-3 px-4 sm:px-5 bg-gradient-to-r from-[#6845FF] to-[#914EFF] text-white font-bold rounded-xl hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {{ isStarting ? 'Finding Opponent...' : 'Rematch — Find Opponent' }}
          </button>

          <p v-if="isMakingMove" class="text-xs text-[#A9B5D0]/70 mt-4">
            Sending your move...
          </p>

        </div>


        <!-- Error -->
        <div
          v-if="errorMessage"
          class="mt-5 sm:mt-6 bg-red-500/10 border border-red-500/20 rounded-lg p-3 sm:p-4 text-red-400 text-center text-sm"
        >
          {{ errorMessage }}
        </div>

      </div>

      <p class="text-center text-[#A9B5D0]/50 text-xs mt-4 sm:mt-6">
        Tic Tac Toe Multiplayer
      </p>

    </div>

  </div>
</template>


<script setup>

const { $axios, $echo } = useNuxtApp()

const gameStatus = ref('idle')

const isStarting = ref(false)

const isMakingMove = ref(false)

const isConnected = ref(false)

const errorMessage = ref('')

const sessionId = ref(null)

const playersCount = ref(1)

const requiredPlayers = ref(2)

const gameState = ref({
  board: [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ],
  current_turn: 'X',
  winner: null,
  status: 'waiting',
})

let gameChannel = null


// Flatten board for rendering
const flatBoard = computed(() => {
  return gameState.value.board.flat()
})

const canMakeMove = computed(() => {
  return gameStatus.value === 'playing' &&
    gameState.value.status === 'playing' &&
    !isMakingMove.value
})

const isGameOver = computed(() => {
  if (gameState.value.winner) return true

  return ['finished', 'ended', 'completed', 'draw', 'game_over', 'win'].includes(
    String(gameStatus.value).toLowerCase()
  )
})

const gameResultMessage = computed(() => {
  if (gameState.value.winner === 'draw' || gameState.value.status === 'draw') {
    return 'The match ended in a draw.'
  }

  if (gameState.value.winner) {
    return `${gameState.value.winner} wins!`
  }

  return 'The match has ended.'
})


// Start Game
const startGame = async () => {

  try {

    isStarting.value = true
    errorMessage.value = ''

    const response = await $axios.post(
      '/games/tic-tac-toe/start'
    )

    const data = response.data

    sessionId.value = data.session.id

    playersCount.value = data.session.details.length

    requiredPlayers.value = data.session.details.length >= 2
      ? data.session.details.length
      : 2

    // Initialize game state from API
    if (data.session.game_state) {
      updateGameState(data.session.game_state)
    }

    // Subscribe to WebSocket
    subscribeToGame()

  } catch (error) {

    errorMessage.value =
      error.response?.data?.message ||
      'Unable to start the game. Please try again.'

  } finally {

    isStarting.value = false

  }

}


// Start a fresh matchmaking request after a finished match.
const rematch = async () => {
  if (isStarting.value) return

  leaveGameChannel()

  sessionId.value = null
  playersCount.value = 1
  requiredPlayers.value = 2
  isMakingMove.value = false
  gameState.value = {
    board: [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ],
    current_turn: 'X',
    winner: null,
    status: 'waiting',
  }
  gameStatus.value = 'waiting'

  await startGame()
}


// Send a move to the server; the server remains authoritative for turn and game rules.
const makeMove = async (index) => {

  if (!canMakeMove.value || !sessionId.value) return

  const row = Math.floor(index / 3)
  const column = index % 3

  if (gameState.value.board[row]?.[column] !== null) return

  try {

    isMakingMove.value = true
    errorMessage.value = ''

    const response = await $axios.post(
      '/games/tic-tac-toe/make-move',
      {
        session_id: sessionId.value,
        row,
        column,
      }
    )

    const session = response.data?.session ?? response.data

    if (session?.game_state) {
      updateGameState(session.game_state)
    }

  } catch (error) {

    errorMessage.value =
      error.response?.data?.message ||
      'Unable to make this move. Please try again.'

  } finally {

    isMakingMove.value = false

  }

}


// Subscribe to private game channel
const subscribeToGame = () => {

  if (!sessionId.value) return

  // Prevent duplicate subscriptions
  if (gameChannel) {
    $echo.leave(`game-session.${sessionId.value}`)
  }

  gameChannel = $echo.channel(
    `game-session.${sessionId.value}`
  )

  gameChannel
    .listen('.game.state.updated', (event) => {

      console.log('Game state updated:', event.game_state)

      updateGameState(event.game_state)

    })

    .subscribed(() => {
      setConnectionStatus()
    })

    .error((error) => {

      console.error('WebSocket subscription error:', error)

      isConnected.value = false

      errorMessage.value = 'Unable to connect to the game server.'

    })

}


// Update Game State
const updateGameState = (state) => {

  if (!state) return

  gameState.value = {
    ...gameState.value,
    ...state,
  }

  // Update player count if available
  if (Array.isArray(state.players)) {
    playersCount.value = state.players.length
  }

  switch (state.status) {

    case 'waiting':

      gameStatus.value = 'waiting'

      break

    case 'playing':

      gameStatus.value = 'playing'

      break

    default:

      gameStatus.value = state.status || 'waiting'

      break

  }

}


// WebSocket connection status
// Called when the private channel is subscribed successfully
const setConnectionStatus = () => {

  isConnected.value = true

}


// Cleanup
const leaveGameChannel = () => {

  if (sessionId.value) {

    $echo.leave(
      `game-session.${sessionId.value}`
    )

  }

  gameChannel = null

  isConnected.value = false

}


onBeforeUnmount(() => {

  leaveGameChannel()

})

</script>
