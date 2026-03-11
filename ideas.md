# Design Ideas for OpenClaw Skill Setup Guide

<response>
<text>
## Idea 1: Terminal-Native Documentation

**Design Movement**: Brutalist-Terminal Aesthetic — inspired by retro terminal UIs and hacker culture, but refined with modern typography and spacing.

**Core Principles**:
- Monospace-first typography with strategic sans-serif contrast
- Dark background evoking a terminal session
- Information density without clutter — every pixel earns its place
- Code is the hero, not decoration

**Color Philosophy**: Deep charcoal base (#0d1117) with phosphor green (#3fb950) accents and cool gray text (#c9d1d9). The palette evokes a real terminal while maintaining readability. Warning states in amber (#d29922), errors in soft red (#f85149).

**Layout Paradigm**: Single-column scrolling document with a sticky left-side step indicator (vertical progress bar). Content flows like a man page — dense, scannable, authoritative.

**Signature Elements**:
- Animated terminal blocks that "type out" commands
- A vertical progress rail on the left showing setup steps
- Glowing green accent lines separating sections

**Interaction Philosophy**: Hover reveals inline tooltips explaining jargon. Click-to-copy on all code blocks with visual feedback. Scroll-triggered section highlighting.

**Animation**: Subtle — code blocks fade in with a slight upward drift. The progress rail fills as you scroll. Copy buttons pulse briefly on click.

**Typography System**: JetBrains Mono for all code and headings. Inter for body paragraphs. Size contrast between section headers (2rem mono) and body (1rem sans).
</text>
<probability>0.07</probability>
</response>

<response>
<text>
## Idea 2: Technical Blueprint

**Design Movement**: Swiss Design / International Typographic Style — clean grid, strong hierarchy, functional beauty. Think engineering documentation meets modern SaaS.

**Core Principles**:
- Rigorous grid-based layout with mathematical spacing
- Typography as the primary design element
- Functional color — used only to convey meaning, not decoration
- White space as a structural tool

**Color Philosophy**: Warm off-white (#fafaf9) base with slate-900 (#0f172a) text. A single accent: electric blue (#2563eb) for interactive elements and key callouts. The restraint makes the accent pop when it appears.

**Layout Paradigm**: Two-column layout — narrow left nav with numbered steps, wide right content area. Sections use alternating full-width and contained blocks to create rhythm.

**Signature Elements**:
- Numbered step badges with connecting lines (like a flowchart)
- "Before/After" config comparison panels
- Diagnostic checklist with animated checkmarks

**Interaction Philosophy**: Minimal but purposeful. Smooth scroll to sections from nav. Expandable detail panels for advanced topics. Sticky header with current section indicator.

**Animation**: Restrained — fade-in on scroll for content blocks. Step badges animate sequentially on first view. Checkmarks draw themselves in the diagnostic section.

**Typography System**: Space Grotesk for headings (geometric, technical feel). Source Sans 3 for body. Fira Code for inline and block code.
</text>
<probability>0.06</probability>
</response>

<response>
<text>
## Idea 3: Illustrated Field Guide

**Design Movement**: Editorial Design — magazine-quality layout with illustrated diagrams, pull quotes, and visual storytelling. Think Stripe's documentation meets a technical zine.

**Core Principles**:
- Visual storytelling — diagrams explain what words cannot
- Generous whitespace and breathing room
- Layered information — skim the visuals, read the details
- Warm and approachable despite technical content

**Color Philosophy**: Warm white (#fffbf5) base with deep navy (#1e293b) text. Accent palette of teal (#0d9488) and coral (#f97316) for complementary highlights. The warmth makes technical content feel inviting.

**Layout Paradigm**: Magazine-style asymmetric layout. Hero section with large illustrated diagram of the OpenClaw architecture. Content sections alternate between full-width diagrams and offset text blocks.

**Signature Elements**:
- Custom SVG architecture diagram showing how skills connect to the gateway
- Pull-quote callout boxes for key insights ("The #1 reason skills fail...")
- Illustrated icons for each setup step

**Interaction Philosophy**: Scroll-driven narrative. Diagrams build progressively as you scroll. Code blocks are embedded within the visual flow, not isolated.

**Animation**: Diagrams animate on scroll — arrows draw, boxes appear, connections light up. Smooth parallax on the hero. Content sections slide in with staggered timing.

**Typography System**: DM Serif Display for hero and section titles (editorial gravitas). Work Sans for body (clean, friendly). IBM Plex Mono for code.
</text>
<probability>0.05</probability>
</response>

## Selected Approach

**Idea 1: Terminal-Native Documentation** — This is a guide for developers configuring a command-line AI agent. The terminal aesthetic is authentic to the subject matter, makes code blocks feel native rather than embedded, and creates a distinctive visual identity that stands out from typical documentation sites. The dark theme reduces eye strain for the target audience who likely spends hours in terminals.
