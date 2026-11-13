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
        <img src="/images/landing_image.png" alt="">
      </div>
    </div>
  </section>
</template>