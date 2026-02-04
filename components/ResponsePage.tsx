'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Prompt } from '@/lib/types'

interface ResponsePageProps {
  prompt: Prompt
  onSubmit: (responseText: string) => void
  onDiscard: () => void
  isSubmitting?: boolean
}

export default function ResponsePage({
  prompt,
  onSubmit,
  onDiscard,
  isSubmitting = false
}: ResponsePageProps) {
  const [response, setResponse] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-focus textarea on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [])

  const handleSubmit = () => {
    if (response.trim() && !isSubmitting) {
      onSubmit(response.trim())
    }
  }

  return (
    <div
      className="flex flex-col min-h-[calc(100vh-140px)] items-center justify-center py-8 px-4"
      style={{ backgroundColor: '#EDE8E0' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Paper with prompt and response area - matching typewriter paper color */}
        <div
          className="relative rounded-lg"
          style={{
            backgroundColor: '#FFFEF9',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          }}
        >
          <div className="relative z-10 p-6">
            {/* Prompt text */}
            <p
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: 'clamp(13px, 2vw, 16px)',
                fontWeight: 400,
                lineHeight: 1.5,
                whiteSpace: 'pre-wrap',
                color: '#2D2D2D',
              }}
            >
              {prompt.text}
            </p>

            {/* Divider - matching typewriter style */}
            <div
              className="my-5"
              style={{ height: 1, backgroundColor: '#D4D0C8' }}
            />

            {/* Response textarea */}
            <textarea
              ref={textareaRef}
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Your thoughts..."
              className="w-full min-h-[150px] resize-none bg-transparent outline-none placeholder:text-[#9A9A9A]"
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: 'clamp(13px, 2vw, 16px)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.6,
                color: '#5A5A5A',
              }}
              disabled={isSubmitting}
            />
          </div>

          {/* Brand watermark - matching typewriter style */}
          <div
            className="px-6 pb-4"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 12,
              fontWeight: 400,
              color: '#C67A52',
              opacity: 0.6,
            }}
          >
            Tiny Journal Press
          </div>
        </div>

        {/* Action buttons - matching app button style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex justify-center gap-3 mt-6"
        >
          {/* Discard - Secondary button */}
          <button
            onClick={onDiscard}
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 px-5 transition-all disabled:opacity-50 hover:bg-[#F5F0E8]"
            style={{
              height: 44,
              borderRadius: 22,
              border: '1px solid #E8E4DF',
              backgroundColor: 'transparent',
            }}
          >
            <span
              style={{
                color: '#5A5A5A',
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              Discard
            </span>
          </button>

          {/* Submit - Primary button */}
          <button
            onClick={handleSubmit}
            disabled={!response.trim() || isSubmitting}
            className="flex items-center justify-center gap-2 transition-all disabled:opacity-50 hover:opacity-90"
            style={{
              height: 52,
              paddingLeft: 24,
              paddingRight: 24,
              backgroundColor: '#C67A52',
              borderRadius: 26,
              boxShadow: '0 6px 20px rgba(198, 122, 82, 0.25)',
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              {isSubmitting ? 'Sharing...' : 'Share Your Thoughts'}
            </span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
