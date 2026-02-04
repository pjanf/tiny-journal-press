'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getThemes } from '@/lib/db'
import { Theme } from '@/lib/types'

interface ThemeSelectionProps {
  selectedTheme: string | null
  onSelectionChange: (theme: string | null) => void
}

export default function ThemeSelection({ selectedTheme, onSelectionChange }: ThemeSelectionProps) {
  const [themes, setThemes] = useState<Theme[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadThemes() {
      const data = await getThemes()
      setThemes(data)
      setLoading(false)
    }
    loadThemes()
  }, [])

  const selectTheme = (themeId: string) => {
    onSelectionChange(selectedTheme === themeId ? null : themeId)
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div
          className="inline-block w-6 h-6 rounded-full animate-spin"
          style={{
            border: '2px solid #E5E2DC',
            borderTopColor: '#C67A52'
          }}
        />
      </div>
    )
  }

  // Group themes into rows of 2
  const rows: Theme[][] = []
  for (let i = 0; i < themes.length; i += 2) {
    rows.push(themes.slice(i, i + 2))
  }

  return (
    <div className="flex flex-col gap-2.5 md:gap-3">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2.5 md:gap-3">
          {row.map((theme, index) => {
            const isSelected = selectedTheme === theme.id
            const globalIndex = rowIndex * 2 + index

            return (
              <motion.button
                key={theme.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: globalIndex * 0.03 }}
                onClick={() => selectTheme(theme.id)}
                className="flex-1 flex items-center transition-all duration-200 h-12 md:h-14 px-3.5 md:px-5 gap-2.5 md:gap-3"
                style={{
                  backgroundColor: isSelected ? '#FFF3E0' : '#FFFEF9',
                  border: `1px solid ${isSelected ? '#C67A52' : '#E5E2DC'}`,
                  borderRadius: 14,
                }}
              >
                {theme.icon && (
                  <span style={{ fontSize: 18 }}>
                    {theme.icon}
                  </span>
                )}
                <span
                  className="text-sm md:text-[15px]"
                  style={{
                    color: '#2C2C2C',
                    fontWeight: 500,
                    fontFamily: 'Geist, sans-serif',
                  }}
                >
                  {theme.name}
                </span>

                {/* Selection indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto flex items-center justify-center"
                    style={{
                      width: 18,
                      height: 18,
                      backgroundColor: '#C67A52',
                      borderRadius: '50%',
                    }}
                  >
                    <svg
                      className="w-2.5 h-2.5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                )}
              </motion.button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
