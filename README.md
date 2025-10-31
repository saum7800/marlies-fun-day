# One Final Marlies Fun Day - Treasure Hunt Website

A fun interactive treasure hunt website for Marlies with puzzles and clues!

## Quick Start

Simply open `index.html` in a web browser to play locally.

## Game Flow

1. **Welcome Screen**: Click to begin
2. **Puzzle 1 - Crossword**:
   - Click the red circle near the painting
   - Drag the connected lines image onto the crossword
   - Follow the external crossword link
   - Enter password: `VRMGXQ`
   - Reveals partial password: `_ _ _ V R M _ G + X Q`

3. **Puzzle 2 - Math Equations**:
   - Click the second red circle (appears after puzzle 1)
   - Solve the emoji equations
   - Enter password: `8493`
   - Reveals complete password: `849VRM3G+XQ`

4. **Final Message**: Congratulations with the complete password!

## Configuration

### Adjusting Circle Positions

In `index.html`, find these elements and adjust the percentages:

```html
<!-- Circle 1 (Painting/Crossword) -->
<div id="circle1" class="clickable-circle" style="left: 50%; top: 65%;">

<!-- Circle 2 (Possum/Math) -->
<div id="circle2" class="clickable-circle" style="left: 75%; top: 45%;">
```

Change the `left` and `top` percentages to position the circles correctly on the room image.

## Deployment Options

### Option 1: Netlify (Recommended - Easiest)

1. Go to [netlify.com](https://www.netlify.com/)
2. Sign up/login with GitHub
3. Drag and drop the entire project folder onto Netlify
4. Get instant live URL!

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 2: Vercel

1. Go to [vercel.com](https://vercel.com/)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import this repository or drag and drop
5. Deploy!

**Or use Vercel CLI:**
```bash
npm install -g vercel
vercel --prod
```

### Option 3: GitHub Pages

1. Push this repo to GitHub
2. Go to Settings → Pages
3. Select main branch as source
4. Your site will be live at `https://username.github.io/repo-name`

### Option 4: Surge.sh (Super Simple)

```bash
npm install -g surge
cd /path/to/marlies-fun-day
surge
```

## Files Structure

```
marlies-fun-day/
├── index.html          # Main HTML structure
├── styles.css          # All styling
├── script.js           # Game logic and interactions
├── assets/
│   ├── room.jpg        # Living room background
│   ├── connected_lines.png  # Draggable puzzle hint
│   └── crossword.png   # Crossword puzzle image
└── README.md
```

## Features

- Pure frontend (HTML/CSS/JavaScript) - no backend needed!
- Responsive design
- Drag and drop interaction
- Fresh start on every page reload
- Beautiful animations and transitions
- Mobile friendly

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Answers

- **Puzzle 1 (Crossword)**: `VRMGXQ`
- **Puzzle 2 (Math)**: `8493`
- **Final Password**: `849VRM3G+XQ`

---

Made with ❤️ for One Final Marlies Fun Day!
