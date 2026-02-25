# PocketSeat App - Figma Design Specifications

## 📱 Canvas Setup
- **Device**: iPhone 14
- **Frame Size**: 390px × 844px
- **Screens to Create**: 9 frames

---

## 🎨 Color Palette

### Background Colors
- **Primary Background**: `#020617` (slate-950)
- **Secondary Background**: `#0f172a` (slate-900)
- **Card Background**: `#1e293b` with 70% opacity (slate-800/70)
- **Glass Card**: `#1e293b` with 70% opacity + backdrop blur 12px

### Accent Colors
- **Primary Green**: `#10b981` (emerald-500)
- **Green Glow**: `#10b981` with 50% opacity
- **Green Dark**: `#059669` (emerald-600)
- **Hover Green**: `#34d399` (emerald-400)

### Text Colors
- **Primary Text**: `#f8fafc` (slate-50)
- **Secondary Text**: `#94a3b8` (slate-400)
- **Muted Text**: `#64748b` (slate-500)

### Status Colors
- **Success**: `#10b981` (emerald-500)
- **Warning**: `#f59e0b` (amber-500)
- **Danger**: `#ef4444` (red-500)
- **Info**: `#3b82f6` (blue-500)

### Border Colors
- **Default Border**: `#334155` (slate-700)
- **Active Border**: `#10b981` (emerald-500)
- **Card Border**: `#1e293b` (slate-800)

---

## 📐 Spacing System
- **Extra Small**: 4px
- **Small**: 8px
- **Medium**: 16px
- **Large**: 24px
- **Extra Large**: 32px
- **XXL**: 48px

---

## 🔤 Typography

### Font Family
- **Primary**: -apple-system, SF Pro Display (iOS default)
- **Fallback**: BlinkMacSystemFont, "Segoe UI", Roboto

### Font Sizes
- **Hero Title**: 48px (Splash screen)
- **H1**: 32px
- **H2**: 24px
- **H3**: 20px
- **Body Large**: 18px
- **Body**: 16px
- **Body Small**: 14px
- **Caption**: 12px
- **Tiny**: 10px

### Font Weights
- **Bold**: 700
- **Semibold**: 600
- **Medium**: 500
- **Regular**: 400
- **Light**: 300

---

## 🎯 Component Specs

### Buttons

#### Primary Button
- **Height**: 56px
- **Padding**: 16px 32px
- **Border Radius**: 16px
- **Background**: `#10b981` (emerald-500)
- **Text**: 16px, Semibold (600), White
- **Shadow**: 0px 4px 12px rgba(16, 185, 129, 0.3)
- **Hover**: Background → `#34d399`

#### Secondary Button
- **Height**: 48px
- **Padding**: 12px 24px
- **Border Radius**: 12px
- **Background**: `#1e293b` (slate-800)
- **Border**: 1px solid `#334155`
- **Text**: 14px, Medium (500), `#94a3b8`

#### Icon Button
- **Size**: 48px × 48px
- **Border Radius**: 12px
- **Background**: `#1e293b/70` with backdrop blur
- **Icon Size**: 24px
- **Border**: 1px solid `#334155`

### Cards

#### Glass Card
- **Background**: `#1e293b` at 70% opacity
- **Border**: 1px solid `#334155`
- **Border Radius**: 20px
- **Padding**: 24px
- **Backdrop Filter**: Blur 12px
- **Shadow**: 0px 8px 32px rgba(0, 0, 0, 0.4)

#### Stat Card (Small)
- **Background**: `#0f172a` (slate-900)
- **Border**: 1px solid `#1e293b`
- **Border Radius**: 16px
- **Padding**: 16px
- **Min Width**: 100px

### Navigation Bar (Bottom)
- **Height**: 80px
- **Background**: `#0f172a` (slate-900)
- **Border Top**: 1px solid `#1e293b`
- **Padding**: 12px 16px
- **Items**: 5 icons
- **Icon Size**: 24px
- **Icon Spacing**: Equal distribution
- **Active Color**: `#10b981`
- **Inactive Color**: `#64748b`

### Status Bar
- **Height**: 44px (iOS safe area)
- **Background**: Transparent
- **Text Color**: `#f8fafc`

---

## 📱 Screen Layouts

### 1. Splash Screen (390×844px)
```
Layout:
- Starry background (full bleed)
- Centered content:
  - "POCKETSEAT" text: 48px, Bold, #10b981
  - Letter spacing: 8px
  - Vertical center of screen

Background:
- Dark gradient: #020617 → #0f172a
- Stars: 270+ white dots (1-2px), random positions
- Shooting stars: 3-4 diagonal lines with glow
- Nebula: Soft green/blue gradients (10% opacity)
```

### 2. Bluetooth Pairing Screen
```
Layout (with 24px margins):
- Top: Back button (40px from top)
- Center content:
  - Bluetooth icon: 80px circle with #10b981 glow
  - Title: "Pair Your PocketSeat" (24px, Bold)
  - Description: Gray text (14px)
  - Button: "Search for Devices" (full width - 48px margins)
  
Available Devices Card:
- Glass card (20px radius)
- Device item: 64px height
  - Icon: 40px circle
  - Name: 16px, White
  - Status: 12px, Gray
  - Connect button: 32px height
```

### 3. Home Dashboard
```
Layout:
- Header: 80px
  - Logo: "POCKETSEAT" (20px, semibold)
  - Notification bell icon: 24px
  
- Weight Display Card: Full width - 32px margins
  - Background: Glass card
  - Height: 200px
  - Weight: 72px, Bold, centered
  - Label: 14px, Gray
  
- Status Grid: 2 columns, 16px gap
  - 4 stat cards (Battery, Occupied, Usage, Weight)
  - Each: 100px × 100px
  - Icon: 32px
  - Value: 24px, Bold
  - Label: 12px, Gray
  
- Quick Actions: 3 buttons
  - Each: 48px height, full width
  - 12px gap between
  
- Bottom Nav: 80px height
```

### 4. Analytics Screen
```
Layout:
- Header: "Analytics" title + back button
- Tabs: Week/Month/Year (48px height)
- Chart Card: Glass card
  - Height: 300px
  - Line chart with gradient fill
  - X-axis: Days/dates
  - Y-axis: Weight (kg)
  
- Stats Row: 3 columns
  - Average, Max, Min values
  - Each: Icon + Value + Label
  
- History List:
  - Item height: 72px
  - Date, Weight, Status indicator
```

### 5. Comfort Screen
```
Layout:
- LED Preview: 200px circle
  - Outer ring: 180px (LED simulation)
  - Inner: Selected color with glow
  
- Color Themes Grid: 2×3
  - Each: 100px × 80px card
  - Color preview circle
  - Theme name
  
- Temperature Section:
  - Toggle switch
  - Slider: Full width
  - Current temp display
  
- Brightness Slider:
  - Full width
  - 48px height touch area
```

### 6. Safety Screen
```
Layout:
- LED Ring Visual: 240px × 240px
  - Circular LED segments
  - Green glow effect
  - Status: Active/Inactive
  
- SOS Button: 160px × 160px
  - Red circular button
  - "SOS" text (32px, Bold)
  - Pulse animation ring
  
- Emergency Contacts:
  - List items: 72px height
  - Avatar + Name + Phone
  - Call button: 40px circle
```

### 7. Locate Screen
```
Layout:
- Map Container: 400px height
  - Dark themed map
  - Marker: PocketSeat location
  - User location (blue dot)
  
- Distance Card: Floating bottom card
  - Glass background
  - Distance: 48px, Bold
  - "Navigate" button
  - Last seen timestamp
```

### 8. Notifications Screen
```
Layout:
- Header: "Notifications" + Mark all read
- Tabs: All, Alerts, Updates (40px height)
- Notification Cards:
  - Height: Auto (min 80px)
  - Padding: 16px
  - Left accent: 4px colored line
  - Icon: 32px circle
  - Title: 16px, Bold
  - Message: 14px, Gray
  - Time: 12px, Muted
  - Badge: Unread indicator
```

### 9. Power Management Screen
```
Layout:
- Battery Icon: 120px
  - Current level with fill
  - Percentage overlay
  
- Stats Grid: 2 columns
  - Time Remaining
  - Charging Status
  - Battery Health
  - Cycles
  
- Power Modes:
  - Performance card
  - Balanced card
  - Eco Mode card
  - Each: Radio button + description
  
- Auto Sleep Toggle
- Low Power Alert Toggle
```

### 10. Settings Screen
```
Layout:
- Profile Section: 120px height
  - Avatar: 64px circle
  - Name: 18px
  - Device ID: 12px, Gray
  
- Settings Groups:
  - Group title: 14px, Gray, Uppercase
  - Items: 56px height
    - Icon: 24px
    - Label: 16px
    - Value/Arrow: Right aligned
  
- Sections:
  - Device Settings
  - App Preferences
  - Account
  - About
  
- Disconnect Button: Red, full width
```

---

## ✨ Special Effects

### Glass Morphism
```
Background: #1e293b at 70% opacity
Border: 1px solid #334155
Backdrop Blur: 12px
Shadow: 0 8 32 rgba(0,0,0,0.4)
```

### Green Glow Effect
```
Box Shadow: 
  0 0 20px rgba(16, 185, 129, 0.3),
  0 0 40px rgba(16, 185, 129, 0.2),
  0 0 60px rgba(16, 185, 129, 0.1)
```

### Starry Background
```
Layer 1: Stars (270+ dots)
  - Size: 1-2px
  - Color: White
  - Opacity: 0.3-0.9 (random)
  
Layer 2: Shooting Stars (3-4)
  - Diagonal lines: 2px width, 60-100px length
  - Gradient: White → Transparent
  - Rotation: -45deg
  
Layer 3: Nebula
  - Soft radial gradients
  - Colors: #10b981, #3b82f6 at 5-10% opacity
  - Size: 300-500px
  - Blur: 100px
```

### LED Ring Effect
```
Ring: 180px diameter, 12px stroke
Segments: 40 individual arcs
Active Color: #10b981
Inactive Color: #1e293b
Glow: 0 0 20px currentColor
```

---

## 🎬 Animation Notes (For Prototype)

### Page Transitions
- Duration: 300ms
- Easing: ease-out
- Type: Slide from right

### Button Hover
- Scale: 1.02
- Duration: 200ms

### Card Appear
- Fade in + Slide up 20px
- Stagger: 100ms between cards

### Star Twinkle
- Opacity: 0.3 → 0.9 → 0.3
- Duration: 2-4s (random)
- Infinite loop

---

## 📦 Figma Organization

### Page Structure
```
📄 Cover (Title + Description)
📄 Design System
  - Colors
  - Typography
  - Components
  - Icons
📄 Screens (390×844 frames)
  - 1. Splash
  - 2. Bluetooth Pairing
  - 3. Home Dashboard
  - 4. Analytics
  - 5. Comfort
  - 6. Safety
  - 7. Locate
  - 8. Notifications
  - 9. Power Management
  - 10. Settings
📄 User Flows (Connected with arrows)
```

### Component Library to Create
- 🔘 Button / Primary
- 🔘 Button / Secondary
- 🔘 Button / Icon
- 🗃️ Card / Glass
- 🗃️ Card / Stat
- 📊 Navigation / Bottom Nav
- 📊 Navigation / Header
- 🎯 Input / Slider
- 🎯 Input / Toggle
- 📋 List / Notification Item
- 📋 List / Settings Item
- 📋 List / Device Item

---

## 🚀 Quick Start in Figma

1. **Create new file**: "PocketSeat IoT App"
2. **Set up frames**: Create 10 iPhone 14 frames (390×844)
3. **Apply background**: Dark gradient (#020617)
4. **Import/Create starry background** as image or using ellipses
5. **Build components**: Start with buttons, cards, nav bar
6. **Design each screen** following specs above
7. **Add prototype connections**: Link buttons to screens
8. **Add interactions**: Smart animate for smooth transitions
9. **Present**: Use prototype mode to demo

---

## 📸 Reference
All screens are running in this Figma Make environment. Take screenshots for pixel-perfect reference while building in Figma Design.

---

## 💡 Pro Tips
- Use **Auto Layout** for all components (buttons, cards, lists)
- Create **Color Styles** and **Text Styles** first
- Use **Components** and **Variants** for buttons and states
- Apply **Effects** (shadows, glows) as reusable styles
- Use **Smart Animate** in prototypes for smooth transitions
- Enable **iOS Safe Area** plugin for accurate mobile layout
