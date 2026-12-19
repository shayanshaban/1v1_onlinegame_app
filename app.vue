<template>
  <div class="min-h-screen bg-[#080D1C]">
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'en' },
  title: 'PlayVerse — Online 1v1 Games for Real Players',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    {
      name: 'description',
      content: 'Challenge players around the world, improve your skills, and climb the leaderboard. Play your favorite games, anytime, anywhere.',
    },
  ],
})
</script>