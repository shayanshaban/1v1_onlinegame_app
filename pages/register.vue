<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Register Card -->
      <div class="bg-[#111D36] rounded-2xl p-8 shadow-lg border border-[#914EFF]/20">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-[#F5F7FF] mb-2">Create Account</h1>
          <p class="text-[#A9B5D0]">Join the arena and start playing</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleRegister" class="space-y-5">
          <!-- Full Name -->
          <div>
            <label for="username" class="block text-sm font-medium text-[#F5F7FF] mb-2">
              User Name
            </label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              required
              maxlength="30"
              class="w-full px-4 py-3 bg-[#0D1529] border border-[#914EFF]/30 rounded-lg text-[#F5F7FF] placeholder-[#A9B5D0]/50 focus:outline-none focus:border-[#6845FF] focus:ring-2 focus:ring-[#6845FF]/20 transition-all"
              placeholder="PlayerOne"
            />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-[#F5F7FF] mb-2">
              Email Address
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-3 bg-[#0D1529] border border-[#914EFF]/30 rounded-lg text-[#F5F7FF] placeholder-[#A9B5D0]/50 focus:outline-none focus:border-[#6845FF] focus:ring-2 focus:ring-[#6845FF]/20 transition-all"
              placeholder="player@example.com"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-[#F5F7FF] mb-2">
              Password
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              minlength="8"
              class="w-full px-4 py-3 bg-[#0D1529] border border-[#914EFF]/30 rounded-lg text-[#F5F7FF] placeholder-[#A9B5D0]/50 focus:outline-none focus:border-[#6845FF] focus:ring-2 focus:ring-[#6845FF]/20 transition-all"
              placeholder="Min 8 characters"
            />
          </div>

          <!-- Confirm Password -->
          <div>
            <label for="password_confirmation" class="block text-sm font-medium text-[#F5F7FF] mb-2">
              Confirm Password
            </label>
            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              type="password"
              required
              minlength="8"
              class="w-full px-4 py-3 bg-[#0D1529] border border-[#914EFF]/30 rounded-lg text-[#F5F7FF] placeholder-[#A9B5D0]/50 focus:outline-none focus:border-[#6845FF] focus:ring-2 focus:ring-[#6845FF]/20 transition-all"
              placeholder="Min 8 characters"
            />
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3 px-4 bg-gradient-to-r from-[#6845FF] to-[#914EFF] text-white font-semibold rounded-lg hover:from-[#7B52FF] hover:to-[#9D58FF] focus:outline-none focus:ring-2 focus:ring-[#6845FF]/50 focus:ring-offset-2 focus:ring-offset-[#0D1529] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <span v-if="isLoading" class="flex items-center justify-center">
              <svg class="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                  fill="none"
                />
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Creating account...
            </span>
            <span v-else>Sign Up</span>
          </button>

          <!-- Error Message -->
          <transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="transform opacity-0 translate-y-2"
            enter-to-class="transform opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="transform opacity-100 translate-y-0"
            leave-to-class="transform opacity-0 translate-y-2"
          >
            <p v-if="errorMessage" class="text-sm text-red-400 text-center">
              {{ errorMessage }}
            </p>
          </transition>

          <!-- Success Message -->
          <transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="transform opacity-0 translate-y-2"
            enter-to-class="transform opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="transform opacity-100 translate-y-0"
            leave-to-class="transform opacity-0 translate-y-2"
          >
            <p v-if="successMessage" class="text-sm text-[#21C997] text-center">
              {{ successMessage }}
            </p>
          </transition>
        </form>

        <!-- Footer -->
        <div class="mt-6 text-center">
          <p class="text-[#A9B5D0]">
            Already have an account?
            <NuxtLink
              to="/login"
              class="text-[#20BFFF] hover:text-[#27C8E8] font-medium transition-colors"
            >
              Sign In
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const form = reactive({
  username: '',
  email: '',
  password: '',
  password_confirmation: '',
})

const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const { $axios } = useNuxtApp()

const validateForm = () => {
  if (form.password !== form.password_confirmation) {
    errorMessage.value = 'Passwords do not match'
    return false
  }
  if (form.password.length < 8) {
    errorMessage.value = 'Password must be at least 8 characters'
    return false
  }
  return true
}

const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!validateForm()) {
    return
  }

  isLoading.value = true

  try {
    const response = await $axios.post('/auth/register', {
      username: form.username,
      email: form.email,
      password: form.password,
      password_confirmation: form.password_confirmation,
    })

    // Store JWT token in cookie
    const token = response.data.token
    useCookie('auth_token').value = token

    // Show success message
    successMessage.value = 'Account created successfully! Redirecting...'
    isLoading.value = false

    // Redirect to home page after 2 seconds
    setTimeout(() => {
      navigateTo('/')
    }, 2000)
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Failed to create account'
    isLoading.value = false
  }
}
</script>