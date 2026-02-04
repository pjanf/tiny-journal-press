'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeSelection from './ThemeSelection'
import { Prompt } from '@/lib/types'

interface PromptPageProps {
  selectedTheme: string | null
  onSelectionChange: (theme: string | null) => void
  onPromptGenerated: (prompt: Prompt) => void
}

export default function PromptPage({
  selectedTheme,
  onSelectionChange,
  onPromptGenerated
}: PromptPageProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!selectedTheme) return

    setIsGenerating(true)

    try {
      const response = await fetch('/api/prompts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themeIds: [selectedTheme] }),
      })

      if (!response.ok) throw new Error('Failed to generate prompt')

      const prompt = await response.json()
      onPromptGenerated(prompt)
    } catch (error) {
      console.error('Error generating prompt:', error)
      alert('Failed to generate prompt. Please try again.')
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-4">
      <ThemeSelection
        selectedTheme={selectedTheme}
        onSelectionChange={onSelectionChange}
      />

      <AnimatePresence>
        {selectedTheme && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pt-2"
          >
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                height: 56,
                backgroundColor: '#C67A52',
                borderRadius: 14,
                boxShadow: '0 4px 16px rgba(198, 122, 82, 0.19)',
              }}
              onMouseEnter={(e) => {
                if (!isGenerating) e.currentTarget.style.backgroundColor = '#B56A42'
              }}
              onMouseLeave={(e) => {
                if (!isGenerating) e.currentTarget.style.backgroundColor = '#C67A52'
              }}
            >
              {isGenerating ? (
                <>
                  <span
                    className="w-4 h-4 rounded-full animate-spin"
                    style={{ border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#FFFFFF' }}
                  />
                  <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 600 }}>
                    Creating...
                  </span>
                </>
              ) : (
                <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 600 }}>
                  Generate Prompt
                </span>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
