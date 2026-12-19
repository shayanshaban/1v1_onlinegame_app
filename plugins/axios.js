import axios from 'axios'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  console.log(config.public.apiBaseUrl)
  const instance = axios.create({
    baseURL: config.public.apiBaseUrl,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      const token = useCookie('auth_token').value

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }

      return config
    },
    (error) => Promise.reject(error)
  )

  // Response interceptorp('
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401) {
        useCookie('auth_token').value = null
        await navigateTo('/login')
      }

      return Promise.reject(error)
    }
  )

  return {
    provide: {
      axios: instance,
    },
  }
})