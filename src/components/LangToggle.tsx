import { useLanguage } from '../hooks/useLanguage'
import type { Language } from '../hooks/useLanguage'

const LANGS: { code: Language; label: string; name: string }[] = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
]

// Two-button FR / EN switch.
const LangToggle = ({ className = '' }: { className?: string }) => {
  const { language, setLanguage } = useLanguage()
  return (
    <div role="group" aria-label="Langue / Language" className={`inline-flex border border-zinc-800 ${className}`}>
      {LANGS.map(lang => {
        const on = language === lang.code
        return (
          <button
            key={lang.code}
            type="button"
            aria-pressed={on}
            title={lang.name}
            onClick={() => setLanguage(lang.code)}
            className={`px-3 py-1.5 text-[11px] font-medium transition-colors ${
              on ? 'bg-white text-[#09090B]' : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}

export default LangToggle
