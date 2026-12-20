<template>
  <div class="min-h-screen flex items-center justify-center px-2 py-2 sm:px-6 sm:py-6 lg:p-8 bg-[#0D1529]">
    <div class="w-full max-w-2xl">
      <div class="rounded-none p-0 bg-transparent border-0 shadow-none sm:rounded-2xl sm:p-6 sm:bg-[#111D36] sm:border sm:border-[#914EFF]/20 sm:shadow-lg lg:p-8">

        <!-- Header -->
        <div class="text-center mb-5 sm:mb-8">
          <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-r from-[#6845FF] to-[#914EFF] flex items-center justify-center text-white text-3xl sm:text-4xl font-bold shadow-lg shadow-[#6845FF]/20">
            ✊
          </div>
          <h1 class="text-2xl sm:text-3xl font-bold text-[#F5F7FF] mb-1 sm:mb-2">
            Rock Paper Scissors
          </h1>
          <p class="text-sm sm:text-base text-[#A9B5D0]">
            Multiplayer Online Game — 5 Rounds
          </p>
        </div>

        <!-- Idle -->
        <div v-if="gameStatus === 'idle'" class="text-center">
          <div class="flex justify-center items-center gap-3 sm:gap-5 mb-6 sm:mb-8">
            <div
              v-for="item in choices"
              :key="item.value"
              class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#0D1529] border border-[#914EFF]/20 flex flex-col items-center justify-center gap-1"
            >
              <span class="text-3xl sm:text-4xl">{{ item.emoji }}</span>
              <span class="text-xs font-bold text-[#A9B5D0]">{{ item.label }}</span>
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
              <span class="text-sm text-[#A9B5D0]">Game Session</span>
              <span class="text-sm font-bold text-[#914EFF]">#{{ sessionId }}</span>
            </div>
            <div class="flex justify-between items-center mb-3 sm:mb-4">
              <span class="text-sm text-[#A9B5D0]">Your Position</span>
              <span class="text-sm font-bold text-[#F5F7FF]">{{ myPlayerLabel }}</span>
            </div>
            <div class="flex justify-between items-center mb-3 sm:mb-4">
              <span class="text-sm text-[#A9B5D0]">Players</span>
              <span class="text-sm font-bold text-[#F5F7FF]">{{ playersCount }} / {{ requiredPlayers }}</span>
            </div>
            <div class="flex gap-2">
              <div
                v-for="number in requiredPlayers"
                :key="number"
                class="h-2 flex-1 rounded-full transition-all"
                :class="number <= playersCount ? 'bg-[#914EFF]' : 'bg-[#914EFF]/20'"
              ></div>
            </div>
          </div>

          <div class="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#A9B5D0]">
            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            {{ isConnected ? 'Connected to game server' : 'Connecting to game server...' }}
          </div>
        </div>

        <!-- Playing / Finished -->
        <div v-else class="text-center">

          <!-- Game Header -->
          <div class="mb-5 sm:mb-6">
            <div
              class="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center text-3xl sm:text-4xl"
              :class="isGameOver
                ? 'bg-[#914EFF]/10 border border-[#914EFF]/20'
                : 'bg-green-500/10 border border-green-500/20'"
            >
              {{ isGameOver ? '🏁' : '⚔️' }}
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-[#F5F7FF] mb-2">
              {{ isGameOver ? 'Game Over' : 'Match Started!' }}
            </h2>
            <p class="text-sm" :class="isGameOver ? 'text-[#A9B5D0]' : 'text-green-400'">
              {{ isGameOver ? gameResultMessage : 'Choose your move and beat your opponent!' }}
            </p>
            <div class="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-[#914EFF]/10 border border-[#914EFF]/30">
              <span class="w-2 h-2 rounded-full bg-[#914EFF]"></span>
              <span class="text-xs font-bold text-[#914EFF]">
                You are {{ myPlayerLabel }}
              </span>
            </div>
          </div>

          <!-- Session Info -->
          <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-3 sm:p-4 mb-5">
            <div class="flex justify-between items-center mb-3">
              <span class="text-xs text-[#A9B5D0]">Session ID</span>
              <span class="text-sm font-bold text-[#914EFF]">#{{ sessionId }}</span>
            </div>
            <div class="flex justify-between items-center mb-3">
              <span class="text-xs text-[#A9B5D0]">Your Position</span>
              <span class="text-sm font-bold text-[#F5F7FF]">{{ myPlayerLabel }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-xs text-[#A9B5D0]">Round Progress</span>
              <span class="text-sm font-bold text-[#F5F7FF]">
                {{ displayRound }} / 5
              </span>
            </div>
          </div>

          <!-- Scoreboard -->
          <div class="grid grid-cols-2 gap-3 mb-5">
            <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4">
              <p class="text-xs text-[#A9B5D0] mb-2">Player 1 Score</p>
              <p class="text-3xl font-bold text-[#914EFF]">{{ player1Score }}</p>
            </div>
            <div class="bg-[#0D1529] border border-[#4DD9FF]/20 rounded-xl p-4">
              <p class="text-xs text-[#A9B5D0] mb-2">Player 2 Score</p>
              <p class="text-3xl font-bold text-[#4DD9FF]">{{ player2Score }}</p>
            </div>
          </div>

          <!-- Choices (during play) -->
          <div v-if="gameStatus === 'playing' && !isGameOver" class="mb-5">
            <h3 class="text-base sm:text-lg font-bold text-[#F5F7FF] mb-2">
              Make Your Move — Round {{ displayRound }}
            </h3>
            <p class="text-xs sm:text-sm text-[#A9B5D0] mb-5">
              Select Rock, Paper or Scissors.
            </p>

            <div class="grid grid-cols-3 gap-3">
              <button
                v-for="item in choices"
                :key="item.value"
                type="button"
                :disabled="!canMakeMove"
                @click="makeMove(item.value)"
                class="aspect-square rounded-2xl bg-[#0D1529] border border-[#914EFF]/20 flex flex-col items-center justify-center gap-2 transition-all"
                :class="{
                  'border-[#914EFF] bg-[#914EFF]/10 scale-105': myChoice === item.value,
                  'hover:border-[#914EFF] hover:bg-[#914EFF]/10 active:scale-95 cursor-pointer': canMakeMove,
                  'opacity-50 cursor-not-allowed': !canMakeMove
                }"
              >
                <span class="text-4xl sm:text-5xl">{{ item.emoji }}</span>
                <span class="text-xs sm:text-sm font-bold text-[#F5F7FF]">{{ item.label }}</span>
              </button>
            </div>

            <div v-if="hasMadeChoice" class="mt-5 bg-[#0D1529] rounded-xl p-4">
              <p class="text-sm font-bold text-[#914EFF] mb-2">
                Your choice has been submitted!
              </p>
              <p class="text-xs text-[#A9B5D0] mb-2">
                You chose: {{ myChoiceObj?.emoji }} {{ myChoiceObj?.label }}
              </p>
              <p class="text-xs text-[#A9B5D0]">
                {{ opponentHasChosen
                  ? 'Both players have made their choices.'
                  : 'Waiting for your opponent to make a move...' }}
              </p>
              <div class="flex items-center justify-center gap-2 mt-3">
                <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span class="text-xs text-green-400">
                  {{ opponentHasChosen ? 'Processing round...' : 'Waiting for opponent...' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Round History -->
          <div
            v-if="roundHistory.length > 0"
            class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4 mb-5"
          >
            <h3 class="text-sm font-bold text-[#F5F7FF] mb-4">
              Round History
            </h3>

            <div class="space-y-3">
              <div
                v-for="entry in roundHistory"
                :key="entry.round"
                class="rounded-xl p-3 border"
                :class="entry.winner === null
                  ? 'border-yellow-400/20 bg-yellow-400/5'
                  : 'border-[#914EFF]/20 bg-[#0D1529]/50'"
              >
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs font-bold text-[#F5F7FF]">
                    Round {{ entry.round }}
                  </p>
                  <p
                    class="text-xs font-bold"
                    :class="entry.winner === null
                      ? 'text-yellow-400'
                      : 'text-green-400'"
                  >
                    {{ entry.winner === null
                      ? 'Draw'
                      : `${entry.winner === 'player_1' ? 'Player 1' : 'Player 2'} won` }}
                  </p>
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div
                    class="text-center p-2 rounded-lg border"
                    :class="entry.winner === 'player_1'
                      ? 'bg-green-500/10 border-green-500/40'
                      : 'bg-[#0D1529] border-[#914EFF]/20'"
                  >
                    <p class="text-xs text-[#A9B5D0] mb-1">Player 1</p>
                    <span class="text-3xl block mb-1">
                      {{ getChoice(entry.player_1_choice)?.emoji || '—' }}
                    </span>
                    <p class="text-xs font-bold text-[#914EFF]">
                      {{ getChoice(entry.player_1_choice)?.label || '—' }}
                    </p>
                  </div>

                  <div
                    class="text-center p-2 rounded-lg border"
                    :class="entry.winner === 'player_2'
                      ? 'bg-green-500/10 border-green-500/40'
                      : 'bg-[#0D1529] border-[#914EFF]/20'"
                  >
                    <p class="text-xs text-[#A9B5D0] mb-1">Player 2</p>
                    <span class="text-3xl block mb-1">
                      {{ getChoice(entry.player_2_choice)?.emoji || '—' }}
                    </span>
                    <p class="text-xs font-bold text-[#4DD9FF]">
                      {{ getChoice(entry.player_2_choice)?.label || '—' }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Match Result -->
          <div
            v-if="isGameOver"
            class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4 mb-5"
          >
            <h3 class="text-sm font-bold text-[#F5F7FF] mb-3">
              Match Result
            </h3>

            <p
              class="text-lg font-bold mb-3"
              :class="matchWinner === 'draw'
                ? 'text-yellow-400'
                : 'text-green-400'"
            >
              {{ matchWinner === 'draw'
                ? '🤝 Draw!'
                : matchWinner === myPlayerKey
                  ? '🏆 You Won the Match!'
                  : '😞 Opponent Won the Match!' }}
            </p>

            <div class="flex justify-center items-center gap-6 mb-3">
              <div class="text-center">
                <p class="text-xs text-[#A9B5D0] mb-1">Player 1</p>
                <p class="text-2xl font-bold text-[#914EFF]">{{ player1Score }}</p>
              </div>
              <div class="text-xs text-[#A9B5D0] font-bold">VS</div>
              <div class="text-center">
                <p class="text-xs text-[#A9B5D0] mb-1">Player 2</p>
                <p class="text-2xl font-bold text-[#4DD9FF]">{{ player2Score }}</p>
              </div>
            </div>
          </div>

          <!-- Rematch -->
          <button
            v-if="isGameOver"
            type="button"
            @click="rematch"
            :disabled="isStarting"
            class="w-full max-w-sm min-h-12 mx-auto mt-2 py-3 px-4 bg-gradient-to-r from-[#6845FF] to-[#914EFF] text-white font-bold rounded-xl hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {{ isStarting ? 'Finding Opponent...' : 'Rematch — Find Opponent' }}
          </button>

          <div v-if="gameStatus === 'playing' && !isGameOver" class="flex items-center justify-center gap-2 text-xs text-green-400 mt-4">
            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            {{ isConnected ? 'Live connection active' : 'Connecting...' }}
          </div>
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
        Rock Paper Scissors Multiplayer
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

// Local user's choice — never overwritten by server state
const myChoice = ref(null)

// Captured opponent choice during the current round (via WebSocket)
const pendingOpponentChoice = ref(null)

// History of all completed rounds
const roundHistory = ref([])

const gameState = ref({
  round: 1,
  choices: {
    player_1: null,
    player_2: null,
  },
  scores: {
    player_1: 0,
    player_2: 0,
  },
  winner: null,
  status: 'waiting',
})

let gameChannel = null

// Available choices
const choices = [
  { value: 'rock', label: 'Rock', emoji: '✊' },
  { value: 'paper', label: 'Paper', emoji: '✋' },
  { value: 'scissors', label: 'Scissors', emoji: '✌️' },
]

// Player key — set from start endpoint's `player.player_number`
const myPlayerKey = ref('player_1')

// Helper to resolve choice object from its string value
const getChoice = (value) => {
  return choices.find(item => item.value === value) ?? null
}

// ===== Computed properties =====
const myPlayerLabel = computed(() => {
  return myPlayerKey.value === 'player_1' ? 'Player 1' : 'Player 2'
})

const opponentKey = computed(() => {
  return myPlayerKey.value === 'player_1' ? 'player_2' : 'player_1'
})

const opponentLabel = computed(() => {
  return opponentKey.value === 'player_1' ? 'Player 1' : 'Player 2'
})

const player1Score = computed(() => gameState.value.scores?.player_1 ?? 0)
const player2Score = computed(() => gameState.value.scores?.player_2 ?? 0)

// Round number to display — clamped to 1..5
const displayRound = computed(() => {
  const r = gameState.value.round ?? 1
  return Math.min(Math.max(r, 1), 5)
})

// Opponent's choice — read strictly from server state
const opponentChoice = computed(() => {
  if (!gameState.value?.choices) return null
  return gameState.value.choices[opponentKey.value] ?? null
})

const myChoiceObj = computed(() => getChoice(myChoice.value))
const opponentChoiceObj = computed(() => getChoice(opponentChoice.value))

const hasMadeChoice = computed(() => Boolean(myChoice.value))
const opponentHasChosen = computed(() => Boolean(opponentChoice.value))

const canMakeMove = computed(() => {
  return gameStatus.value === 'playing' &&
    gameState.value.status === 'playing' &&
    gameState.value.round <= 5 &&
    !isMakingMove.value &&
    !myChoice.value &&
    !isGameOver.value
})

// Game is over only when status is 'finished' — NOT per-round `winner`
const isGameOver = computed(() => {
  return gameState.value.status === 'finished' ||
    ['finished', 'ended', 'completed', 'game_over', 'win'].includes(
      String(gameStatus.value).toLowerCase()
    )
})

// Final match winner — derived from cumulative scores (not the last-round winner)
const matchWinner = computed(() => {
  if (!isGameOver.value) return null

  const p1 = player1Score.value
  const p2 = player2Score.value

  if (p1 > p2) return 'player_1'
  if (p2 > p1) return 'player_2'
  return 'draw'
})

const gameResultMessage = computed(() => {
  if (!isGameOver.value) return ''

  const p1 = player1Score.value
  const p2 = player2Score.value

  if (matchWinner.value === 'draw') {
    return `The match ended in a draw (${p1} - ${p2}).`
  }

  if (matchWinner.value === myPlayerKey.value) {
    return `Congratulations! You won the match (${p1} - ${p2})!`
  }

  return `Your opponent won the match (${p1} - ${p2}).`
})

// ===== Round capture helpers =====

// Deduce opponent's choice from my choice + round winner (RPS is deterministic)
const deduceOpponentChoice = (myChoiceValue, winner) => {
  if (!myChoiceValue) return null

  // Draw: opponent chose the same
  if (winner === null) return myChoiceValue

  const winAgainst = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper',
  }
  const loseAgainst = {
    rock: 'paper',
    paper: 'scissors',
    scissors: 'rock',
  }

  // If I won, opponent chose the one I beat
  if (winner === myPlayerKey.value) {
    return winAgainst[myChoiceValue]
  }

  // If I lost, opponent chose the one that beats me
  return loseAgainst[myChoiceValue]
}

// Capture a completed round into history
const captureCompletedRound = (roundNumber, myChoiceValue, winner, stateChoices) => {
  // Guard: don't double-capture
  if (roundHistory.value.some(r => r.round === roundNumber)) return

  // Fallback: my choice from state if local missing
  let myChoiceFinal = myChoiceValue
  if (!myChoiceFinal && stateChoices) {
    myChoiceFinal = stateChoices[myPlayerKey.value] ?? null
  }

  // Determine opponent's choice:
  // 1) pending from WebSocket (only if opponent moved first)
  // 2) state choices (available for the last round since backend doesn't reset)
  // 3) deduce from my choice + winner
  let opponentChoiceValue = pendingOpponentChoice.value
  if (!opponentChoiceValue && stateChoices) {
    opponentChoiceValue = stateChoices[opponentKey.value] ?? null
  }
  if (!opponentChoiceValue && myChoiceFinal) {
    opponentChoiceValue = deduceOpponentChoice(myChoiceFinal, winner)
  }

  const player1Choice = myPlayerKey.value === 'player_1' ? myChoiceFinal : opponentChoiceValue
  const player2Choice = myPlayerKey.value === 'player_2' ? myChoiceFinal : opponentChoiceValue

  roundHistory.value.push({
    round: roundNumber,
    player_1_choice: player1Choice,
    player_2_choice: player2Choice,
    winner: winner,
    scores: { ...gameState.value.scores },
  })

  // Clear pending
  pendingOpponentChoice.value = null
}

// ===== Watchers =====

// Track opponent's choice when they move first (visible via WebSocket)
watch(
  () => gameState.value.choices?.[opponentKey.value],
  (choice) => {
    if (choice && !pendingOpponentChoice.value) {
      pendingOpponentChoice.value = choice
    }
  },
  { immediate: true }
)

// Round 1-4: round number increments when a round completes
watch(
  () => gameState.value.round,
  (newRound, oldRound) => {
    if (oldRound !== undefined && newRound > oldRound && oldRound >= 1) {
      captureCompletedRound(oldRound, myChoice.value, gameState.value.winner, null)
      myChoice.value = null
    }
  }
)

// Round 5: status transitions to 'finished' (round number stays at 5)
watch(
  () => gameState.value.status,
  (newStatus, oldStatus) => {
    if (newStatus === 'finished' && oldStatus !== 'finished') {
      const roundNumber = gameState.value.round
      captureCompletedRound(
        roundNumber,
        myChoice.value,
        gameState.value.winner,
        gameState.value.choices
      )
      myChoice.value = null
    }
  }
)

// ===== Actions =====

const startGame = async () => {
  try {
    isStarting.value = true
    errorMessage.value = ''

    const response = await $axios.post('/games/rock-paper-scissors/start')

    const data = response.data
    sessionId.value = data.session.id
    playersCount.value = data.session.details.length
    requiredPlayers.value = data.session.details.length >= 2
      ? data.session.details.length
      : 2
    myChoice.value = null

    if (data.player?.player_number) {
      myPlayerKey.value = `player_${data.player.player_number}`
    }

    if (data.session.game_state) {
      updateGameState(data.session.game_state)
    }

    if (!data.matched && gameStatus.value !== 'playing') {
      gameStatus.value = 'waiting'
    }

    subscribeToGame()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to start the game. Please try again.'
  } finally {
    isStarting.value = false
  }
}

const rematch = async () => {
  if (isStarting.value) return

  leaveGameChannel()
  sessionId.value = null
  playersCount.value = 1
  requiredPlayers.value = 2
  myChoice.value = null
  isMakingMove.value = false
  roundHistory.value = []
  pendingOpponentChoice.value = null

  gameState.value = {
    round: 1,
    choices: { player_1: null, player_2: null },
    scores: { player_1: 0, player_2: 0 },
    winner: null,
    status: 'waiting',
  }

  gameStatus.value = 'waiting'

  await startGame()
}

const makeMove = async (choice) => {
  if (!canMakeMove.value || !sessionId.value) return
  if (!choices.some(item => item.value === choice)) return

  try {
    isMakingMove.value = true
    errorMessage.value = ''

    myChoice.value = choice

    const response = await $axios.post('/games/rock-paper-scissors/make-move', {
      session_id: sessionId.value,
      choice,
    })

    const session = response.data?.session ?? response.data
    if (session?.game_state) {
      updateGameState(session.game_state)
    }
  } catch (error) {
    myChoice.value = null
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to make this move. Please try again.'
  } finally {
    isMakingMove.value = false
  }
}

const subscribeToGame = () => {
  if (!sessionId.value) return

  if (gameChannel) leaveGameChannel()

  gameChannel = $echo.channel(`game-session.${sessionId.value}`)

  gameChannel
    .listen('.game.state.updated', (event) => {
      updateGameState(event.game_state)
    })
    .subscribed(() => setConnectionStatus())
    .error(() => {
      isConnected.value = false
      errorMessage.value = 'Unable to connect to the game server.'
    })
}

const updateGameState = (state) => {
  if (!state) return

  gameState.value = {
    ...gameState.value,
    ...state,
    choices: {
      ...gameState.value.choices,
      ...state.choices,
    },
    scores: {
      ...gameState.value.scores,
      ...state.scores,
    },
  }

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

const setConnectionStatus = () => {
  isConnected.value = true
}

const leaveGameChannel = () => {
  if (sessionId.value) {
    $echo.leave(`game-session.${sessionId.value}`)
  }
  gameChannel = null
  isConnected.value = false
}

onBeforeUnmount(() => {
  leaveGameChannel()
})
</script>