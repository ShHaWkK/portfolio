import { useLanguage } from '../hooks/useLanguage'

// A string (or any value) available in French and English.
export type L<T = string> = { fr: T; en: T }

// Returns a picker that resolves an { fr, en } value for the current language.
//   const l = useL()
//   l({ fr: 'Bonjour', en: 'Hello' })
export function useL() {
  const { language } = useLanguage()
  return <T,>(v: L<T>): T => (v[language] ?? v.fr)
}

// Current language code, for components that need it directly.
export function useLang() {
  return useLanguage().language
}
