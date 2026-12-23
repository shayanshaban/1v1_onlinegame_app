export type PlayVerseTheme = 'dark' | 'light'

export const useTheme = () => {
  const theme = useCookie<PlayVerseTheme>('playverse-theme', {
    default: () => 'dark',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  const isLight = computed(() => theme.value === 'light')

  const toggleTheme = () => {
    theme.value = isLight.value ? 'dark' : 'light'
  }

  return { theme, isLight, toggleTheme }
}
