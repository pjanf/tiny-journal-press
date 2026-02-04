'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import TypewriterIllustration from './TypewriterIllustration'
import { Prompt } from '@/lib/types'

type TypingState = 'idle' | 'keyPress' | 'strike' | 'carriageShift'

interface TypewriterPageProps {
  prompt: Prompt
  onGenerateAnother: () => void
  onShareThoughts: () => void
}

// More realistic typewriter sound using noise and multiple oscillators
function createTypewriterSound(audioContext: AudioContext, type: 'keyPress' | 'strike' | 'bell' | 'carriageReturn') {
  const now = audioContext.currentTime

  if (type === 'keyPress') {
    // Mechanical key click - short percussive noise burst
    const bufferSize = audioContext.sampleRate * 0.015
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1))
    }

    const noise = audioContext.createBufferSource()
    noise.buffer = buffer

    const filter = audioContext.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 2000
    filter.Q.value = 2

    const gain = audioContext.createGain()
    gain.gain.setValueAtTime(0.12, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.015)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(audioContext.destination)
    noise.start(now)
    noise.stop(now + 0.015)
  } else if (type === 'strike') {
    // Typebar hitting paper - thud with metallic ring
    const bufferSize = audioContext.sampleRate * 0.05
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const t = i / audioContext.sampleRate
      data[i] = (
        Math.sin(2 * Math.PI * 150 * t) * 0.4 +
        Math.sin(2 * Math.PI * 800 * t) * 0.15 +
        (Math.random() * 2 - 1) * 0.2
      ) * Math.exp(-t * 50)
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer

    const gain = audioContext.createGain()
    gain.gain.setValueAtTime(0.1, now)

    source.connect(gain)
    gain.connect(audioContext.destination)
    source.start(now)
  } else if (type === 'bell') {
    // Classic typewriter bell DING - metallic resonant bell sound
    // Main bell tone
    const osc1 = audioContext.createOscillator()
    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(1400, now) // Primary bell frequency

    // Harmonic overtone for metallic quality
    const osc2 = audioContext.createOscillator()
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(2800, now) // Second harmonic

    // Third harmonic for shimmer
    const osc3 = audioContext.createOscillator()
    osc3.type = 'sine'
    osc3.frequency.setValueAtTime(4200, now) // Third harmonic

    const gain1 = audioContext.createGain()
    gain1.gain.setValueAtTime(0.25, now)
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.8)

    const gain2 = audioContext.createGain()
    gain2.gain.setValueAtTime(0.12, now)
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

    const gain3 = audioContext.createGain()
    gain3.gain.setValueAtTime(0.06, now)
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.3)

    osc1.connect(gain1)
    osc2.connect(gain2)
    osc3.connect(gain3)
    gain1.connect(audioContext.destination)
    gain2.connect(audioContext.destination)
    gain3.connect(audioContext.destination)

    osc1.start(now)
    osc2.start(now)
    osc3.start(now)
    osc1.stop(now + 0.8)
    osc2.stop(now + 0.5)
    osc3.stop(now + 0.3)
  } else if (type === 'carriageReturn') {
    // Carriage return - mechanical slide and click
    const bufferSize = audioContext.sampleRate * 0.12
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const t = i / audioContext.sampleRate
      data[i] = (Math.random() * 2 - 1) * 0.15 * Math.sin(Math.PI * t / 0.12)
    }

    const source = audioContext.createBufferSource()
    source.buffer = buffer

    const filter = audioContext.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1500

    const gain = audioContext.createGain()
    gain.gain.setValueAtTime(0.08, now)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(audioContext.destination)
    source.start(now)
  }
}

export default function TypewriterPage({
  prompt,
  onGenerateAnother,
  onShareThoughts,
}: TypewriterPageProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [typingState, setTypingState] = useState<TypingState>('idle')
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [isTypingComplete, setIsTypingComplete] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const isTypingRef = useRef(false)
  const paperRef = useRef<HTMLDivElement>(null)

  // Save image functionality
  const handleSaveImage = async () => {
    if (!paperRef.current || isSaving) return

    setIsSaving(true)
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(paperRef.current, {
        backgroundColor: '#FFFEF9',
        scale: isMobile ? 4 : 2, // Higher resolution on mobile for better quality
      })

      const link = document.createElement('a')
      link.download = `tiny-journal-prompt-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (error) {
      console.error('Error saving image:', error)
      alert('Failed to save image. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  // Cursor blink effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v)
    }, 530)
    return () => clearInterval(interval)
  }, [])

  // Typing animation
  useEffect(() => {
    if (!prompt?.text || isTypingRef.current) return

    isTypingRef.current = true
    const text = prompt.text
    let charIndex = 0
    let timeoutId: NodeJS.Timeout

    setDisplayedText('')
    setIsTypingComplete(false)

    const initAudio = () => {
      if (!audioContextRef.current) {
        try {
          audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
        } catch (e) {
          console.log('Audio not supported')
        }
      }
    }

    const playSound = (type: 'keyPress' | 'strike' | 'bell' | 'carriageReturn') => {
      try {
        if (audioContextRef.current && audioContextRef.current.state === 'running') {
          createTypewriterSound(audioContextRef.current, type)
        }
      } catch (e) {
        // Ignore audio errors
      }
    }

    const typeNextChar = () => {
      if (charIndex >= text.length) {
        setIsTypingComplete(true)
        setTypingState('idle')
        playSound('bell') // Final DING when complete
        isTypingRef.current = false
        return
      }

      const char = text[charIndex]
      const key = char.toUpperCase()

      // Initialize audio on first character (needs user gesture context)
      if (charIndex === 0) {
        initAudio()
        if (audioContextRef.current?.state === 'suspended') {
          audioContextRef.current.resume()
        }
      }

      // Key press phase
      setTypingState('keyPress')
      setActiveKey(key)
      playSound('keyPress')

      timeoutId = setTimeout(() => {
        // Strike phase
        setTypingState('strike')
        playSound('strike')

        timeoutId = setTimeout(() => {
          // Add character
          setDisplayedText((prev) => prev + char)
          setTypingState('carriageShift')
          setActiveKey(null)

          timeoutId = setTimeout(() => {
            setTypingState('idle')
            charIndex++

            // Play bell DING at line break, then carriage return
            if (char === '\n') {
              playSound('bell')
              setTimeout(() => playSound('carriageReturn'), 128)
            }

            // Typing speed (15% faster)
            const delay = char === ' ' ? 17 : char === '\n' ? 102 : 25 + Math.random() * 17
            timeoutId = setTimeout(typeNextChar, delay)
          }, 13)
        }, 21)
      }, 30)
    }

    // Start typing after a brief pause
    timeoutId = setTimeout(typeNextChar, 425)

    return () => {
      clearTimeout(timeoutId)
      isTypingRef.current = false
      // Suspend audio context when component unmounts or prompt changes
      if (audioContextRef.current && audioContextRef.current.state === 'running') {
        audioContextRef.current.suspend()
      }
    }
  }, [prompt?.text])

  // Cleanup audio context on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
        audioContextRef.current = null
      }
    }
  }, [])

  // Paper dimensions to match typewriter slit
  // Large typewriter slit: 480px, Small typewriter slit: 480 * 0.48 = 230px
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Dimensions from Pencil design specs
  const paperWidth = isMobile ? 280 : 440
  const paperHeight = isMobile ? 200 : 280
  const paperPaddingV = isMobile ? 24 : 32
  const paperPaddingH = isMobile ? 28 : 40
  const textFontSize = isMobile ? 14 : 16
  const watermarkFontSize = isMobile ? 11 : 12

  return (
    <div
      className="min-h-[calc(100vh-73px)] flex flex-col"
      style={{ backgroundColor: '#EDE8E0' }}
    >
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-6 gap-8 md:gap-10">
        {/* Typewriter Section */}
        <div
          className="relative flex flex-col items-center"
          style={{ maxWidth: 600 }}
        >
          {/* Paper - matches typewriter slit width */}
          <div
            ref={paperRef}
            className="relative z-10"
            style={{
              width: paperWidth,
              height: paperHeight,
              backgroundColor: '#FFFEF9',
              borderRadius: 8,
              boxShadow: isMobile
                ? '0 6px 24px rgba(0, 0, 0, 0.07)'
                : '0 8px 32px rgba(0, 0, 0, 0.08)',
              padding: `${paperPaddingV}px ${paperPaddingH}px`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            {/* Prompt Text */}
            <p
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: textFontSize,
                fontWeight: 400,
                color: '#2D2D2D',
                lineHeight: 1.5,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {displayedText}
              {!isTypingComplete && (
                <span
                  style={{
                    backgroundColor: '#C67A52',
                    width: 2,
                    height: '1.2em',
                    display: 'inline-block',
                    marginLeft: 1,
                    opacity: cursorVisible ? 1 : 0,
                    transition: 'opacity 0.1s',
                    verticalAlign: 'text-bottom',
                  }}
                />
              )}
            </p>

            {/* Brand Watermark */}
            <p
              style={{
                fontFamily: 'Fraunces, Georgia, serif',
                fontSize: watermarkFontSize,
                fontWeight: 400,
                color: '#C67A52',
                opacity: 0.6,
                marginTop: 'auto',
              }}
            >
              Tiny Journal Press
            </p>
          </div>

          {/* Typewriter */}
          <div className="relative" style={{ marginTop: -8 }}>
            {/* Mobile */}
            <div className="md:hidden">
              <TypewriterIllustration
                size="small"
                typingState={typingState}
                activeKey={activeKey}
              />
            </div>
            {/* Desktop */}
            <div className="hidden md:block">
              <TypewriterIllustration
                size="large"
                typingState={typingState}
                activeKey={activeKey}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isTypingComplete ? 1 : 0.3, y: 0 }}
          className="flex flex-col md:flex-row items-center gap-3 md:gap-3 w-full max-w-md md:max-w-none md:justify-center"
        >
          {/* Primary Button - first on mobile, last on desktop */}
          <button
            onClick={onShareThoughts}
            disabled={!isTypingComplete}
            className="w-full md:w-auto md:order-last flex items-center justify-center gap-2.5 md:gap-2 px-8 md:px-6 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              height: isMobile ? 52 : 44,
              backgroundColor: '#C67A52',
              borderRadius: isMobile ? 26 : 22,
              boxShadow: '0 6px 20px rgba(198, 122, 82, 0.25)',
            }}
          >
            <svg
              width={isMobile ? 18 : 16}
              height={isMobile ? 18 : 16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: isMobile ? 15 : 14,
                fontWeight: 600,
              }}
            >
              Share Your Thoughts
            </span>
          </button>

          {/* Secondary Buttons - stacked on mobile, inline on desktop */}
          <div className="flex gap-3 md:gap-3 md:order-first">
            <button
              onClick={() => {
                setDisplayedText('')
                setIsTypingComplete(false)
                isTypingRef.current = false
                onGenerateAnother()
              }}
              disabled={!isTypingComplete}
              className="flex items-center justify-center gap-2 px-5 md:px-5 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#F5F0E8]"
              style={{
                height: isMobile ? 44 : 44,
                borderRadius: isMobile ? 22 : 22,
                border: '1px solid #E8E4DF',
                backgroundColor: 'transparent',
              }}
            >
              <svg
                width={isMobile ? 14 : 14}
                height={isMobile ? 14 : 14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8A8A8A"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
              <span
                style={{
                  color: '#5A5A5A',
                  fontSize: isMobile ? 13 : 13,
                  fontWeight: 500,
                }}
              >
                Another Prompt
              </span>
            </button>

            <button
              onClick={handleSaveImage}
              disabled={!isTypingComplete || isSaving}
              className="flex items-center justify-center gap-2 px-5 md:px-5 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#F5F0E8]"
              style={{
                height: isMobile ? 44 : 44,
                borderRadius: isMobile ? 22 : 22,
                border: '1px solid #E8E4DF',
                backgroundColor: 'transparent',
              }}
            >
              {isSaving ? (
                <span
                  className="w-3.5 h-3.5 rounded-full animate-spin"
                  style={{ border: '2px solid #E8E4DF', borderTopColor: '#8A8A8A' }}
                />
              ) : (
                <svg
                  width={isMobile ? 14 : 14}
                  height={isMobile ? 14 : 14}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A8A8A"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              )}
              <span
                style={{
                  color: '#5A5A5A',
                  fontSize: isMobile ? 13 : 13,
                  fontWeight: 500,
                }}
              >
                {isSaving ? 'Saving...' : 'Save Image'}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
