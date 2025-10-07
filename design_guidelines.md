# ProspettoMetro - Design Guidelines

## Design Approach: Design System Foundation

**Selected System**: Material Design 3 with educational/administrative refinements
**Justification**: Utility-focused calculator requiring clarity, professional presentation, and Italian localization. Material Design provides structured components ideal for form-heavy applications with data visualization.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary)**
- Primary: 210 85% 45% (Professional blue - educational trust)
- Primary Variant: 210 75% 35% (Deeper blue for emphasis)
- Surface: 0 0% 98% (Clean background)
- Surface Variant: 210 20% 95% (Card backgrounds)
- Text Primary: 220 20% 15%
- Text Secondary: 220 15% 45%
- Success: 142 70% 45% (Calculation complete indicator)
- Border: 210 15% 85%

**Dark Mode**
- Primary: 210 85% 65%
- Surface: 220 15% 12%
- Surface Variant: 220 20% 18%
- Text Primary: 0 0% 95%
- Border: 210 15% 25%

### B. Typography

**Fonts** (via Google Fonts)
- Primary: 'Inter' - Clean, professional, excellent for Italian diacritics
- Headings: 'Outfit' - Modern, friendly for education context

**Scale**
- H1 (App Title): 2.5rem, font-weight 700
- H2 (Section Headers): 1.75rem, font-weight 600
- Input Labels: 0.875rem, font-weight 500, uppercase tracking
- Body: 1rem, font-weight 400
- Results Display: 2rem, font-weight 600 (emphasis on calculated hours)

### C. Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16
- Card padding: p-8
- Input spacing: gap-6
- Section margins: mb-12
- Button spacing: px-6 py-3

**Container Strategy**
- Max width: max-w-4xl mx-auto (optimal for forms)
- Mobile padding: px-4
- Desktop padding: px-8

### D. Component Library

**1. Input Form Section**
- Card-based container with subtle shadow and border
- Stacked input fields with floating labels (Material style)
- Number inputs with increment/decrement controls
- Input validation with inline error states
- 16px spacing between fields

**2. Calculation Display Card**
- Prominent result card with elevated styling
- Large number display for total hours
- Breakdown visualization showing formula components
- Clear visual hierarchy: Professor name → Calculation details → Total

**3. Action Buttons**
- Primary "Calcola" button: Filled, primary color, elevated
- Secondary "Stampa Prospetto" button: Outlined with icon
- Reset/Clear button: Text style, subtle
- Minimum touch target: 44px height

**4. Print Layout Component**
- Print-optimized CSS (@media print)
- Professional letterhead-style header
- Structured table showing class distribution
- Clear total with emphasis
- Footer with generation timestamp

**5. Navigation Header**
- Simple top bar with app logo/name
- Dark mode toggle (sun/moon icon)
- Minimal, non-distracting

**6. Results Breakdown Table**
- Clean bordered table showing calculation steps
- Row format: "Classi Standard (X) × 5 = Y ore"
- Striped rows for readability
- Bold total row with background tint

### E. Interaction & Motion

**Minimal Animations**
- Calculation trigger: Subtle pulse on result card
- Form validation: Shake on error (150ms)
- Print preview: Smooth fade-in modal
- State transitions: 200ms ease-out

**No Scroll Animations**: Keep interface stable and predictable

## Page Structure

**Single-Page Application Layout**

1. **Header** (sticky)
   - "ProspettoMetro" title with academic icon
   - Dark mode toggle
   - Subtle divider

2. **Main Content Area** (centered, max-w-4xl)
   - Welcome text explaining purpose
   - Input form card (elevated)
   - Calculation button (primary, prominent)
   - Results display card (conditional visibility)
   - Action buttons row (Stampa + Reset)

3. **Footer**
   - Minimal copyright/version info
   - Contact or support link

## Print-Specific Design

**Print Stylesheet Requirements**
- A4 page format optimization
- Black text on white (no backgrounds)
- Professional header: "Prospetto Ore - [Nome Prof]"
- Table with clear borders
- Calculation formula displayed
- Generation date footer
- Hide all interactive elements (buttons, toggles)

## Accessibility

- WCAG AA contrast ratios minimum
- Form labels properly associated
- Keyboard navigation for all interactions
- Focus indicators (2px solid primary color)
- Italian language attribute (lang="it")
- Print preview accessible via keyboard

## Images

**No hero image required** - This is a utility application where functionality takes precedence over visual storytelling. The interface should be clean, distraction-free, and immediately actionable.

**Optional decorative elements**:
- Small academic/education icon in header (scholar cap or calculator)
- Empty state illustration when no calculation performed (simple line art of a desk/books)

## Responsive Behavior

- Mobile (< 768px): Single column, full-width inputs, stacked buttons
- Tablet (768-1024px): Maintain single column, larger touch targets
- Desktop (> 1024px): Centered layout, optimal form width, side-by-side action buttons

**Key Principle**: Professional, efficient, and trustworthy interface for Italian educational administrators with zero friction in calculating and printing teaching hour allocations.