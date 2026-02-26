# Component Export Checklist for Figma

## 🎨 How to Use This Guide

Run your development server and visit: `http://localhost:5173/?showcase=true`

Each component below is displayed in the showcase. Follow these steps:

### Quick Export Method
1. Open showcase page
2. Right-click on any white component box
3. Chrome: "Inspect" → Right-click the element → "Capture node screenshot"
4. Save with the suggested filename below

---

## ✅ Components to Export

### BUTTONS
- [ ] `button-default.png` - Default button
- [ ] `button-secondary.png` - Secondary variant
- [ ] `button-destructive.png` - Destructive variant
- [ ] `button-outline.png` - Outline variant
- [ ] `button-ghost.png` - Ghost variant
- [ ] `button-link.png` - Link variant
- [ ] `button-small.png` - Small size
- [ ] `button-large.png` - Large size
- [ ] `button-icon-home.png` - Icon button with home
- [ ] `button-icon-settings.png` - Icon button with settings
- [ ] `button-icon-bell.png` - Icon button with bell
- [ ] `button-icon-battery.png` - Icon button with battery

### CARDS
- [ ] `card-basic.png` - Basic card with header, content, footer
- [ ] `card-stats.png` - Stats card (Battery example)

### BADGES
- [ ] `badge-default.png` - Default badge
- [ ] `badge-secondary.png` - Secondary badge
- [ ] `badge-destructive.png` - Destructive badge
- [ ] `badge-outline.png` - Outline badge

### AVATARS
- [ ] `avatar-with-image.png` - Avatar with image
- [ ] `avatar-fallback.png` - Avatar with initials
- [ ] `avatar-large.png` - Large avatar

### FORM CONTROLS
- [ ] `switch-control.png` - Switch toggle
- [ ] `checkbox-control.png` - Checkbox
- [ ] `radio-group.png` - Radio button group
- [ ] `input-field.png` - Text input with label
- [ ] `slider-control.png` - Slider

### PROGRESS
- [ ] `progress-33.png` - Progress bar at 33%
- [ ] `progress-66.png` - Progress bar at 66%
- [ ] `progress-100.png` - Progress bar at 100%

### ALERTS
- [ ] `alert-info.png` - Information alert

### TABS
- [ ] `tabs-component.png` - Full tabs component with content

### ACCORDION
- [ ] `accordion-component.png` - Accordion with expandable items

### BREADCRUMB
- [ ] `breadcrumb-component.png` - Breadcrumb navigation

### SKELETON
- [ ] `skeleton-loader.png` - Skeleton loading state

### TABLE
- [ ] `table-component.png` - Table with IoT device data

### SEPARATOR
- [ ] `separator-component.png` - Horizontal separator

### TOOLTIP
- [ ] `tooltip-component.png` - Tooltip on hover

### CALENDAR
- [ ] `calendar-component.png` - Date picker calendar

---

## 🖼️ Full Screen Captures

Navigate through the app (without ?showcase=true) and capture:

### SCREENS
- [ ] `screen-splash.png` - Splash screen
- [ ] `screen-bluetooth-pairing.png` - Bluetooth pairing screen
- [ ] `screen-home-dashboard.png` - Home dashboard
- [ ] `screen-safety.png` - Safety screen
- [ ] `screen-locate.png` - Locate screen
- [ ] `screen-comfort.png` - Comfort screen
- [ ] `screen-power.png` - Power screen
- [ ] `screen-settings.png` - Settings screen
- [ ] `screen-notifications.png` - Notifications screen

### NAVIGATION
- [ ] `nav-bottom-bar.png` - Bottom navigation bar
- [ ] `nav-extended.png` - Extended navigation

### BACKGROUNDS
- [ ] `background-starry.png` - Starry night background

---

## 💡 Pro Tips

### For Chrome DevTools Screenshot:
1. Right-click component → Inspect
2. In Elements panel, find the component's container
3. Right-click the HTML element
4. Select "Capture node screenshot"
5. Image saves automatically

### For Full Page Screenshots:
- Use browser extension like "GoFullPage"
- Or use Mac's `Cmd + Shift + 4` and drag to select

### Organizing in Figma:
```
Figma Structure:
├─ 📁 Buttons
│  ├─ Default
│  ├─ Secondary
│  └─ ...
├─ 📁 Cards
├─ 📁 Forms
└─ 📁 Screens
```

### Naming Convention:
- Component type first: `button-`, `card-`, `badge-`
- Then variant: `button-primary`, `button-outline`
- Or state: `progress-33`, `avatar-large`

---

## 🚀 Batch Export (Advanced)

If you want to export all at once, you can use:
1. **Browser Extension**: Fireshot, Nimbus Screenshot
2. **Automation**: Puppeteer script (I can create this if needed)
3. **Figma Plugin**: "HTML to Figma" - import entire showcase page

Would you like me to create an automated export script?
