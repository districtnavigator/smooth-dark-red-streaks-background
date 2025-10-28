# Planning Guide

A minimalist Lorem Ipsum text generator featuring a dynamic, animated background with dark red streaks that shoot across the screen at 12 frames per second.

**Experience Qualities**:
1. **Hypnotic** - The flowing red streaks create a mesmerizing, almost meditative visual experience that holds attention
2. **Bold** - The dark red streaks against a neutral background create striking contrast and visual drama
3. **Focused** - Despite the dynamic background, the interface remains clean and purpose-driven for text generation

**Complexity Level**: Micro Tool (single-purpose)
A focused tool for generating Lorem Ipsum placeholder text with an emphasis on visual presentation through animated background effects.

## Essential Features

### Lorem Ipsum Text Generation
- **Functionality**: Generate customizable amounts of Lorem Ipsum placeholder text
- **Purpose**: Provide designers and developers with quick access to dummy text
- **Trigger**: User adjusts controls for paragraphs/sentences or clicks generate button
- **Progression**: User selects amount → clicks generate → text appears → user copies text
- **Success criteria**: Text generates instantly and can be easily copied to clipboard

### Animated Background
- **Functionality**: Canvas-based animation rendering dark red streaks at exactly 12fps
- **Purpose**: Create visual interest and memorable brand experience
- **Trigger**: Loads automatically on page load
- **Progression**: Page loads → canvas initializes → streaks begin animating at 12fps
- **Success criteria**: Smooth 12fps animation with no performance issues, streaks feel dynamic and organic

### Copy to Clipboard
- **Functionality**: One-click copying of generated text
- **Purpose**: Streamline workflow for users needing placeholder text
- **Trigger**: User clicks copy button
- **Progression**: User clicks copy → text copied → toast confirmation appears
- **Success criteria**: Text successfully copies with visual feedback

## Edge Case Handling

- **No text generated**: Display placeholder message encouraging user to generate text
- **Canvas not supported**: Graceful fallback to static background gradient
- **Very large text requests**: Limit maximum paragraphs to prevent performance issues
- **Mobile devices**: Optimize streak animation for smaller screens and touch interactions

## Design Direction

The design should feel bold and artistic with a dark, cinematic quality - emphasizing the dramatic red streaks while maintaining clean, professional typography for readability. A minimal interface serves the dual purpose of showcasing the animated background while providing practical text generation functionality.

## Color Selection

Custom palette - A dark, dramatic scheme anchored by deep red accent streaks with neutral grays for content areas.

- **Primary Color**: Deep charcoal (#1a1a1a in oklch(0.15 0 0)) - Commands authority and creates canvas for red streaks
- **Secondary Colors**: Rich dark gray (#2a2a2a in oklch(0.22 0 0)) for cards and elevated surfaces
- **Accent Color**: Dark crimson red (#8B0000 in oklch(0.35 0.15 25)) for streaks, buttons, and interactive elements - evokes energy and movement
- **Foreground/Background Pairings**: 
  - Background (Dark Charcoal oklch(0.15 0 0)): Light gray text (oklch(0.95 0 0)) - Ratio 12.8:1 ✓
  - Card (Rich Dark Gray oklch(0.22 0 0)): Light gray text (oklch(0.95 0 0)) - Ratio 10.5:1 ✓
  - Primary (Crimson oklch(0.35 0.15 25)): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓
  - Accent (Crimson oklch(0.35 0.15 25)): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓

## Font Selection

Typography should feel modern and technical with excellent readability - using clean geometric sans-serif fonts that complement the artistic background without competing for attention.

- **Typographic Hierarchy**: 
  - H1 (Page Title): Inter Bold/48px/tight letter spacing (-0.02em)
  - H2 (Section Headers): Inter Semibold/24px/normal spacing
  - Body (Generated Text): Inter Regular/16px/relaxed line height (1.7)
  - Labels (Controls): Inter Medium/14px/slight letter spacing (0.01em)

## Animations

Animations should be purposeful and controlled - the 12fps streak animation creates a distinctive artistic effect that feels intentional rather than performance-limited, while UI interactions remain smooth at standard frame rates.

- **Purposeful Meaning**: The 12fps constraint creates a slightly stuttered, cinematic quality reminiscent of classic film, making the streaks feel more artistic than technical
- **Hierarchy of Movement**: Background streaks provide constant subtle motion while UI animations (button hovers, text appearance) are quick and secondary to avoid competing with the background

## Component Selection

- **Components**: 
  - Card for the main text generation interface with dark background
  - Button for generate and copy actions with crimson accent color
  - Slider or Select for controlling text amount
  - Textarea or div for displaying generated text with scroll capability
  - Toast (sonner) for copy confirmation feedback
  
- **Customizations**: 
  - Custom Canvas component for 12fps streak animation background
  - Custom text display area with subtle transparency to show background through content
  
- **States**: 
  - Buttons: Default dark with crimson accent, hover with brightness increase, active with scale down
  - Inputs: Dark borders with crimson focus ring
  - Generated text: Smooth fade-in appearance
  
- **Icon Selection**: 
  - Copy icon for clipboard action
  - Refresh/Arrows for regenerate
  - Plus/Minus for adjusting quantities
  
- **Spacing**: 
  - Generous padding (p-8, p-12) around main content card
  - Comfortable gaps (gap-4, gap-6) between controls
  - Breathing room (my-8) between sections
  
- **Mobile**: 
  - Stack controls vertically on mobile
  - Reduce streak density for better mobile performance
  - Full-width card on small screens with appropriate padding (p-4)
  - Touch-friendly button sizes (min-h-12)
