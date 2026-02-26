# 🚀 Automated Component Export for Figma

## ✨ Three Easy Ways to Export Components

### Method 1: Automated Script (EASIEST! 🎯)

Make sure your dev server is running, then run:

```bash
# Terminal 1: Start dev server (if not already running)
npm run dev

# Terminal 2: Export all components automatically
npm run export:components
```

This will automatically:
- ✅ Capture all 20+ components
- ✅ Save them as PNG files
- ✅ Organize them in the `figma-exports/` folder
- ✅ Ready to drag into Figma!

**Output:** All images will be in `figma-exports/` folder organized by category.

---

### Method 2: Browser Right-Click (SIMPLE!)

1. Open: http://localhost:5173/?showcase=true
2. Right-click on any white component box
3. In Chrome: **Inspect** → Right-click the element in DevTools → **"Capture node screenshot"**
4. Image saves automatically!

---

### Method 3: Browser Extensions (BULK EXPORT)

Install a screenshot extension:
- **Awesome Screenshot** (Chrome/Firefox)
- **GoFullPage** (Chrome)
- **Nimbus Screenshot** (Chrome)

Then capture the entire showcase page or individual sections.

---

## 📁 Folder Structure After Export

```
figma-exports/
├── buttons/
│   ├── button-variants.png
│   ├── button-sizes.png
│   └── button-icons.png
├── cards/
│   ├── card-basic.png
│   └── card-stats.png
├── forms/
│   ├── form-switch.png
│   ├── form-checkbox.png
│   ├── form-radio.png
│   ├── form-input.png
│   └── form-slider.png
├── badges/
│   └── badge-variants.png
└── ... (more categories)
```

## 🎨 Import to Figma

After running the export script:

1. Open your Figma file
2. Drag and drop the entire `figma-exports/` folder into Figma
3. Or import individual PNGs as needed
4. Organize them into your asset library!

## 💡 Pro Tips

- **High Quality**: Script captures at 2x scale for retina displays
- **White Background**: Clean backgrounds for easy integration
- **Organized**: Components grouped by category automatically
- **Fast**: Takes ~30 seconds to export everything

## 🐛 Troubleshooting

**Script not working?**
- Make sure dev server is running: `npm run dev`
- Check that `http://localhost:5173` is accessible
- Try closing other apps using port 5173

**Need different image format?**
- Edit `scripts/export-components.js`
- Change `type: 'png'` to `type: 'jpeg'`

Enjoy! 🚀
