import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig()

    window.Pusher = Pusher

    const token = useCookie('auth_token').value

    const echo = new Echo({
        broadcaster: 'reverb',

        key: config.public.reverbAppKey,

        wsHost: config.public.reverbHost,
        wsPort: config.public.reverbPort ?? 80,
        wssPort: config.public.reverbPort ?? 443,

        forceTLS: false,
        enabledTransports: ['ws', 'wss'],

        authEndpoint: `${config.public.apiBaseUrlFree}/broadcasting/auth`,

        auth: {
            headers: {
                Authorization: token ? `Bearer ${token}` : '',
                Accept: 'application/json',
            },
        },
    })

  console.log('Echo initialized:', echo)

  return {
    provide: {
      echo,
    },
  }
})