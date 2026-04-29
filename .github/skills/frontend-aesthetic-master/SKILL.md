---
name: frontend-aesthetic-master
description: 'Design and implement polished frontend interfaces with strong visual taste, harmonious color systems, expressive typography, and elegant interactions. Use when building or refining UI for web pages, dashboards, landing pages, and app screens with high aesthetic standards.'
argument-hint: 'Provide product type, target audience, brand adjectives, must-keep constraints, and platform (web/mobile).'
user-invocable: true
---

# Frontend Aesthetic Master

Create intentional, high-quality UI with clear visual direction, balanced color harmony, and refined motion.

## When to Use
- You need a visually strong UI, not boilerplate layouts.
- You want better color harmony, typography hierarchy, and spacing rhythm.
- You are redesigning a page for improved clarity and perceived quality.
- You need desktop and mobile-ready presentation with consistent style tokens.

## Inputs to Collect First
- Product goal and page type (landing page, dashboard, settings, etc.).
- Audience and tone (professional, playful, editorial, premium, minimal).
- Brand constraints (logo colors, banned colors, required components).
- Technical constraints (framework, component library, browser support).
- Accessibility and localization constraints.

## Procedure
1. Define art direction in one sentence.
2. Build a visual token system.
3. Create layout composition.
4. Add expressive but controlled typography.
5. Implement meaningful motion.
6. Validate accessibility and responsiveness.
7. Final polish and consistency pass.

## Detailed Workflow

### 1) Define Art Direction
- Produce 3 candidate directions with names (for example: "Editorial Calm", "Tech Precision", "Warm Craft").
- Pick one direction and write a concise rationale.
- Lock core intent before coding.

Decision point:
- If brand constraints are strict, prioritize consistency over novelty.
- If constraints are loose, push for a distinctive visual identity.

### 2) Build Visual Tokens
- Define CSS variables for:
  - Brand hue(s)
  - Surface/background layers
  - Text hierarchy colors
  - Accent and status colors
  - Spacing scale
  - Radius and shadow scale
- Ensure contrast targets:
  - Normal text >= WCAG AA
  - Interactive elements clearly distinguishable in all states

Decision point:
- If a palette feels noisy, reduce to one primary hue, one support hue, and neutral scale.

### 3) Compose Layout
- Start with content hierarchy, not components.
- Establish rhythm using a spacing scale and consistent alignment anchors.
- Use atmospheric backgrounds (subtle gradients, texture, or geometric overlays) when appropriate.
- Avoid flat, generic single-color canvases unless intentional.

Decision point:
- If layout feels crowded, remove 20% of visual elements before adding anything new.

### 4) Typography Craft
- Choose a purposeful type pairing (display + body or single versatile family).
- Define clear hierarchy: display, section title, body, caption, metadata.
- Tune line length and line height for readability.

Decision point:
- If readability drops, reduce decorative contrast and simplify type scale.

### 5) Motion and Interaction
- Add a few meaningful transitions:
  - Page/section reveal
  - Staggered content entrance
  - Focus/hover response with intent
- Keep duration and easing consistent.
- Avoid excessive micro-animations that distract from task flow.

Decision point:
- If motion draws attention away from content, cut animation count by half.

### 6) Accessibility and Device Validation
- Keyboard focus visible for interactive controls.
- Touch targets large enough on mobile.
- Responsive checks at common breakpoints.
- Verify color contrast and state clarity.

### 7) Final Polish Pass
- Normalize spacing inconsistencies.
- Remove redundant colors and one-off effects.
- Align icon style, border treatment, and component radii.
- Confirm visual language is coherent across sections.

## Completion Criteria
- A clear and consistent visual direction is evident within 3 seconds of viewing.
- Color usage is harmonious and intentional, without accidental clashes.
- Typography hierarchy is obvious and readable on desktop and mobile.
- Motion supports understanding, not decoration noise.
- Core screens/components pass accessibility checks.
- The UI looks specific to the product, not template-like.

## Output Contract
When executing this skill, return:
1. Chosen art direction statement.
2. Token summary (colors, type, spacing, radii, shadows).
3. Concrete implementation plan for key sections/components.
4. Accessibility and responsive validation checklist.
5. A short "polish notes" list of final improvements.
