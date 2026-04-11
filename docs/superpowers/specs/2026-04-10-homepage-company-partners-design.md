# Homepage Company And Partners Design

Date: 2026-04-10

## Summary

Extend the public homepage with a clear admin login entry and two new informational sections for company information and partner organizations.

The chosen approach keeps the existing certificate lookup hero as the primary action. It adds:

- a secondary login CTA inside the homepage hero that links to `/admin/login`
- a company information section below the existing trust cards
- a partner section below company information using mocked partner data

## Goals

- Add an obvious homepage path to the admin login screen
- Preserve certificate verification as the main public action
- Add enough company and partner content to make the homepage feel less sparse
- Keep the visual treatment aligned with the Apple-inspired `DESIGN.md`
- Use mocked content only for the new company and partner data in this iteration

## Non-Goals

- Implement real authentication changes
- Add a full company profile CMS or external data source
- Add partner detail pages or partner filtering
- Rework the public shell or navigation structure

## Scope

### Included

- Homepage hero CTA update
- New mocked company information block
- New mocked partner organization block
- Localized copy for English and Simplified Chinese
- Component and page tests covering the new homepage content
- Styling updates in `src/app/globals.css` for the new homepage sections

### Excluded

- Admin dashboard changes
- Public verification flow changes
- Backend or database changes

## Homepage Structure

The homepage should remain a single-column narrative:

1. Hero with certificate lookup form as the primary action
2. Secondary login CTA near the lookup form
3. Existing trust strip
4. New company information section
5. New partners section

This keeps the public lookup flow visually dominant while making the page feel like a real company site instead of a utility screen only.

## Login Entry

### Placement

Place the login CTA inside the hero action area, adjacent to the existing certificate lookup form controls instead of moving it to the sticky header.

### Behavior

- Link target: `/admin/login`
- Visual hierarchy: secondary CTA, not primary
- Copy should use existing localized sign-in language rather than introducing a new action family

### Rationale

The admin login is important but should not compete with the certificate verification action. Keeping it inside the hero makes it discoverable without implying that public and admin users are equal primary audiences.

## Company Information Section

### Content Model

Use mocked static content with three concise data points:

- company intro
- service positioning
- operating summary such as coverage, issuance volume, or support commitment

### Presentation

- section on light background
- centered container matching the current homepage width
- left-aligned body text
- headline and eyebrow following existing public page typography rhythm
- supporting facts shown as compact cards or metric blocks

### Intended Tone

The section should read like a calm institutional introduction, not marketing-heavy startup copy.

## Partner Section

### Content Model

Use mocked partner items with a small repeated structure:

- partner name
- partner category
- one-sentence cooperation summary

### Presentation

- grid of partner cards
- cards should feel editorial and restrained, not logo-wall clutter
- no fake logos required in this iteration; text-based cards are sufficient

### Data Strategy

Keep the data in a small mocked in-repo structure close to the homepage implementation so it can be replaced later without changing the section layout.

## Localization

Add English and Simplified Chinese copy for:

- homepage login CTA
- company section eyebrow, title, description, and stats
- partner section eyebrow, title, description, and card content

The new homepage strings should stay inside `public.home` so the feature remains grouped with the existing public landing page copy.

## Visual Design Guidance

Follow `DESIGN.md` closely:

- keep the hero dark and immersive
- keep informational sections on `#f5f5f7` or white-like surfaces
- reserve blue for interactive elements
- keep headline tracking tight and spacing generous
- use restrained card shadows rather than borders

For the new informational blocks, prefer alternating light/dark rhythm only if it helps section separation. Avoid introducing gradients, extra accent colors, or decorative illustrations that conflict with the current Apple-inspired direction.

## Testing Strategy

### Component Coverage

Add a homepage component test that proves:

- the verify CTA still renders
- the sign-in CTA links to `/admin/login`
- the mocked company section renders
- the mocked partner section renders at least one partner card

### Regression Coverage

Run the focused homepage test first, then run lint and the full test suite if the targeted test passes cleanly.

## Implementation Notes

- Keep the change small and local to the public homepage path
- Prefer extending the existing homepage component instead of introducing unnecessary new abstraction layers
- If the new mocked data makes `LookupHero` too dense, extract a small public homepage section component only after the failing test exists

## Design Governance

- `DESIGN.md` remains the primary visual reference
- Certificate lookup remains the primary homepage action
- The new company and partner sections are informative support content, not competing hero modules
