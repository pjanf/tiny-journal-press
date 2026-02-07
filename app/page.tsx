'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PromptPage from '@/components/PromptPage'
import TypewriterPage from '@/components/TypewriterPage'
import TypewriterIllustration from '@/components/TypewriterIllustration'
import ResponsePage from '@/components/ResponsePage'
import BoardPage from '@/components/BoardPage'
import CommunityBoardPage from '@/components/CommunityBoardPage'
import { Prompt } from '@/lib/types'
import { createBoardPost } from '@/lib/db'

type PageState = 'selection' | 'printing' | 'response' | 'board' | 'community'

export default function Home() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)
  const [currentPrompt, setCurrentPrompt] = useState<Prompt | null>(null)
  const [currentPage, setCurrentPage] = useState<PageState>('selection')
  const [isGeneratingDaily, setIsGeneratingDaily] = useState(false)
  const [userResponse, setUserResponse] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handlePromptGenerated = (prompt: Prompt) => {
    setCurrentPrompt(prompt)
    setCurrentPage('printing')
  }

  const handleHome = () => {
    setCurrentPage('selection')
    setCurrentPrompt(null)
    setSelectedTheme(null)
    setUserResponse(null)
  }

  const handleCommunityBoard = () => {
    setCurrentPage('community')
  }

  const handleShareThoughts = () => {
    setCurrentPage('response')
  }

  const handleDiscard = () => {
    setCurrentPage('printing')
  }

  const handleSubmitResponse = async (responseText: string) => {
    if (!currentPrompt) return

    setIsSubmitting(true)
    try {
      const result = await createBoardPost(currentPrompt.id, responseText)
      if (result) {
        setUserResponse(responseText)
        setCurrentPage('board')
      } else {
        alert('Failed to share your thoughts. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting response:', error)
      alert('Failed to share your thoughts. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDailyPrompt = async () => {
    setIsGeneratingDaily(true)
    try {
      // Generate from all themes (empty array or special flag)
      const response = await fetch('/api/prompts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themeIds: [], random: true }),
      })

      if (!response.ok) throw new Error('Failed to generate prompt')

      const prompt = await response.json()
      setSelectedTheme(null) // Clear any theme selection
      setCurrentPrompt(prompt)
      setCurrentPage('printing')
    } catch (error) {
      console.error('Error generating prompt:', error)
      alert('Failed to generate prompt. Please try again.')
    } finally {
      setIsGeneratingDaily(false)
    }
  }

  const handleGenerateAnother = async () => {
    try {
      const response = await fetch('/api/prompts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          themeIds: selectedTheme ? [selectedTheme] : [],
          random: !selectedTheme
        }),
      })

      if (!response.ok) throw new Error('Failed to generate prompt')

      const prompt = await response.json()
      setCurrentPrompt(prompt)
    } catch (error) {
      console.error('Error generating prompt:', error)
      alert('Failed to generate prompt. Please try again.')
    }
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#EDE8E0' }}>
      {/* Header - hidden on board and community pages */}
      {currentPage !== 'board' && currentPage !== 'community' && (
      <header
        className="sticky top-0 z-50"
        style={{
          backgroundColor: '#EDE8E0',
          borderBottom: '1px solid #E0DAD0'
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: '16px 20px', maxWidth: 1200, margin: '0 auto' }}
        >
          {/* Logo */}
          <button
            onClick={handleHome}
            className="flex items-center gap-2.5 hover:opacity-70 transition-opacity"
          >
            {/* Typewriter Icon */}
            <div
              className="flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                backgroundColor: '#2C2C2C',
                borderRadius: 10,
              }}
            >
              <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Paper */}
                <rect x="7" y="0" width="10" height="10" rx="1" fill="#FFFFFF" opacity="0.85" />
                <line x1="9" y1="3" x2="15" y2="3" stroke="#2C2C2C" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                <line x1="9" y1="5.5" x2="15" y2="5.5" stroke="#2C2C2C" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                <line x1="9" y1="8" x2="13" y2="8" stroke="#2C2C2C" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                {/* Typewriter Body */}
                <rect x="2" y="8" width="20" height="8" rx="2" fill="#FFFFFF" />
                {/* Platen/Roller */}
                <rect x="5" y="7" width="14" height="3" rx="1.5" fill="#D4D4D4" />
                {/* Keys Row 1 */}
                <rect x="4" y="12" width="2.5" height="2" rx="0.5" fill="#2C2C2C" opacity="0.7" />
                <rect x="7.5" y="12" width="2.5" height="2" rx="0.5" fill="#2C2C2C" opacity="0.7" />
                <rect x="11" y="12" width="2.5" height="2" rx="0.5" fill="#2C2C2C" opacity="0.7" />
                <rect x="14.5" y="12" width="2.5" height="2" rx="0.5" fill="#2C2C2C" opacity="0.7" />
                <rect x="18" y="12" width="2.5" height="2" rx="0.5" fill="#2C2C2C" opacity="0.7" />
                {/* Keys Row 2 (spacebar row) */}
                <rect x="5" y="15" width="2" height="1.5" rx="0.5" fill="#2C2C2C" opacity="0.5" />
                <rect x="8" y="15" width="8" height="1.5" rx="0.5" fill="#2C2C2C" opacity="0.5" />
                <rect x="17" y="15" width="2" height="1.5" rx="0.5" fill="#2C2C2C" opacity="0.5" />
                {/* Feet */}
                <rect x="4" y="17" width="3" height="1.5" rx="0.5" fill="#FFFFFF" opacity="0.6" />
                <rect x="17" y="17" width="3" height="1.5" rx="0.5" fill="#FFFFFF" opacity="0.6" />
              </svg>
            </div>
            <span
              className="font-semibold hidden sm:block"
              style={{ color: '#2C2C2C', fontSize: 18, fontFamily: 'Geist, sans-serif' }}
            >
              Tiny Journal Press
            </span>
            <span
              className="font-semibold sm:hidden"
              style={{ color: '#2C2C2C', fontSize: 15, fontFamily: 'Geist, sans-serif' }}
            >
              Tiny Journal Press
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={handleCommunityBoard}
              className="hover:opacity-70 transition-opacity"
              style={{ color: '#6B6B6B', fontSize: 14, fontWeight: 500 }}
            >
              Community Board
            </button>
            <button
              className="hover:opacity-70 transition-opacity"
              style={{ color: '#6B6B6B', fontSize: 14, fontWeight: 500 }}
            >
              About
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2C2C2C"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t"
            style={{ borderColor: '#E0DAD0', backgroundColor: '#EDE8E0' }}
          >
            <nav className="flex flex-col p-4 gap-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleCommunityBoard()
                }}
                className="hover:opacity-70 transition-opacity text-left"
                style={{ color: '#6B6B6B', fontSize: 14, fontWeight: 500 }}
              >
                Community Board
              </button>
              <button
                className="hover:opacity-70 transition-opacity text-left"
                style={{ color: '#6B6B6B', fontSize: 14, fontWeight: 500 }}
              >
                About
              </button>
            </nav>
          </div>
        )}
      </header>
      )}

      {/* Main Content */}
      <div className={currentPage === 'board' ? '' : ''}>
        {currentPage === 'selection' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 min-h-[calc(100vh-73px)]"
            style={{ padding: '24px 20px 48px', maxWidth: 1200, margin: '0 auto' }}
          >
            {/* Left - Typewriter Illustration */}
            <div className="flex-shrink-0">
              {/* Mobile: small, Desktop: large */}
              <div className="md:hidden">
                <TypewriterIllustration size="small" />
              </div>
              <div className="hidden md:block">
                <TypewriterIllustration size="large" />
              </div>
            </div>

            {/* Right - Content */}
            <div className="w-full max-w-[520px] flex flex-col gap-8">
              {/* Header */}
              <div className="flex flex-col gap-3 text-center md:text-left">
                <h1
                  className="font-semibold"
                  style={{
                    color: '#2C2C2C',
                    fontFamily: 'Geist, sans-serif',
                    fontSize: 'clamp(24px, 5vw, 40px)',
                    lineHeight: 1.2,
                  }}
                >
                  What would you like to
                  <br />
                  reflect on today?
                </h1>
                <p
                  className="hidden md:block"
                  style={{ color: '#6B6B6B', fontSize: 16, lineHeight: 1.5 }}
                >
                  Pick a theme or let us surprise you with a daily prompt.
                </p>
                <p
                  className="md:hidden"
                  style={{ color: '#6B6B6B', fontSize: 14 }}
                >
                  Pick a theme or let us surprise you.
                </p>
              </div>

              {/* Daily Prompt Button */}
              <button
                onClick={handleDailyPrompt}
                disabled={isGeneratingDaily}
                className="w-full flex items-center justify-center gap-3 transition-all duration-200 disabled:opacity-50"
                style={{
                  height: 64,
                  backgroundColor: '#C67A52',
                  borderRadius: 16,
                  boxShadow: '0 4px 16px rgba(198, 122, 82, 0.19)',
                }}
                onMouseEnter={(e) => {
                  if (!isGeneratingDaily) e.currentTarget.style.backgroundColor = '#B56A42'
                }}
                onMouseLeave={(e) => {
                  if (!isGeneratingDaily) e.currentTarget.style.backgroundColor = '#C67A52'
                }}
              >
                {isGeneratingDaily ? (
                  <>
                    <span
                      className="w-5 h-5 rounded-full animate-spin"
                      style={{ border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#FFFFFF' }}
                    />
                    <span style={{ color: '#FFFFFF', fontSize: 17, fontWeight: 600 }}>
                      Creating...
                    </span>
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: 20 }}>✨</span>
                    <span
                      className="hidden md:inline"
                      style={{ color: '#FFFFFF', fontSize: 17, fontWeight: 600 }}
                    >
                      Surprise me with a Daily Prompt
                    </span>
                    <span
                      className="md:hidden"
                      style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 600 }}
                    >
                      Surprise me!
                    </span>
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px" style={{ backgroundColor: '#E0DAD0' }} />
                <span
                  className="hidden md:inline"
                  style={{ color: '#9A9A9A', fontSize: 13, fontWeight: 500 }}
                >
                  or choose a theme
                </span>
                <span
                  className="md:hidden"
                  style={{ color: '#9A9A9A', fontSize: 12, fontWeight: 500 }}
                >
                  or choose
                </span>
                <div className="flex-1 h-px" style={{ backgroundColor: '#E0DAD0' }} />
              </div>

              {/* Theme Grid */}
              <PromptPage
                selectedTheme={selectedTheme}
                onSelectionChange={setSelectedTheme}
                onPromptGenerated={handlePromptGenerated}
              />
            </div>
          </motion.div>
        ) : currentPage === 'printing' ? (
          currentPrompt && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full"
            >
              <TypewriterPage
                prompt={currentPrompt}
                onGenerateAnother={handleGenerateAnother}
                onShareThoughts={handleShareThoughts}
              />
            </motion.div>
          )
        ) : currentPage === 'response' ? (
          currentPrompt && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-2xl mx-auto px-5 py-6"
            >
              <ResponsePage
                prompt={currentPrompt}
                onSubmit={handleSubmitResponse}
                onDiscard={handleDiscard}
                isSubmitting={isSubmitting}
              />
            </motion.div>
          )
        ) : currentPage === 'board' ? (
          currentPrompt && userResponse && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full"
            >
              <BoardPage
                prompt={currentPrompt}
                response={userResponse}
                onHome={handleHome}
                onCommunityBoard={handleCommunityBoard}
              />
            </motion.div>
          )
        ) : currentPage === 'community' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full"
          >
            <CommunityBoardPage
              onHome={handleHome}
              onNewPrompt={handleHome}
            />
          </motion.div>
        ) : null}
      </div>
    </main>
  )
}
