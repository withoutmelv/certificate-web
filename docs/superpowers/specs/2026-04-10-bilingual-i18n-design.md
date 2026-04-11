# Bilingual Internationalization Design

Date: 2026-04-10

## Summary

Add full bilingual frontend support for English and Simplified Chinese across both the public certificate verification flows and the admin management interface.

The chosen approach is a lightweight in-repo i18n layer with:

- URL structure unchanged
- locale detection based on cookie first, browser language second
- server-resolved locale for first render correctness
- shared message dictionaries for all public and admin UI text

## Goals

- Support English and Simplified Chinese across all visible frontend UI
- Keep all existing URLs unchanged
- Default language should follow browser language on first visit
- Persist manual language choice in a cookie
- Render the correct language on first paint without client-only flicker
- Keep the implementation small and understandable inside the current Next.js codebase

## Non-Goals

- Locale-prefixed routing such as `/en/...` or `/zh/...`
- More than two languages
- Separate localization workflow tooling or external translation platforms
- Currency, timezone, or region-specific formatting beyond language selection

## Scope

### Included

- Public homepage, verification flow, result page, and not-found state
- Admin login, dashboard, certificate list, certificate form, and settings pages
- Shared labels, buttons, statuses, empty states, and inline error messages
- Language switcher UI in both public and admin shells
- `html lang` attribute aligned with current locale

### Excluded

- Database content translation for certificate holder names, issuers, or certificate type names
- Translating user-entered data
- PDF/document generation

## Locale Resolution Strategy

### Priority Order

Resolve locale in this order:

1. `locale` cookie
2. Browser `Accept-Language`
3. Fallback to `en`

### Supported Locales

- `en`
- `zh`

Browser languages such as `zh-CN`, `zh-Hans`, or `zh-TW` should all map to `zh` for V1.

### Persistence

- Manual language changes should overwrite the `locale` cookie
- The cookie should apply to the whole site
- The current path and query string should be preserved when switching

## Architecture

### Server-Side Locale Resolution

Add a small i18n utility layer under `src/lib/i18n/`:

- `types.ts`
  - locale and message shape types
- `resolve-locale.ts`
  - resolves the current locale from cookies and request headers
- `messages/en.ts`
  - English dictionary
- `messages/zh.ts`
  - Chinese dictionary
- `index.ts`
  - exports helpers to load dictionaries

Server components should call this layer directly so the initial render is already in the correct language.

### Client-Side Consumption

Client components should not read cookies or browser language directly.

Instead:

- server parents resolve locale and messages
- a small provider or explicit message props supply localized strings to client components
- client-only components use already-resolved locale data

This keeps locale resolution centralized and avoids spreading environment logic across forms and controls.

### Shell Integration

- Public shell adds a language switcher near the site wordmark
- Admin shell adds a language switcher alongside navigation controls
- Admin shell also updates sign-out labels and navigation labels through the same message source

## Dictionary Organization

Use message grouping by product area instead of one flat file:

- `shared`
  - generic buttons, statuses, common labels
- `public`
  - homepage, lookup, result page, not-found
- `admin`
  - login, dashboard, certificates list, certificate form, settings
- `meta`
  - page titles and descriptions where needed

This keeps the dictionary aligned with the app’s current structure and prevents the file from becoming unmaintainable as the admin UI grows.

## Routing And URL Behavior

- Keep `/`, `/verify`, `/certificate/[certificateNo]`, and all `/admin/*` routes unchanged
- Do not introduce `[locale]` route segments
- The switcher should round-trip the user back to the same path after changing locale

## UI Behavior

### Default Language

- First visit follows browser language
- If browser language is Chinese, render Chinese
- Otherwise render English

### Manual Switch

- Switching language updates the cookie immediately
- Current route is preserved
- Current query parameters are preserved

### Status Labels

Translate derived display statuses consistently in both public and admin UIs:

- valid
- expired
- revoked
- suspended

The internal status values remain unchanged in code and database.

## Metadata

At minimum:

- set `<html lang>` to `en` or `zh`
- update root metadata title/description to be locale-aware if practical within the current layout structure

If metadata localization creates disproportionate complexity, visible UI translation takes priority for this iteration.

## Error Handling

### Locale Resolution

- Invalid or unsupported locale cookie values should fall back safely to browser detection or English
- Missing headers should not fail the request

### Translation Lookups

- Dictionary access should be type-safe where possible
- Missing message keys should fail in development rather than silently producing broken UI

## Testing Strategy

### Unit Tests

- locale resolution from cookie
- locale resolution from `Accept-Language`
- fallback to English

### Component Tests

- key public and admin components render English strings
- key public and admin components render Chinese strings
- language switcher renders both choices

### End-to-End Tests

- first visit renders Chinese when browser locale is Chinese
- manual language switch persists across navigation
- existing public lookup flow still works in both languages

## Implementation Sequence

1. Add i18n types, dictionaries, and locale resolution helpers
2. Add switcher UI and cookie update flow
3. Localize public shell and public verification pages
4. Localize admin shell, login, dashboard, and certificates flows
5. Localize settings and shared error states
6. Add tests for locale resolution and bilingual rendering
7. Run full regression verification

## Design Governance

- Existing visual direction still follows the root `DESIGN.md`
- Internationalization should not change the project’s visual identity
- Chinese and English layouts should preserve the same visual hierarchy, spacing rhythm, and component treatment as far as practical
