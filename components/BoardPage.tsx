'use client'

import { motion } from 'framer-motion'
import { Prompt } from '@/lib/types'

interface BoardPageProps {
  prompt: Prompt
  response: string
  onHome: () => void
  onCommunityBoard: () => void
}

export default function BoardPage({ prompt, response, onHome, onCommunityBoard }: BoardPageProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(145deg, #C4A574 0%, #B8956A 50%, #A88860 100%)',
      }}
    >
      {/* Cork board texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 md:px-20 py-10 md:py-16 gap-6"
      >
        {/* Success Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1
            className="mb-2"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: 400,
              color: '#FFFFFF',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
            }}
          >
            Your thoughts have been shared!
          </h1>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(14px, 2vw, 18px)',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            Pinned to the board
          </p>
        </motion.div>

        {/* Pinned Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-full"
          style={{ maxWidth: 560 }}
        >
          {/* Push Pin - positioned closer to paper */}
          <div
            className="absolute left-1/2 -translate-x-1/2 z-10"
            style={{ top: 4 }}
          >
            {/* Pin Head */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#E07A5F',
                boxShadow: '0 3px 6px rgba(0, 0, 0, 0.25)',
                position: 'relative',
              }}
            >
              {/* Pin Highlight */}
              <div
                style={{
                  position: 'absolute',
                  width: 12,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  opacity: 0.4,
                  top: 6,
                  left: 8,
                }}
              />
            </div>
          </div>

          {/* Paper */}
          <div
            className="relative"
            style={{
              marginTop: 22,
              backgroundColor: '#FFFEF9',
              borderRadius: 4,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
              padding: 'clamp(24px, 5vw, 48px)',
              paddingTop: 'clamp(32px, 5vw, 40px)',
              paddingBottom: 'clamp(32px, 5vw, 40px)',
            }}
          >
            {/* Card Content */}
            <div className="flex flex-col gap-5">
              {/* Prompt Text */}
              <p
                style={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: 'clamp(14px, 2vw, 18px)',
                  fontWeight: 400,
                  color: '#2D2D2D',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {prompt.text}
              </p>

              {/* Divider */}
              <div
                style={{
                  height: 1,
                  backgroundColor: '#D4D0C8',
                  width: '100%',
                }}
              />

              {/* Response Text */}
              <p
                style={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: 'clamp(13px, 1.8vw, 16px)',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: '#5A5A5A',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {response}
              </p>
            </div>

            {/* Brand Mark */}
            <p
              className="mt-6"
              style={{
                fontFamily: 'Fraunces, Georgia, serif',
                fontSize: 14,
                fontWeight: 400,
                color: '#C67A52',
                opacity: 0.6,
              }}
            >
              Tiny Journal Press
            </p>
          </div>
        </motion.div>

        {/* Action Row - New Prompt (secondary) on left, View Community Board (primary) on right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 mt-2"
        >
          {/* New Prompt Button - Secondary */}
          <button
            onClick={onHome}
            className="flex items-center justify-center gap-2 px-5 md:px-7 transition-all hover:bg-[#FFFFFF15]"
            style={{
              height: 44,
              borderRadius: 22,
              border: '1px solid rgba(255, 255, 255, 0.4)',
              backgroundColor: 'transparent',
            }}
          >
            <svg
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              New Prompt
            </span>
          </button>

          {/* View Community Board Button - Primary */}
          <button
            onClick={onCommunityBoard}
            className="flex items-center justify-center gap-2.5 transition-all hover:opacity-90"
            style={{
              height: 52,
              paddingLeft: 24,
              paddingRight: 24,
              backgroundColor: '#C67A52',
              borderRadius: 26,
              boxShadow: '0 6px 20px rgba(198, 122, 82, 0.25)',
            }}
          >
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              View Community Board
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
