# Food Waste Management Platform - Design Guidelines

## Design Approach

**Selected Framework**: Material Design principles adapted for social impact
**Reference Inspiration**: DoorDash (logistics efficiency), charity: water (nonprofit trust), Airbnb (community connection)
**Core Philosophy**: Fast action, transparent impact, building trust between donors and NGOs

## Typography System

**Font Family**: 
- Primary: Inter or Roboto via Google Fonts for excellent readability
- Headings: 700 weight, body: 400-500 weight

**Hierarchy**:
- Page Titles: text-4xl to text-5xl (bold, 700)
- Section Headers: text-2xl to text-3xl (semibold, 600)
- Card Titles: text-xl (semibold, 600)
- Body Text: text-base (regular, 400-500)
- Metadata/Labels: text-sm (medium, 500)
- Captions: text-xs (regular, 400)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20
- Card gaps: gap-4, gap-6
- Element margins: m-2, m-4, mb-6, mt-8

**Container Widths**:
- Dashboard/Forms: max-w-6xl mx-auto
- Content sections: max-w-7xl mx-auto
- Form inputs: Full width within containers

**Grid System**:
- Dashboard cards: grid-cols-1 md:grid-cols-2 gap-6
- NGO listings: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4
- History items: Single column with cards, gap-4

## Core Pages & Layouts

### Landing Page (Pre-Login)
**Hero Section** (60vh minimum):
- Large hero image showing community food distribution or volunteers
- Centered headline: "Connect Food Donors with Those in Need"
- Subheadline explaining the platform's mission
- Dual CTAs: "Register as Donor" and "Register as NGO" (equal prominence, side by side on desktop, stacked on mobile)
- Trust indicators below CTAs: "X meals saved" | "X NGOs active" | "X cities served"

**How It Works Section** (3-column on desktop):
- Step-by-step process cards with numbers
- Donor flow and NGO flow shown separately
- Each card: Icon, title, description (p-6 padding)

**Impact Metrics Section**:
- 4-column grid on desktop (2-column on tablet, 1 on mobile)
- Large numbers with labels
- Clean card design with subtle elevation

**Call to Action Section**:
- Split layout: Left side image of food being collected, right side CTA
- Large "Get Started Today" button
- Supporting text about making a difference

### Dashboard (Post-Login)

**Layout**: Sidebar navigation (fixed on desktop, hamburger on mobile) + main content area

**Donor Dashboard**:
- Welcome header with user name and quick stats card (total donations, meals provided)
- Primary action card: "Report Available Food" with large button and quick access fields preview
- Recent donations list (4-5 cards) with status badges
- Map widget showing nearby active NGOs (half-width on desktop)
- Impact counter showing personal contribution

**NGO Dashboard**:
- Alert/notification banner at top for new donations (dismissible)
- Active donations map (full-width, prominent)
- Available food listings grid (2-3 columns)
- Collection history summary
- Quick filter chips for location radius

### Food Donation Form

**Layout**: Single column, stepped form design
- Progress indicator at top showing steps (1. Food Details, 2. Location, 3. Timing, 4. Contact)
- Generous spacing between fields (mb-6)
- Large input fields with clear labels above
- Helper text below inputs where needed
- Image upload zone for food photo (dotted border, drag-drop area)
- Fixed bottom bar with "Back" and "Continue/Submit" buttons on desktop; full-width buttons on mobile

**Form Sections**:
- Food type (dropdown + custom input)
- Quantity estimator with visual indicators
- Pickup address with autocomplete suggestion
- Time availability (date + time picker)
- Expiry/best before estimate
- Contact preference checkboxes

### NGO Listing Page

**Filter Bar**: Sticky top bar with:
- Distance radius slider
- Food type filter chips
- Sort dropdown (nearest, newest, largest quantity)

**Listing Grid**: 
- Card-based layout, grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card (p-4): NGO name, distance badge, rating/reviews count, collection capacity, "View Details" button
- Hover state: subtle lift effect

**Map Toggle**: Switch between list and map view
- Map view: Full-screen map with clustered markers, sidebar showing selected NGO details

### Donation/Collection History

**Timeline Layout**:
- Vertical timeline design with alternating cards
- Each entry: Date header, food details card, status badge, action buttons (contact, review)
- Filters at top: Date range, status filter
- Export option (CSV download button)

### Contact/Help Page

**Two-column layout** (stacked on mobile):
- Left: FAQ accordion (common questions for donors and NGOs separately)
- Right: Contact form with name, email, category dropdown, message

**Additional sections**:
- Emergency contact card (highlighted)
- Resource links for NGO registration
- Social media links in footer

## Component Library

### Cards
- Elevation: shadow-md for standard cards, shadow-lg for featured/active
- Border radius: rounded-lg (8px)
- Padding: p-4 to p-6 depending on content density

### Buttons
**Primary Action**: 
- Large size (px-8 py-3), rounded-lg
- Bold text (font-semibold)
- Full width on mobile, auto width on desktop

**Secondary Action**:
- Outlined style with border-2
- Same size as primary
- Medium weight text

**Icon Buttons**: 
- Circular (rounded-full), p-2 to p-3
- Used for map controls, notifications, menu

### Forms
**Input Fields**:
- Height: h-12 for text inputs
- Padding: px-4
- Border: border-2 with focus ring
- Rounded: rounded-lg
- Labels: mb-2, font-medium, text-sm

**Select Dropdowns**: Match input styling
**Checkboxes/Radios**: w-5 h-5 with accompanying label

### Badges & Tags
- Status badges: Small (px-3 py-1), rounded-full, uppercase text-xs, font-semibold
- Filter chips: Clickable, rounded-full, px-4 py-2

### Navigation
**Top Navigation** (Desktop):
- Fixed header, h-16
- Logo left, navigation links center, user menu right
- Clean horizontal spacing (gap-8)

**Sidebar** (Dashboard):
- w-64 on desktop, slide-in on mobile
- Navigation items: p-3, rounded-md, with icons (size-5) and labels
- Active state: distinct background

**Mobile Navigation**:
- Hamburger menu icon
- Full-screen overlay menu
- Large touch targets (min h-12)

### Icons
**Library**: Heroicons (via CDN)
**Sizes**: 
- Navigation: w-5 h-5
- Cards: w-6 h-6
- Feature sections: w-8 h-8 to w-12 h-12

### Map Component
**Implementation**: Leaflet.js
- Full container height, min-h-96
- Custom markers for donor locations (food icon) and NGO locations (organization icon)
- Cluster groups for multiple close locations
- Info popup on marker click with quick details and action button

### Notification Panel
- Slide-in from right on desktop, bottom sheet on mobile
- List of notification cards with timestamp, donation summary, action buttons
- Unread indicator dots
- Dismiss and "View All" options

## Responsive Breakpoints

**Mobile** (default): Single column, full-width components, bottom navigation
**Tablet** (md:): 2-column grids, sidebar appears
**Desktop** (lg:): 3-column grids where applicable, fixed sidebar, full feature set

## Images

**Hero Image**: Community gathering or volunteers distributing food, warm and welcoming scene (full-width, 60vh minimum)

**How It Works Section**: Optional icon-based illustrations rather than photos

**Impact Section**: Photo of food being delivered or happy recipients (half-width inline with CTA)

**Dashboard**: Small circular photos/avatars for NGO listings

**Food Donation Form**: Upload area for donors to add food photos

All images should emphasize: community, warmth, helping hands, diverse people, and actual food being shared.

## Accessibility

- All interactive elements minimum 44x44px touch targets
- Form labels always visible (not placeholder-only)
- Focus indicators on all interactive elements (ring-2 ring-offset-2)
- ARIA labels for icon-only buttons
- Keyboard navigation support throughout
- High contrast text (minimum WCAG AA compliance)

## Animation Principles

Use animations very sparingly:
- Page transitions: Smooth fade-in for content (300ms)
- Form validation: Shake animation for errors
- Loading states: Subtle skeleton screens or spinners
- No parallax, no scroll-triggered animations, no auto-playing carousels