import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true)

  const toggleTheme = () => setDarkMode(!darkMode)

  const theme = {
    darkMode,
    toggleTheme,
    bg: darkMode ? '#0f0f1a' : '#f0f2f5',
    surface: darkMode ? '#1a1a2e' : '#ffffff',
    text: darkMode ? '#ffffff' : '#1a1a2e',
    textMuted: darkMode ? '#aaaaaa' : '#666666',
    border: darkMode ? 'rgba(124,106,255,0.3)' : 'rgba(124,106,255,0.4)',
    navBg: darkMode ? '#1a1a2e' : '#ffffff',
  }

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ background: theme.bg, minHeight: '100vh', transition: 'all 0.3s' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}