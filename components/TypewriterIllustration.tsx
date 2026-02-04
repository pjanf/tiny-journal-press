'use client'

import { motion } from 'framer-motion'

interface TypewriterIllustrationProps {
  size?: 'small' | 'large'
  typingState?: 'idle' | 'keyPress' | 'strike' | 'carriageShift'
  activeKey?: string | null
}

export default function TypewriterIllustration({
  size = 'large',
  typingState = 'idle',
  activeKey = null,
}: TypewriterIllustrationProps) {
  const isSmall = size === 'small'
  const scale = isSmall ? 0.571 : 1.0  // Mobile: 320/560, Desktop: full size

  // Keyboard layout
  const row1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P']
  const row2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L']
  const row3 = ['Z', 'X', 'C', 'V', 'B', 'N', 'M']

  // Scale keyboard dimensions with the body
  const keySize = 38 * scale
  const keyGap = 8 * scale
  const keyRadius = 6 * scale
  const keyFontSize = 12 * scale
  const rowGap = 12 * scale
  const spacebarWidth = 240 * scale
  const spacebarHeight = 32 * scale

  const renderKey = (letter: string, index: number) => {
    const isActive = activeKey === letter && typingState === 'keyPress'
    return (
      <motion.div
        key={letter}
        animate={{
          y: isActive ? 2 * scale : 0,
          backgroundColor: isActive ? '#5D5D5D' : '#4D4D4D',
        }}
        transition={{ duration: 0.05 }}
        style={{
          width: keySize,
          height: keySize,
          backgroundColor: '#4D4D4D',
          borderRadius: keyRadius,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: keyFontSize,
          fontWeight: 500,
          color: '#9A9A9A',
          fontFamily: 'monospace',
        }}
      >
        {letter}
      </motion.div>
    )
  }

  return (
    <div
      style={{
        width: (560 + 28) * scale,
        height: 320 * scale,
        position: 'relative',
        paddingLeft: 14 * scale,
        paddingRight: 14 * scale,
        boxSizing: 'content-box',
      }}
    >
      {/* Knob Left - outside body to avoid clipping */}
      <div
        style={{
          width: 28 * scale,
          height: 28 * scale,
          backgroundColor: '#5D5D5D',
          borderRadius: '50%',
          position: 'absolute',
          top: 78 * scale,
          left: 0,
          zIndex: 10,
        }}
      />

      {/* Knob Right - outside body to avoid clipping */}
      <div
        style={{
          width: 28 * scale,
          height: 28 * scale,
          backgroundColor: '#5D5D5D',
          borderRadius: '50%',
          position: 'absolute',
          top: 78 * scale,
          right: 0,
          zIndex: 10,
        }}
      />

      {/* Typewriter Body */}
      <div
        style={{
          width: 560 * scale,
          height: 320 * scale,
          backgroundColor: '#2D2D2D',
          borderRadius: 16 * scale,
          position: 'relative',
          overflow: 'hidden',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        {/* Top Section */}
        <div
          style={{
            width: '100%',
            height: 60 * scale,
            backgroundColor: '#3D3D3D',
            borderRadius: `${16 * scale}px ${16 * scale}px 0 0`,
            position: 'absolute',
            top: 0,
          }}
        />

        {/* Paper Guide (dark slot) */}
        <div
          style={{
            width: 480 * scale,
            height: 20 * scale,
            backgroundColor: '#1D1D1D',
            borderRadius: 10 * scale,
            position: 'absolute',
            top: 10 * scale,
            left: 40 * scale,
          }}
        />

        {/* Orange Accent Stripe */}
        <div
          style={{
            width: '100%',
            height: 8 * scale,
            backgroundColor: '#C67A52',
            position: 'absolute',
            top: 60 * scale,
          }}
        />

        {/* Platen (roller) */}
        <div
          style={{
            width: 520 * scale,
            height: 24 * scale,
            backgroundColor: '#4D4D4D',
            borderRadius: 12 * scale,
            position: 'absolute',
            top: 80 * scale,
            left: 20 * scale,
          }}
        />

        {/* Keyboard Area */}
        <div
          style={{
            position: 'absolute',
            top: 120 * scale,
            left: 40 * scale,
            width: 480 * scale,
            height: 180 * scale,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: rowGap,
          }}
        >
          {/* Row 1 */}
          <div style={{ display: 'flex', gap: keyGap }}>
            {row1.map(renderKey)}
          </div>
          {/* Row 2 */}
          <div style={{ display: 'flex', gap: keyGap }}>
            {row2.map(renderKey)}
          </div>
          {/* Row 3 */}
          <div style={{ display: 'flex', gap: keyGap }}>
            {row3.map(renderKey)}
          </div>
          {/* Spacebar */}
          <div
            style={{
              width: spacebarWidth,
              height: spacebarHeight,
              backgroundColor: '#4D4D4D',
              borderRadius: keyRadius,
            }}
          />
        </div>
      </div>

      {/* Typebar (visible during strike animation) */}
      {typingState === 'strike' && (
        <motion.div
          initial={{ rotate: -15, y: 0 }}
          animate={{ rotate: 0, y: -10 }}
          style={{
            width: 4 * scale,
            height: 60 * scale,
            backgroundColor: '#5D5D5D',
            borderRadius: 2,
            position: 'absolute',
            top: 50 * scale,
            left: '50%',
            transformOrigin: 'bottom center',
          }}
        />
      )}
    </div>
  )
}
