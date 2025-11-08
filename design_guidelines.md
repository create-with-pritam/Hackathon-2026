# Design Guidelines for Hackathon 2026 — NIT Silchar

## Design Approach
**Reference-Based**: Draw inspiration from modern educational/tech event platforms (Devpost, MLH hackathon sites) with clean, academic credibility combined with tech-forward aesthetics. Balance institutional authority with youthful innovation energy.

## Core Visual Language

### Typography
- **Headings**: Bold, confident weight (700-800) for authority
- **Body**: Clean, readable weight (400-500) 
- **Hierarchy**: Large hero titles, clear section headers, comfortable reading sizes
- Use system fonts for fast loading

### Layout System
**Tailwind Spacing**: Use units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Card padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Container max-width: max-w-7xl with px-4 sides

### Component Library

**Cards**: 
- Rounded-2xl corners for modern feel
- Subtle shadows (shadow-md to shadow-lg)
- Generous internal padding (p-6 minimum)
- White/light background with clean borders
- Hover state: slight lift (shadow enhancement)

**Buttons**:
- Primary CTA: Large, bold, high-contrast (use bright accent color - think tech blue/purple)
- Secondary: Outlined or ghost style
- Rounded-lg corners
- Generous padding (px-8 py-3 minimum)
- When on images: Apply backdrop-blur-sm with semi-transparent background

**Navigation**:
- Clean header with logo left, nav center/right
- Hamburger menu for mobile (collapsible)
- Sticky header on scroll
- Clear active state for current page

**Form Elements**:
- Rounded-lg inputs with border
- Clear labels above fields
- Helpful placeholder text
- Visible focus states (ring accent color)
- Error states in red with icon
- Success feedback with green toast/modal

## Page-Specific Designs

### Home/Landing
**Hero Section** (75vh):
- Large background image: Modern tech/coding theme (students collaborating, code on screens, NIT Silchar campus elements)
- Overlay: Dark gradient overlay (opacity 60-70%) for text readability
- Centered content with backdrop-blur buttons
- Headline: "Hackathon 2026" - Large, bold white text
- Subheadline: "National Institute of Technology, Silchar" 
- Primary CTA: "Register Now" - Large, prominent with blur background
- Event dates and key info badges below CTA

**Below Hero** (3-4 sections):
- Quick Stats Grid: 3-column layout (Prize pool ₹1,20,000 | 3 Rounds | National Platform) with icons
- Event Highlights: 2-column feature cards (Innovation Focus, Real Problems, Top Talent, Exposure)
- Timeline Preview: Horizontal timeline showing Jan-Feb 2026 rounds
- Final CTA section with secondary register button

### About Page
- 2-column layout: Left - NIT Silchar achievements/rankings, Right - Hackathon objectives
- Use numbered lists with icons for goals
- Include institute badge/seal imagery

### Rounds Page
- Vertical timeline or 3-column card grid
- Each round card: Large round number, title, date, mode (online/offline), description, qualification criteria
- Icons: Desktop for online rounds, Location pin for offline
- Progressive disclosure showing advancement logic

### Prizes Page
- Podium visual layout for top 3 (1st elevated higher)
- Large prize amounts with trophy icons
- Separate section: Certificate tiers table/cards
- Visual badges for Participation, Appreciation, Outstanding Performance

### Registration Form
**Layout**: Single-column, max-width centered (max-w-2xl)
**Sections** (clearly separated):
1. Team Leader Info (name, email, phone)
2. Team Details (team name, member names - expandable up to 3, category dropdown)
3. Payment Info Display (bank details in styled info box)
4. Payment Proof Upload (file input with drag-drop zone)
5. Submit button (full-width, large)

**Success Modal**: Centered overlay with checkmark icon, confirmation message, registration ID

### Organizers Page
- Contact card grid (2-3 columns)
- Each card: Name, role, email, phone with icons

### Admin Dashboard (/submissions)
- Clean table layout with alternating row colors
- Filter dropdowns and search at top
- Action buttons: Mark Shortlisted, Download CSV
- Status badges (Registered, Shortlisted) with color coding

### Contact Page
- 2-column: Left - contact form, Right - contact details cards with icons
- Map embed placeholder for NIT Silchar location

## Images

**Required Images**:
1. **Hero Image**: Wide landscape shot showing collaborative coding/hackathon environment or NIT Silchar campus tech facilities (2400x1200px minimum)
2. **About Page**: NIT Silchar campus photo or achievement collage
3. **Organizers**: Professional headshots or placeholder avatars
4. **Icons**: Trophy, Calendar, Map Pin, User, Code, Award, Email, Phone (use SVG icon library)

## Color Guidance (General Direction)
- Primary accent: Tech-forward (think bright blue, purple, or teal for CTAs and highlights)
- Backgrounds: Clean whites and very light grays
- Text: Dark grays for hierarchy (not pure black)
- Success: Green tones
- Error: Red tones
- Neutral borders: Gray-300

## Accessibility
- All interactive elements keyboard navigable
- Focus rings visible on all inputs/buttons
- Alt text for all images
- Semantic HTML structure (header, nav, main, section, footer)
- ARIA labels for icon-only buttons
- Form labels properly associated

## Responsive Breakpoints
- Mobile (sm): Stack all multi-column layouts to single column
- Tablet (md): 2-column grids where appropriate
- Desktop (lg): Full multi-column layouts, horizontal navigation
- Nav collapses to hamburger below md breakpoint