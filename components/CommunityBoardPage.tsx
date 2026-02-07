'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getCommunityPosts, CommunityPost } from '@/lib/db'

interface CommunityBoardPageProps {
  onHome: () => void
  onNewPrompt: () => void
}

// Pin colors for variety
const pinColors = ['#E07A5F', '#5B8A72', '#6B8CAE', '#C9A87C', '#9B8AA6']

// Random rotation for natural look
const getRotation = (index: number) => {
  const rotations = [-2, 1.5, -1, 2, 1, -1.5, 0.5]
  return rotations[index % rotations.length]
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`
  return date.toLocaleDateString()
}

function PinnedNote({ post, index }: { post: CommunityPost; index: number }) {
  const rotation = getRotation(index)
  const pinColor = pinColors[index % pinColors.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="relative"
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Push Pin */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10"
        style={{ top: 6 }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: pinColor,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.4)',
            position: 'relative',
          }}
        >
          {/* Pin Highlight */}
          <div
            style={{
              position: 'absolute',
              width: 10,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              opacity: 0.4,
              top: 5,
              left: 6,
            }}
          />
        </div>
      </div>

      {/* Paper Card */}
      <div
        className="relative"
        style={{
          marginTop: 20,
          width: 320,
          backgroundColor: '#FFFEF9',
          borderRadius: 4,
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
          padding: '28px 24px',
        }}
      >
        {/* Category Tag */}
        {post.theme_name && (
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              color: '#C67A52',
              marginBottom: 12,
            }}
          >
            {post.theme_icon || '✨'} {post.theme_name}
          </p>
        )}

        {/* Prompt Text */}
        <p
          style={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: 13,
            fontWeight: 500,
            color: '#2D2D2D',
            lineHeight: 1.4,
            marginBottom: 12,
          }}
        >
          {post.prompt_text}
        </p>

        {/* Divider */}
        <div
          style={{
            height: 1,
            backgroundColor: '#E8E4DF',
            width: '100%',
            marginBottom: 12,
          }}
        />

        {/* Response Text */}
        <p
          style={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: 12,
            fontWeight: 400,
            fontStyle: 'italic',
            color: '#6B6B6B',
            lineHeight: 1.5,
            marginBottom: 16,
          }}
        >
          {post.response_text}
        </p>

        {/* Meta Row */}
        <div className="flex items-center justify-end">
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 11,
              color: '#6B6B6B',
            }}
          >
            {formatTimeAgo(post.created_at)}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

type SortOption = 'recent' | 'oldest' | 'popular'

export default function CommunityBoardPage({ onHome, onNewPrompt }: CommunityBoardPageProps) {
  const [posts, setPosts] = useState<CommunityPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  useEffect(() => {
    async function loadPosts() {
      setIsLoading(true)
      const data = await getCommunityPosts(50)
      setPosts(data)
      setIsLoading(false)
    }
    loadPosts()
  }, [])

  // Get unique categories from posts
  const categories = useMemo(() => {
    const cats = posts
      .filter(p => p.theme_name)
      .map(p => ({ name: p.theme_name!, icon: p.theme_icon }))
    const unique = Array.from(new Map(cats.map(c => [c.name, c])).values())
    return unique
  }, [posts])

  // Filter and sort posts
  const filteredPosts = useMemo(() => {
    let result = [...posts]

    // Filter by category
    if (selectedCategory) {
      result = result.filter(p => p.theme_name === selectedCategory)
    }

    // Sort
    if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.likes_count - a.likes_count)
    }

    return result
  }, [posts, selectedCategory, sortBy])

  const sortLabels: Record<SortOption, string> = {
    recent: 'Most Recent',
    oldest: 'Oldest First',
    popular: 'Most Popular'
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(145deg, #8B7355 0%, #7A6548 50%, #6B583D 100%)',
      }}
    >
      {/* Cork board texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navbar */}
      <header
        className="relative z-20 flex items-center justify-between px-5 md:px-16"
        style={{ height: 72 }}
      >
        {/* Logo */}
        <button
          onClick={onHome}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div
            className="flex items-center justify-center"
            style={{
              width: 36,
              height: 36,
              backgroundColor: '#2D2D2D',
              borderRadius: 10,
            }}
          >
            <svg width="20" height="18" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Paper */}
              <rect x="7" y="0" width="10" height="10" rx="1" fill="#FFFFFF" opacity="0.85" />
              <line x1="9" y1="3" x2="15" y2="3" stroke="#2D2D2D" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
              <line x1="9" y1="5.5" x2="15" y2="5.5" stroke="#2D2D2D" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
              <line x1="9" y1="8" x2="13" y2="8" stroke="#2D2D2D" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
              {/* Typewriter Body */}
              <rect x="2" y="8" width="20" height="8" rx="2" fill="#FFFFFF" />
              {/* Platen/Roller */}
              <rect x="5" y="7" width="14" height="3" rx="1.5" fill="#D4D4D4" />
              {/* Keys Row 1 */}
              <rect x="4" y="12" width="2.5" height="2" rx="0.5" fill="#2D2D2D" opacity="0.7" />
              <rect x="7.5" y="12" width="2.5" height="2" rx="0.5" fill="#2D2D2D" opacity="0.7" />
              <rect x="11" y="12" width="2.5" height="2" rx="0.5" fill="#2D2D2D" opacity="0.7" />
              <rect x="14.5" y="12" width="2.5" height="2" rx="0.5" fill="#2D2D2D" opacity="0.7" />
              <rect x="18" y="12" width="2.5" height="2" rx="0.5" fill="#2D2D2D" opacity="0.7" />
              {/* Keys Row 2 (spacebar row) */}
              <rect x="5" y="15" width="2" height="1.5" rx="0.5" fill="#2D2D2D" opacity="0.5" />
              <rect x="8" y="15" width="8" height="1.5" rx="0.5" fill="#2D2D2D" opacity="0.5" />
              <rect x="17" y="15" width="2" height="1.5" rx="0.5" fill="#2D2D2D" opacity="0.5" />
              {/* Feet */}
              <rect x="4" y="17" width="3" height="1.5" rx="0.5" fill="#FFFFFF" opacity="0.6" />
              <rect x="17" y="17" width="3" height="1.5" rx="0.5" fill="#FFFFFF" opacity="0.6" />
            </svg>
          </div>
          <span
            className="hidden sm:block"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 22,
              color: '#FFFFFF',
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.3)',
            }}
          >
            Tiny Journal Press
          </span>
        </button>

        {/* Nav Links */}
        <nav className="flex items-center gap-6">
          <button
            onClick={onHome}
            className="hover:opacity-80 transition-opacity"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          >
            Home
          </button>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            Community Board
          </span>
        </nav>
      </header>

      {/* Header Section */}
      <div
        className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between px-5 md:px-16 py-6 gap-4"
      >
        {/* Title */}
        <div>
          <h1
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(28px, 4vw, 36px)',
              fontWeight: 400,
              color: '#FFFFFF',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
            }}
          >
            Community Board
          </h1>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 15,
              color: 'rgba(255, 255, 255, 0.9)',
              marginTop: 8,
            }}
          >
            See what others are reflecting on
          </p>
        </div>

        {/* Filters & New Prompt Button */}
        <div className="flex items-center gap-3 relative z-30">
          {/* Category Filter Dropdown */}
          <div className="relative hidden md:block">
            <button
              onClick={() => {
                setShowCategoryDropdown(!showCategoryDropdown)
                setShowSortDropdown(false)
              }}
              className="flex items-center gap-2 transition-all hover:bg-[#FFFFFF40]"
              style={{
                height: 40,
                paddingLeft: 16,
                paddingRight: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                borderRadius: 20,
                border: '1px solid rgba(255, 255, 255, 0.4)',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#FFFFFF',
                }}
              >
                {selectedCategory || 'All Categories'}
              </span>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <AnimatePresence>
              {showCategoryDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 right-0 min-w-[180px] py-2 rounded-lg shadow-xl z-50"
                  style={{ backgroundColor: '#FFFEF9' }}
                >
                  <button
                    onClick={() => {
                      setSelectedCategory(null)
                      setShowCategoryDropdown(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-[#F5F0E8] transition-colors"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 13,
                      color: selectedCategory === null ? '#C67A52' : '#2D2D2D',
                      fontWeight: selectedCategory === null ? 600 : 400,
                    }}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => {
                        setSelectedCategory(cat.name)
                        setShowCategoryDropdown(false)
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-[#F5F0E8] transition-colors"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 13,
                        color: selectedCategory === cat.name ? '#C67A52' : '#2D2D2D',
                        fontWeight: selectedCategory === cat.name ? 600 : 400,
                      }}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sort Filter Dropdown */}
          <div className="relative hidden md:block">
            <button
              onClick={() => {
                setShowSortDropdown(!showSortDropdown)
                setShowCategoryDropdown(false)
              }}
              className="flex items-center gap-2 transition-all hover:bg-[#FFFFFF40]"
              style={{
                height: 40,
                paddingLeft: 16,
                paddingRight: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                borderRadius: 20,
                border: '1px solid rgba(255, 255, 255, 0.4)',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#FFFFFF',
                }}
              >
                {sortLabels[sortBy]}
              </span>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <AnimatePresence>
              {showSortDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 right-0 min-w-[160px] py-2 rounded-lg shadow-xl z-50"
                  style={{ backgroundColor: '#FFFEF9' }}
                >
                  {(['recent', 'oldest', 'popular'] as SortOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option)
                        setShowSortDropdown(false)
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-[#F5F0E8] transition-colors"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 13,
                        color: sortBy === option ? '#C67A52' : '#2D2D2D',
                        fontWeight: sortBy === option ? 600 : 400,
                      }}
                    >
                      {sortLabels[option]}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* New Prompt Button */}
          <button
            onClick={onNewPrompt}
            className="flex items-center gap-2 transition-all hover:opacity-90"
            style={{
              height: 44,
              paddingLeft: 20,
              paddingRight: 20,
              backgroundColor: '#C67A52',
              borderRadius: 22,
              boxShadow: '0 4px 12px rgba(198, 122, 82, 0.3)',
            }}
          >
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2}>
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                color: '#FFFFFF',
              }}
            >
              New Prompt
            </span>
          </button>
        </div>
      </div>

      {/* Close dropdowns when clicking outside */}
      {(showCategoryDropdown || showSortDropdown) && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => {
            setShowCategoryDropdown(false)
            setShowSortDropdown(false)
          }}
        />
      )}

      {/* Board Area */}
      <div className="relative z-10 flex-1 px-5 md:px-16 pb-10 overflow-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div
              className="w-8 h-8 rounded-full animate-spin"
              style={{ border: '3px solid rgba(255,255,255,0.3)', borderTopColor: '#FFFFFF' }}
            />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p
              style={{
                fontFamily: 'Fraunces, Georgia, serif',
                fontSize: 24,
                color: '#FFFFFF',
                marginBottom: 8,
              }}
            >
              {selectedCategory ? `No posts in ${selectedCategory}` : 'No posts yet'}
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 15,
                color: 'rgba(255, 255, 255, 0.9)',
                marginBottom: 24,
              }}
            >
              {selectedCategory ? 'Try a different category or be the first!' : 'Be the first to share your thoughts!'}
            </p>
            <button
              onClick={onNewPrompt}
              className="flex items-center gap-2 transition-all hover:opacity-90"
              style={{
                height: 52,
                paddingLeft: 24,
                paddingRight: 24,
                backgroundColor: '#C67A52',
                borderRadius: 26,
                boxShadow: '0 6px 20px rgba(198, 122, 82, 0.25)',
              }}
            >
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2}>
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#FFFFFF',
                }}
              >
                Create Your First Prompt
              </span>
            </button>
          </div>
        ) : (
          <div
            className="grid gap-6 md:gap-8"
            style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            }}
          >
            {filteredPosts.map((post, index) => (
              <PinnedNote key={post.id} post={post} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
