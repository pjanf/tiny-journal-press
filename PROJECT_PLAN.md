# Journal Prompt Generator - Project Plan

## 📝 Feedback & Improvements

### Strengths
- **Unique UX**: The washi tape interaction is creative and engaging
- **Dual purpose**: Personal journaling + social sharing creates community
- **Aesthetic appeal**: The printer animation adds delightful micro-interactions

### Suggested Improvements

1. **Theme Categories**
   - Add sub-categories (e.g., "Gratitude" → "Daily Gratitude", "Future Gratitude")
   - Allow multiple theme selection (combinatorial prompts)

2. **Prompt Generation Strategy**
   - **Hybrid approach** (recommended): Pre-written database + AI enhancement
   - Store curated prompts in database for quality control
   - Use AI to personalize based on selected themes, time of day, user history
   - This gives you: quality + variety + personalization

3. **Washi Tape Features**
   - Allow rotation and resizing
   - Washi tape can be put in pre-selected slot (top left, top middle, top right, bottom left, bottom middle, bottom right)
   - Multiple tape layers (stacking)

4. **Board Features**
   - Categories/filters and sort (by theme, date, popularity)
   - Reactions (hearts)

5. **Additional Features**
   - Export as Photos to personal device

## 🏗️ Technical Architecture

### Database vs On-the-Fly Generation

**Option 1: Database (Pre-written prompts)**
✅ Pros:
- Consistent quality
- Fast response times
- No API costs
- Works offline
- Predictable content

❌ Cons:
- Limited variety
- Requires manual curation
- Harder to scale
- Less personalized

**Option 2: AI Generation (On-the-fly)**
✅ Pros:
- Infinite variety
- Highly personalized
- No content management
- Can adapt to trends

❌ Cons:
- API costs per generation
- Variable quality
- Slower response times
- Requires moderation

**Option 3: Hybrid (RECOMMENDED)**
✅ Best of both worlds:
- Curated database for quality base prompts
- AI enhancement for personalization
- Fallback to database if AI fails
- Cost-effective (cache popular combinations)

## 📋 Step-by-Step Implementation Plan

### Phase 1: Design & Planning (Week 1)

#### 1.1 Figma Design
- [ ] Create component library (printer, paper, washi tapes, buttons)
- [ ] Design theme selection UI (grid/list view)
- [ ] Design prompt display screen with printer animation placeholder
- [ ] Design washi tape selection panel
- [ ] Design board/feed layout
- [ ] Create user flow diagrams
- [ ] Export assets (washi tape images, printer image)

#### 1.2 Technical Planning
- [ ] Choose tech stack (see recommendations below)
- [ ] Design database schema
- [ ] Plan API endpoints
- [ ] Set up project structure

### Phase 2: Setup & Core Infrastructure (Week 1-2)

#### 2.1 Project Setup
- [ ] Initialize Next.js/React project
- [ ] Set up database (PostgreSQL/Supabase recommended)
- [ ] Configure authentication (NextAuth.js or Clerk)
- [ ] Set up file storage (for images - Cloudinary/S3)
- [ ] Environment variables configuration

#### 2.2 Database Schema
```sql
-- Themes table
themes (id, name, description, icon, category)

-- Prompts table
prompts (id, text, themes[], created_at, usage_count)

-- User Prompts (saved/journaled)
user_prompts (
  id, 
  prompt_id, 
  response_text, 
  washi_tape_config (JSON),
  image_url,
  created_at
)

-- Board Posts
board_posts (
  id,
  user_prompt_id,
  likes_count,
  created_at
)
```

### Phase 3: Core Features (Week 2-3)

#### 3.1 Theme Selection
- [ ] Build theme selection component
- [ ] Multi-select functionality
- [ ] Visual feedback for selections
- [ ] Store user preferences

#### 3.2 Prompt Generation
- [ ] Create prompt fetching logic
- [ ] Implement random selection algorithm
- [ ] Add AI enhancement (optional, using Claude API)
- [ ] Cache frequently used combinations

#### 3.3 Printer Animation
- [ ] Integrate printer image
- [ ] Create CSS/GSAP animation
- [ ] Text reveal animation (printing effect)
- [ ] Loading states

### Phase 4: Interactive Features (Week 3-4)

#### 4.1 Washi Tape System
- [ ] Washi tape selection UI
- [ ] Drag & drop functionality (react-dnd or framer-motion)
- [ ] Rotation and scaling controls
- [ ] Canvas rendering (html2canvas or fabric.js)
- [ ] Multiple tape layers

#### 4.2 Image Generation
- [ ] Canvas composition (prompt + washi tapes)
- [ ] Export as image (PNG/JPG)
- [ ] Download functionality
- [ ] Save to user's library

#### 4.3 Response System
- [ ] Text input for journal responses
- [ ] Rich text editor (optional)
- [ ] Save response to database
- [ ] Link response to prompt

### Phase 5: Social Board (Week 4-5)

#### 5.1 Board Display
- [ ] Feed layout (grid/masonry)
- [ ] Infinite scroll
- [ ] Filter by theme
- [ ] Sort options (newest, popular, random)

#### 5.2 Interactions
- [ ] Like/heart functionality
- [ ] Share functionality (to Instagram)
- [ ] Privacy toggles

### Phase 6: Polish & Deploy (Week 5-6)

#### 6.1 Enhancements
- [ ] Responsive design
- [ ] Loading states
- [ ] Error handling
- [ ] Animations & transitions
- [ ] Accessibility improvements

#### 6.2 Deployment
- [ ] Set up hosting (Vercel/Netlify)
- [ ] Database hosting (Supabase/Railway)
- [ ] Image CDN setup
- [ ] Domain configuration
- [ ] Analytics integration

## 🛠️ Recommended Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router) - SSR, API routes, great DX
- **Styling**: Tailwind CSS + Framer Motion (animations)
- **Canvas**: Fabric.js or Konva.js (for washi tape manipulation)
- **Image Export**: html2canvas or @react-pdf/renderer

### Backend
- **Database**: Supabase (PostgreSQL + Auth + Storage) or Railway
- **API**: Next.js API Routes (serverless)
- **AI**: Anthropic Claude API (for prompt enhancement)
- **File Storage**: Cloudinary or Supabase Storage

### Additional Tools
- **Auth**: NextAuth.js or Clerk
- **State Management**: Zustand or React Context
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion, GSAP (for complex animations)

## 🎯 MVP Features (Launch First)

1. Theme selection (5-10 core themes)
2. Prompt generation (database-based, 50+ prompts)
3. Basic printer animation
4. Washi tape selection (5-10 designs)
5. Image export
6. Simple board (public posts only)

## 🚀 Quick Start Commands

```bash
# Initialize Next.js project
npx create-next-app@latest journal-prompts --typescript --tailwind --app

# Install dependencies
npm install framer-motion fabric html2canvas zod react-hook-form
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs

# Set up Supabase
# Create account at supabase.com
# Get API keys and add to .env.local
```

## 📊 Database Seeding Strategy

1. **Initial Prompts**: Create 100-200 curated prompts across themes
2. **AI Enhancement**: Use Claude to generate variations
3. **User Contributions**: Allow users to submit prompts (moderated)
4. **Analytics**: Track which prompts are most used, expand those themes

## 💡 Monetization Ideas (Future)

- Premium washi tape designs
- Custom prompt generation
- Advanced analytics
- Ad-free experience
- Print-ready photo exports
- Custom themes
