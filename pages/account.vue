<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-2xl">

      <!-- Account Card -->
      <div class="bg-[#111D36] rounded-2xl p-8 shadow-lg border border-[#914EFF]/20">

        <!-- Header -->
        <div class="text-center mb-8">
          <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#6845FF] to-[#914EFF] flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-[#6845FF]/20">
            {{ user?.username?.charAt(0).toUpperCase() || 'U' }}
          </div>

          <h1 class="text-3xl font-bold text-[#F5F7FF] mb-2">
            My Account
          </h1>

          <p class="text-[#A9B5D0]">
            Manage your account information
          </p>
        </div>

        <!-- Loading -->
        <div v-if="isLoading" class="text-center py-10">
          <div class="animate-spin w-10 h-10 border-4 border-[#914EFF]/30 border-t-[#914EFF] rounded-full mx-auto mb-4"></div>
          <p class="text-[#A9B5D0]">Loading account...</p>
        </div>

        <!-- Error -->
        <div v-else-if="errorMessage" class="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-center">
          {{ errorMessage }}
        </div>

        <!-- User Information -->
        <div v-else-if="user">

          <div class="text-center mb-8">
            <h2 class="text-xl font-bold text-[#F5F7FF]">
              {{ user.username }}
            </h2>
            <p class="text-sm text-[#A9B5D0] mt-1">
              Member since {{ formatDate(user.created_at) }}
            </p>
          </div>

          <div class="h-px bg-[#914EFF]/20 mb-8"></div>

          <!-- Account Information -->
          <div class="mb-8">
            <h3 class="text-lg font-semibold text-[#F5F7FF] mb-5">
              Account Information
            </h3>

            <div class="space-y-4">

              <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4">
                <label class="block text-xs text-[#A9B5D0] mb-2">
                  Username
                </label>
                <p class="text-[#F5F7FF] font-medium">
                  {{ user.username }}
                </p>
              </div>

              <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4">
                <label class="block text-xs text-[#A9B5D0] mb-2">
                  Email Address
                </label>
                <p class="text-[#F5F7FF] font-medium break-all">
                  {{ user.email }}
                </p>
              </div>

              <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4">
                <label class="block text-xs text-[#A9B5D0] mb-2">
                  Account ID
                </label>
                <p class="text-[#F5F7FF] font-medium">
                  #{{ user.id }}
                </p>
              </div>

              <div class="bg-[#0D1529] border border-[#914EFF]/20 rounded-xl p-4">
                <label class="block text-xs text-[#A9B5D0] mb-2">
                  Joined Date
                </label>
                <p class="text-[#F5F7FF] font-medium">
                  {{ formatDate(user.created_at) }}
                </p>
              </div>

            </div>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-3">

            <NuxtLink
              to="/"
              class="flex-1 text-center py-3 px-4 bg-gradient-to-r from-[#6845FF] to-[#914EFF] text-white font-semibold rounded-lg hover:from-[#7B52FF] hover:to-[#9D58FF] transition-all duration-200"
            >
              Back to Home
            </NuxtLink>

            <button
              @click="handleLogout"
              class="flex-1 py-3 px-4 bg-[#0D1529] border border-red-500/30 text-red-400 font-semibold rounded-lg hover:bg-red-500/10 transition-all duration-200"
            >
              Sign Out
            </button>

          </div>

        </div>

      </div>

      <p class="text-center text-[#A9B5D0]/50 text-xs mt-6">
        Your gaming account information
      </p>

    </div>
  </div>
</template>

<script setup>


const { $axios } = useNuxtApp()

const user = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

const fetchUser = async () => {
  try {
    const response = await $axios.get('/auth/me')

    user.value = response.data.user

  } catch (error) {
    console.error('Failed to fetch user:', error)

    errorMessage.value =
      error.response?.data?.message ||
      'Failed to load account information.'

  } finally {
    isLoading.value = false
  }
}

const formatDate = (date) => {
  if (!date) return 'N/A'

  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const handleLogout = () => {
  useCookie('auth_token').value = null
  navigateTo('/login')
}

onMounted(() => {
  fetchUser()
})

</script>