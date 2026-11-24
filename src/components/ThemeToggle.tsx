export type Theme = 'light' | 'dark'

export interface ThemeToggleProps {
  theme: Theme
  onChange: (theme: Theme) => void
}

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  const next = theme === 'light' ? 'dark' : 'light'
  return (
    <button type="button" className="button" onClick={() => onChange(next)}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}
