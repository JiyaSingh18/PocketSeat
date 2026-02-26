# 📸 Export Components to Figma

This project includes a **Component Showcase** page that displays all UI components in an organized way, making it easy to capture them as assets for Figma.

## Quick Start

### Method 1: Access via URL Parameter (Recommended)
1. Run the dev server: `npm run dev`
2. Open your browser to: `http://localhost:5173/?showcase=true`
3. You'll see all components laid out in organized sections

### Method 2: Use Dedicated Showcase HTML
1. Run: `npm run dev`
2. Open: `http://localhost:5173/showcase.html`

## How to Export Components to Figma

### Option A: Browser Screenshots (Easy)
1. Open the showcase page
2. Use browser screenshot tools:
   - **Mac**: `Cmd + Shift + 4` (then drag to select area)
   - **Windows**: `Win + Shift + S`
   - **Chrome DevTools**: Right-click → "Capture node screenshot"
3. Each component is in its own white box - perfect for individual export
4. Save screenshots and import into Figma

### Option B: Browser Extensions (Best Quality)
Install a screenshot extension like:
- **Awesome Screenshot** (Chrome/Firefox)
- **Nimbus Screenshot** (Chrome)
- **GoFullPage** (Chrome) - for full page

### Option C: Use Figma Plugin "HTML to Figma"
1. Copy the component showcase page URL
2. In Figma, use "HTML to Figma" plugin
3. Paste the URL to import directly

### Option D: Export Full Screens
The app also includes full screen designs:
- Navigate through the app normally (without showcase mode)
- Take full-page screenshots of:
  - Splash Screen
  - Bluetooth Pairing
  - Home Dashboard
  - Safety Screen
  - Locate Screen
  - Settings Screen
  - Comfort Screen
  - Notifications Screen
  - Power Screen

## Components Available in Showcase

### UI Components
- ✅ Buttons (all variants and sizes)
- ✅ Cards
- ✅ Badges
- ✅ Avatars
- ✅ Form Controls (Switch, Checkbox, Radio, Input, Slider)
- ✅ Progress Bars
- ✅ Alerts
- ✅ Tabs
- ✅ Accordion
- ✅ Breadcrumb
- ✅ Skeleton Loaders
- ✅ Tables
- ✅ Tooltips
- ✅ Calendar
- ✅ Separator

### Full Screen Components
Access these by navigating the main app:
- Home Dashboard
- Safety Screen
- Locate Screen
- Comfort Screen
- Power Screen
- Settings Screen
- Notifications Screen

## Tips for Best Results

1. **Use Consistent Zoom**: Set browser zoom to 100% for accurate sizing
2. **Capture with Padding**: Include the white background for clean imports
3. **Organize in Figma**: Create frames for each component category
4. **Name Systematically**: Use names like "Button-Primary", "Card-Stats", etc.
5. **Export Different States**: Capture hover, active, disabled states if needed

## Automated Export (Advanced)

For bulk export, you can use tools like:
- **Playwright** or **Puppeteer** to automate screenshots
- **Storybook** (if you want to add it) for component documentation

Would you like me to set up Storybook for better component documentation and export?

## Deployment

The app is ready to deploy to Vercel:
```bash
npm run build
vercel
```

Or push to GitHub and deploy via Vercel dashboard:
- Repository: https://github.com/JiyaSingh18/PocketSeat

Enjoy! 🚀
