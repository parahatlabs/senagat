import React, { useState, useEffect, useLayoutEffect } from 'react'
import { Sun, Moon } from 'lucide-react'

const key = 'senagat-theme'

export function useTheme() {
  const [day, setDay] = useState(
    () => document.documentElement.dataset.theme === 'day',
  )
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = day ? 'day' : 'night'
    document.querySelector('meta[name="theme-color"]').content = day
      ? '#f5f6f3'
      : '#0c1015'
  }, [day])
  useEffect(() => {
    const sync = (e) => {
      if (e.key === key || e.key === null) setDay(e.newValue !== 'night')
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function toggle() {
    setDay(!day)
    try {
      localStorage.setItem(key, day ? 'night' : 'day')
    } catch {
      // Keep the switch usable when the browser disables storage.
    }
  }
  return { day, toggle }
}
export function ThemeButton({ theme }) {
  const label = theme.day ? 'Gijeki görnüş' : 'Gündizki görnüş'
  return (
    <button
      type="button"
      className="glass theme-button"
      aria-label={label}
      title={label}
      onClick={theme.toggle}
    >
      {theme.day ? <Moon /> : <Sun />}
    </button>
  )
}
