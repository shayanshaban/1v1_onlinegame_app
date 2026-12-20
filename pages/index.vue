<template>
  <div>
    <AppNavbar />
    <main>
      <HeroSection />
      <FeaturedGames />
      <FeaturesSection />
    </main>
    <AppFooter />
  </div>
</template>
<script setup lang="ts">
const { $echo } = useNuxtApp()

onMounted(() => {
  $echo.channel('connection-test')
    .listen('.connection.test', (event: any) => {
      console.log('WebSocket message:', event)
    })
})

onUnmounted(() => {
  $echo.leave('connection-test')
})
</script>