# eSports Arena - Design Guidelines

## Design Approach
**Gaming-Focused Dark UI** inspired by platforms like Discord, Twitch, and modern gaming dashboards. Emphasizes glassmorphism effects, bold gradients, and immersive dark aesthetics that appeal to the gaming community.

## Core Design Principles
1. **Dual Identity System**: Distinct visual themes for Players (blue) vs Organizers (orange)
2. **Gaming Aesthetic**: Dark, premium, high-tech feel with glassmorphism
3. **Action-Oriented**: Clear CTAs and quick-access features
4. **Real-time Feel**: Live updates, dynamic states, competitive atmosphere

## Typography
- **Headings**: Inter or Outfit (700-800 weight) - bold, modern gaming feel
- **Body**: Inter (400-500 weight) - excellent readability
- **Accents**: JetBrains Mono (for stats, numbers, rankings) - monospaced tech aesthetic
- **Sizes**: text-5xl/6xl for heroes, text-3xl/4xl for sections, text-xl/2xl for cards, text-base/lg for body

## Layout System
**Spacing**: Use Tailwind units of 3, 4, 6, 8, 12, 16, 20 (p-4, gap-6, mt-8, py-12, etc.)
**Containers**: max-w-7xl for main content, max-w-6xl for dashboards, max-w-md for forms

## Component Library

### Landing Page
**Hero Section** (min-h-screen):
- Two side-by-side glassmorphic cards (grid-cols-1 lg:grid-cols-2)
- LEFT: Player card with blue gradient border/accent (from-blue-500 to-cyan-400)
- RIGHT: Organizer card with orange gradient border/accent (from-orange-500 to-amber-400)
- Each card: Icon features grid (3 items), social proof badges with avatar stacks, primary CTA button, 3 quick login glass buttons
- Background: Dark gradient (bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900) with subtle grid pattern overlay

**Features Section**:
- 6 feature cards in 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each card: glassmorphic background, gradient icon, title, description
- Icons from Heroicons (bolt, chart-bar, trophy, signal, users, puzzle-piece)

### Authentication
- Centered card (max-w-md), glassmorphic background
- Toggle between Sign In/Sign Up with animated slider
- Social login buttons: glass effect with provider icons
- Password strength indicator: colored progress bar
- 2FA toggle switch, terms checkbox

### Dashboards (Player & Organizer)
**Layout**: Sidebar + Main Content
- **Sidebar** (w-64, fixed): Dark semi-transparent, nav items with icons, active state with gradient accent (blue/orange based on role), user profile at bottom
- **Main Content**: Full-width sections, card-based layouts, consistent padding (p-6 to p-8)

**Dashboard Cards**:
- Glassmorphic backgrounds (backdrop-blur-xl, bg-white/5 border border-white/10)
- Hover: slight lift (hover:scale-[1.02]) and glow effect
- Stats cards: Large number (text-4xl font-bold), label below, gradient icon
- Action cards: Image/icon, title, description, CTA button

### Tournament Components
**Browse Grid**: 3-column responsive (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Tournament cards: Game banner image at top, prize pool badge (absolute top-right), details grid, status indicator, "Join" button

**Live Bracket**: 
- Visual tree layout with connecting lines
- Match cards: Team names, scores, status badges
- Zoom/pan controls (glass buttons, fixed bottom-right)
- Mobile: Horizontal scroll or accordion view

**Leaderboard Table**:
- Striped rows (dark/darker), rank badge column (gradient based on position), player avatar+name, stats columns, search bar above

### Forms
**Multi-step Tournament Creation**:
- Progress stepper at top (4-5 steps with connecting lines)
- Active step: gradient highlight, completed: checkmark
- Form sections: grouped fields with labels above inputs
- Glassmorphic input backgrounds, focus state with gradient border

### Buttons
- **Primary CTA**: Gradient background (blue or orange based on context), white text, rounded-lg, px-6 py-3, hover arrow animation
- **Glass Buttons**: backdrop-blur, border, hover brightness increase
- **Icon Buttons**: Square/circle, icon centered, subtle hover glow

### Wallet/Payments
- Balance card: Large amount display, gradient background
- Transaction list: Timeline layout with icons, amounts (green/red based on type)
- Withdraw form: Payment method selector (cards with logos), amount input with currency

## Glassmorphism Implementation
- Background: bg-white/5 or bg-gray-900/40
- Backdrop: backdrop-blur-xl or backdrop-blur-lg
- Border: border border-white/10 or border-white/20
- Shadow: shadow-2xl with colored tint for emphasis areas

## Gradient Accents
- **Player (Blue)**: from-blue-500 via-cyan-500 to-blue-600
- **Organizer (Orange)**: from-orange-500 via-amber-500 to-orange-600
- **Success**: from-green-500 to-emerald-600
- **Warning**: from-yellow-500 to-orange-500

## Animations
- Hover scale: scale-[1.02] to scale-105
- Button hover: Arrow shift (translate-x-1)
- Card entrance: Stagger fade-in with slide-up
- Live updates: Pulse effect on new data
- Keep animations subtle and performant (transition-all duration-200)

## States & Feedback
- **Loading**: Skeleton screens with shimmer effect, spinner for actions
- **Success**: Toast notification (green), checkmark animation
- **Error**: Toast notification (red), shake animation on form
- **Empty States**: Illustration + message + CTA button

## Responsive Breakpoints
- Mobile (base): Stack cards, full-width sidebar (slide-in drawer)
- Tablet (md): 2-column grids, visible sidebar
- Desktop (lg): 3-column grids, fixed sidebar, optimal spacing

## Images
**Hero Section**: No large hero image - dual glassmorphic cards are the focal point with gradient backgrounds and grid pattern overlay
**Tournament Cards**: Game banner images (16:9 aspect ratio, rounded-t-lg)
**Profile Sections**: Avatar images (circular, border with gradient)
**Feature Cards**: Use gradient icon backgrounds instead of images for consistency