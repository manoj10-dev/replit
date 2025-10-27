# AchieveX Design Guidelines

## Design Approach
**Futuristic Glassmorphism** - A next-generation learning platform that evokes the feeling "How the hell did they even make this?!" through polished micro-interactions, neon aesthetics, and delightful surprises.

## Core Visual Identity

### Branding
- **App Name:** AchieveX
- **Tagline:** "Track. Learn. Excel."
- **Logo:** Animated glowing "X" with small rotation/flicker on hover

### Color Palette
- **Primary:** Electric blue, neon purple
- **Backgrounds:** Soft gradient backgrounds with glassmorphism effects
- **Accents:** Glowing neon borders on hover states

### Typography
- **Font Family:** Modern, rounded sans-serif (e.g., Inter Rounded, Poppins, DM Sans)
- **Hierarchy:**
  - Page Titles: 2xl to 3xl, bold weight
  - Section Headers: xl to 2xl, semibold
  - Card Titles: lg, medium to semibold
  - Body Text: base, regular
  - Small Labels: sm, medium

## Layout System

### Navigation Structure
- **Top Navigation Bar ONLY** (No sidebar anywhere)
- Stylish, horizontal navbar with smooth hover underline effects
- Glowing active state indicators
- Responsive hamburger menu for mobile

### Spacing Primitives
Use Tailwind spacing units: **2, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Container padding: px-4 to px-8
- Section spacing: py-12 to py-20
- Card padding: p-6 to p-8
- Element gaps: gap-4 to gap-8

### Grid Layouts
- Dashboard cards: 1-column mobile, 2-3 columns desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Content max-width: max-w-7xl for dashboard containers
- Card grids with consistent gap-6 to gap-8

## Component Library

### Glassmorphism Cards
- Semi-transparent backgrounds with backdrop blur
- Subtle border glow (1px border with gradient)
- Rounded corners (rounded-xl to rounded-2xl)
- Soft shadow elevation

### Interactive Elements
- **Buttons:**
  - Primary: Gradient background (blue to purple), glowing border
  - Secondary: Transparent with glowing border
  - All buttons: Scale on hover (hover:scale-105), smooth transition
  - Pulse animation on critical CTAs

- **Input Fields:**
  - Glassmorphism style matching cards
  - Glowing border on focus
  - Smooth placeholder transitions

- **Progress Bars:**
  - Gradient fill (electric blue to neon purple)
  - Smooth animated fill transitions
  - Percentage label overlay

### Data Visualization
- **Attendance Graphs:** Clean bar/line charts with gradient fills
- **Performance Charts:** Circular progress indicators, radial charts
- **Stats Cards:** Large numbers with micro animations on load

## Page-Specific Designs

### Login Page
- Centered card with glassmorphism effect
- Animated AchieveX logo above form
- Gradient background with subtle particle effects
- Input fields with glowing focus states
- Smooth error shake animation for invalid credentials

### Student Dashboard Pages

**My Courses:**
- Course cards in grid layout (2-3 columns desktop)
- Progress bars showing completion percentage
- Upcoming deadlines with countdown timers
- Hover: Card lift with glow effect

**Assignments:**
- List view with due date indicators
- Color-coded status badges (pending, submitted, graded)
- File upload zone with drag-and-drop styling
- "Complete all" confetti trigger

**Marks & Reports:**
- Subject cards with grade displays
- Overall GPA/average with circular progress
- "Export to PDF" button with download icon
- Confetti animation when average ≥ A grade

**Attendance:**
- Monthly calendar view or percentage display
- Visual graphs (bar chart for monthly breakdown)
- Color-coded attendance status (present: green glow, absent: red)

**Profile:**
- Avatar upload with preview
- Editable fields with inline save buttons
- Profile completion indicator

### Teacher Dashboard Pages

**Class Overview:**
- Student list with quick stats (attendance %, average grade)
- Sortable/filterable table with hover row highlights
- Performance trend indicators (up/down arrows)

**Assignments:**
- Create/Edit forms with rich interactions
- Assignment cards with action buttons (edit, delete)
- Modal overlays for creation/editing

**Marks Management:**
- Editable grade input fields with auto-save indication
- Subject-wise entry with validation
- "Export Class Marks" PDF button

**Attendance:**
- Student roster with present/absent toggles
- Submit button with animated success popup
- Confetti or glow effect on successful submission

## Animations & Interactions

### Page Transitions
- Fade or slide animations between routes using Framer Motion
- Stagger animation for card grids (cascade effect)
- Smooth scroll behavior globally

### Micro-interactions
- **Hover Effects:**
  - Cards: Lift + subtle glow (transform: translateY(-4px) + box-shadow)
  - Buttons: Scale + brightness increase
  - Links: Glowing underline slide effect
  
- **Success States:**
  - Confetti burst (on A-grade, assignment completion, attendance submit)
  - Pulse/glow animation on success messages
  
- **Loading States:**
  - Shimmer effect on loading cards
  - Animated skeleton screens

### Easter Eggs & Delight
- "Quote of the Day" widget with daily rotation
- Cursor-following particles or glowing trails (subtle, non-intrusive)
- Random motivational quote popup in corner
- Logo pulse animation on hover
- Theme toggle with smooth color transition animation

## Theme System

### Light Mode
- Soft white/gray backgrounds with subtle gradients
- Bright accent colors (electric blue, neon purple)
- Light glassmorphism (white with low opacity)

### Dark Mode
- Deep dark backgrounds (near-black with blue/purple tint)
- Enhanced neon glow effects
- Glassmorphism with darker transparency

### Toggle Implementation
- Animated sun/moon icon switch
- Smooth color transition across entire app
- Persistent in localStorage

## Responsive Design

### Breakpoints
- Mobile: < 768px (single column, stacked cards)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (3-column grids, full navbar)

### Mobile Optimizations
- Hamburger menu for navigation
- Touch-friendly button sizes (min 44px height)
- Simplified animations (reduce motion)
- Vertical card stacking

## Accessibility
- Focus indicators with glowing borders
- Keyboard navigation support
- Sufficient color contrast despite neon aesthetic
- Screen reader labels for icons and interactive elements

## Images
**No hero images required** - This is a dashboard application focused on data and functionality rather than marketing content. The visual appeal comes from the glassmorphism UI, gradients, and micro-interactions rather than photography.

Avatar placeholders needed for:
- Student/Teacher profile sections (circular, 80-120px)
- Student roster in teacher's class overview (small circular, 40-48px)

## Technical Notes
- Use TailwindCSS for all styling (glassmorphism via backdrop-blur, gradients via bg-gradient-to-r)
- Framer Motion for page transitions and complex animations
- CSS transitions for simple hover effects
- jsPDF integration for export features
- localStorage for theme preference and login state persistence