# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase
1. Create account at [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key
4. Create `.env.local` file:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
   ```

### 3. Initialize Database
1. In Supabase dashboard → SQL Editor
2. Copy/paste entire `DATABASE_SCHEMA.sql` file
3. Click "Run" to create tables and seed data

### 4. Add Your Assets
- **Printer Image**: Place at `public/printer.png`
- **Washi Tapes**: Add to `public/washi-tapes/` folder

### 5. Run the App
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📝 What's Built

✅ Theme selection with multi-select  
✅ Prompt generation API  
✅ Printer animation component (ready for your animation)  
✅ Washi tape selector with 6 slot positions  
✅ Image export functionality  
✅ Database schema with sample data  

## 🎨 Next Steps

1. **Add Your Printer Animation**
   - Replace placeholder in `components/PrinterAnimation.tsx`
   - Adjust timing in `components/PromptDisplay.tsx` (line 39)

2. **Add Washi Tape Images**
   - Update `SAMPLE_WASHI_TAPES` in `components/WashiTapeSelector.tsx`
   - Add actual image paths

3. **Customize Styling**
   - Edit `app/globals.css` for global styles
   - Update Tailwind config in `tailwind.config.ts`

4. **Add More Prompts**
   - Use Supabase dashboard or SQL editor
   - Or add via API later

## 📁 Key Files

- `components/PrinterAnimation.tsx` - Add your printer animation here
- `components/WashiTapeSelector.tsx` - Update washi tape list
- `lib/db.ts` - Database functions
- `app/api/prompts/generate/route.ts` - Prompt generation API

## 🐛 Common Issues

**Themes not loading?**
- Check Supabase connection in `.env.local`
- Verify database tables exist
- Check browser console for errors

**Image export not working?**
- Ensure `html2canvas` is installed
- Check that element has `id="prompt-canvas"`

**Printer animation not showing?**
- Add your printer image to `public/printer.png`
- Or update the image path in `PrinterAnimation.tsx`

## 📚 Full Documentation

See `SETUP.md` for detailed setup instructions.  
See `PROJECT_PLAN.md` for architecture and planning.
