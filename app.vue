<template>
  <div class="min-h-screen bg-[#080D1C] text-slate-900 transition-colors duration-200">
    <NuxtPage />
    <ThemeToggle />
  </div>
</template>

<script setup lang="ts">
const { theme } = useTheme()

useHead(() => ({
  htmlAttrs: { lang: 'en', 'data-theme': theme.value },
  title: 'PlayVerse — Online 1v1 Games for Real Players',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    {
      name: 'description',
      content: 'Challenge players around the world, improve your skills, and climb the leaderboard. Play your favorite games, anytime, anywhere.',
    },
  ],
}))
</script>