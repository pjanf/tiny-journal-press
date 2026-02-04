# Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Supabase account (free tier works)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings → API to get your credentials
4. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
5. Add your Supabase credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

## Step 3: Set Up Database

1. In Supabase dashboard, go to SQL Editor
2. Copy and paste the contents of `DATABASE_SCHEMA.sql`
3. Run the SQL script to create tables and seed initial data

## Step 4: Add Your Assets

1. **Printer Animation**: 
   - Place your printer image in `public/printer.png`
   - Or update the path in `components/PrinterAnimation.tsx`

2. **Washi Tape Designs**:
   - Create a folder: `public/washi-tapes/`
   - Add your washi tape images (PNG with transparency recommended)
   - Update the `SAMPLE_WASHI_TAPES` array in `components/WashiTapeSelector.tsx` with your actual image paths

## Step 5: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Next Steps

1. **Customize Printer Animation**: 
   - Replace the placeholder in `components/PrinterAnimation.tsx` with your actual animation
   - Adjust timing in `components/PromptDisplay.tsx` (currently 2000ms delay)

2. **Add More Prompts**: 
   - Add more prompts to your database via Supabase dashboard
   - Or use the SQL editor to insert more rows

3. **Customize Washi Tapes**:
   - Add your washi tape images
   - Update the `SAMPLE_WASHI_TAPES` array with your designs

4. **Implement Board Feature**:
   - Set up Supabase Storage for images
   - Complete the "Post to Board" functionality
   - Build the board feed page

## Troubleshooting

### Database Connection Issues
- Verify your Supabase credentials in `.env.local`
- Check that the database tables were created successfully
- Ensure Row Level Security (RLS) policies allow reads (or disable RLS for development)

### Image Export Not Working
- Make sure `html2canvas` is installed: `npm install html2canvas`
- Check browser console for CORS errors
- Ensure the canvas element has an ID of `prompt-canvas`

### Theme Selection Not Working
- Check browser console for errors
- Verify database connection
- Ensure themes table has data (run the seed SQL)

## Project Structure

```
groceries-list/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── page.tsx           # Home page
│   └── layout.tsx          # Root layout
├── components/             # React components
│   ├── ThemeSelection.tsx
│   ├── PromptDisplay.tsx
│   ├── PrinterAnimation.tsx
│   ├── WashiTapeSelector.tsx
│   └── WashiTapeCanvas.tsx
├── lib/                    # Utility functions
│   ├── db.ts              # Database functions
│   ├── supabase.ts        # Supabase client
│   ├── types.ts           # TypeScript types
│   └── imageExport.ts     # Image export utilities
└── public/                 # Static assets
    ├── printer.png        # Your printer image
    └── washi-tapes/       # Washi tape images
```

## Environment Variables

Required:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key

Optional:
- `ANTHROPIC_API_KEY` - For AI prompt enhancement (future feature)
