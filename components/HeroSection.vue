<template>
  <section class="relative overflow-hidden bg-night" >
    <!-- ambient glows -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-violet-700/20 blur-3xl" />
      <div class="absolute right-0 top-24 h-96 w-96 rounded-full bg-indigo-700/15 blur-3xl" />
    </div>

    <div class="relative mx-auto grid max-w-7xl items-center gap-16 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
      <!-- Copy -->
      <div>
        <span class="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-200">
          <span class="h-2 w-2 rounded-full bg-emerald-400" />
          Play · Compete · Earn
        </span>

        <h1 class="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          Online 1v1 Games
          <br class="hidden sm:block" />
          for
          <span class="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Real Players</span>
        </h1>

        <p class="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
          Challenge players around the world, improve your skills, and climb the leaderboard.
          Play your favorite games, anytime, anywhere.
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-4">
          <a href="#games" class="inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 font-semibold text-white shadow-glow-violet transition hover:bg-primary-dark">
            <svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4">
              <path d="M8 5.14v13.72L19 12 8 5.14Z" />
            </svg>
            Play Now
          </a>
          <a href="#games" class="rounded-xl border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5">
            Explore Games
          </a>
        </div>
      </div>

      <!-- Visual collage -->
      <div class="relative hidden lg:block" aria-hidden="true">
        <div class="absolute -inset-10 rounded-[3rem] bg-gradient-to-tr from-indigo-600/25 via-violet-600/15 to-fuchsia-600/10 blur-3xl" />

        <div class="relative mx-auto max-w-[560px] px-4 pb-10 pt-16">
          <span class="absolute left-1/2 top-0 -translate-x-1/2 text-3xl">👑</span>

          <!-- deco cubes -->
          <span class="absolute right-6 top-12 h-4 w-4 rotate-12 rounded-md bg-violet-500/40" />
          <span class="absolute -left-3 top-32 h-3 w-3 -rotate-12 rounded bg-indigo-500/50" />
          <span class="absolute bottom-2 left-8 h-4 w-4 rotate-45 rounded-md bg-fuchsia-500/40" />
          <span class="absolute -right-3 bottom-20 h-3 w-3 rounded bg-violet-400/40" />

          <!-- game boards -->
          <div class="grid grid-cols-3 items-center gap-5">
            <div class="translate-y-7 -rotate-6 rounded-2xl border border-white/10 bg-night-700/90 p-2 shadow-2xl shadow-black/50">
              <img src="https://picsum.photos/seed/pv-tictactoe/320/320" alt="" class="h-36 w-full rounded-xl object-cover" loading="lazy" />
            </div>
            <div class="z-10 rounded-2xl border border-violet-400/40 bg-night-700 p-2 shadow-2xl shadow-violet-950/60">
              <img src="https://picsum.photos/seed/pv-rps/320/320" alt="" class="h-36 w-full rounded-xl object-cover" loading="lazy" />
            </div>
            <div class="translate-y-7 rotate-6 rounded-2xl border border-white/10 bg-night-700/90 p-2 shadow-2xl shadow-black/50">
              <img src="https://picsum.photos/seed/pv-connect4/320/320" alt="" class="h-36 w-full rounded-xl object-cover" loading="lazy" />
            </div>
          </div>

          <!-- VS badge -->
          <div class="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div class="flex h-20 w-20 items-center justify-center rounded-full border-4 border-night bg-gradient-to-br from-violet-500 to-indigo-600 text-2xl font-black italic text-white shadow-xl shadow-violet-900/50 ring-4 ring-violet-500/20">
              VS
            </div>
          </div>

          <!-- player tags -->
          <div class="absolute -left-2 top-3 z-20 flex items-center gap-3 rounded-2xl border border-violet-400/30 bg-night-700/95 py-3 pl-3 pr-5 shadow-xl backdrop-blur">
            <img src="https://i.pravatar.cc/80?img=12" alt="" class="h-10 w-10 rounded-full ring-2 ring-violet-400/60" loading="lazy" />
            <div>
              <p class="text-sm font-bold text-white">Player274</p>
              <p class="text-xs font-semibold text-amber-400">🏆 1220</p>
            </div>
          </div>

          <div class="absolute -right-2 top-28 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-night-700/95 py-3 pl-3 pr-5 shadow-xl backdrop-blur">
            <img src="https://i.pravatar.cc/80?img=59" alt="" class="h-10 w-10 rounded-full ring-2 ring-sky-400/60" loading="lazy" />
            <div>
              <p class="text-sm font-bold text-white">NakoMaster</p>
              <p class="text-xs font-semibold text-amber-400">🏆 1180</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>