# Vivek Viswan — Visual Direction & Design System

> **Purpose:** Authoritative design system and implementation guide for building new pages, sections, and future expansions (such as filmmaking, destination guides, or journal stories) for **Vivek Viswan** (`vivekviswan.com`).

---

## 1. Aesthetic Direction

The website follows a **restrained, photography-first editorial aesthetic** inspired by contemporary print photography monographs and fashion journals.

### Core Principles

- **Photography leads:** Colour, emotion, and visual energy come from the photographs themselves—never from decorative UI.
- **Monochrome canvas:** Pure white (`#FFFFFF`) background, deep charcoal ink (`#171717`), and hairline grey dividers (`#D5D5D5`).
- **Typographic contrast:** Large, regular-weight editorial serif headings paired with compact, quiet sans-serif body copy and uppercase metadata.
- **Asymmetric editorial rhythm:** Offset columns, narrow text measures, and generous whitespace instead of uniform card grids.
- **Understated interactions:** Minimal text links with directional arrows (`↳`, `→`, `↗`) rather than filled buttons.

### Strictly Avoid

- Rounded corners (`border-radius` must remain `0`)
- Drop shadows, glassmorphism, or gradients on UI elements
- Coloured button fills, badges, or active-navigation pills
- Card borders or boxed panels around text/images
- Contact forms (all enquiries route directly to WhatsApp and Instagram)
- Bold (`700`) display headings or all-caps serif headlines

---

## 2. Colour System

Defined in `css/styles.css` under `:root`:

| Token | Value | Usage |
|---|---|---|
| `--color-page` | `#FFFFFF` | Page and section background |
| `--color-ink` | `#171717` | Primary headlines, serif statements, active text |
| `--color-ink-soft` | `#555555` | Body paragraphs, secondary links |
| `--color-ink-muted` | `#777777` | Metadata, locations, dates, quiet labels |
| `--color-line` | `#D5D5D5` | 1px hairline dividers (`hairline-t`, `hairline-b`) |
| `--color-image-neutral` | `#EAEAE8` | Placeholder background inside `.photo-frame` while images load |
| `--color-black` | `#000000` | High-contrast links, active underlines, `ApertureMark` SVG |

---

## 3. Typography

### Font Pairing

Loaded via Google Fonts on every page:

- **Display / Headings:** `"Instrument Serif", "Bodoni MT", "Didot", Georgia, serif` (`font-display`, weight `400` only)
- **Body / UI / Meta:** `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif` (`font-body`, weights `300`, `400`, `500`)

### Type Scale & Utility Classes

| Class | Font | Size | Line-Height | Usage |
|---|---|---|---|---|
| `.display-title` | Instrument Serif | `clamp(2.35rem, 4.2vw, 3.35rem)` | `1.06` | Page `<h1>` (intentional 2-line breaks) |
| `.section-title` | Instrument Serif | `clamp(1.85rem, 3vw, 2.45rem)` | `1.10` | Major section `<h2>` |
| `.service-title` | Instrument Serif | `clamp(1.75rem, 2.8vw, 2.35rem)` | `1.08` | Editorial row titles |
| `.lead-statement` | Instrument Serif | `clamp(1.35rem, 2.1vw, 1.75rem)` | `1.28` | Editorial pull-statements & intros |
| `.editorial-copy` | Inter | `13px` | `1.60` | Supporting descriptions (keep max-width `300px–540px`) |
| `.editorial-meta` | Inter | `11px` | `1.40` | Locations, years, category labels (`tracking-[0.04em]`) |

### Typography Rules

- Use **sentence case** for all serif headings; never all-caps.
- Keep body paragraphs narrow (`max-w-[320px]` to `max-w-[540px]`) so whitespace breathes around text.
- Use **one `<h1>` per page**, followed by logical `<h2>` and `<h3>` hierarchy.

---

## 4. Layout, Grid & Spacing

### Content Frame

- Central container: `.editorial-container` (`width: min(1000px, calc(100% - 2 * var(--page-gutter)))`)
- Page gutter: `24px` desktop/tablet, `20px` mobile (`<= 600px`).
- Full-bleed banners: Place outside `.editorial-container` with `w-full` edge-to-edge framing.

### Vertical Rhythm

| Pattern | Recommended Classes |
|---|---|
| Top of page intro (below header) | `pt-14 sm:pt-20 pb-10 sm:pb-16` |
| Between major sections | `pt-20 sm:pt-28` |
| Hairline editorial row padding | `py-6 sm:py-9` |
| Footer top margin | `mt-24 sm:mt-28` (handled automatically by `SiteFooter`) |

---

## 5. Photography & Media Standards

- Always wrap images in `.photo-frame` (and add `.photo-frame-interactive` when clickable for a subtle `1.025` hover scale).
- **No rounded corners, no shadows, no borders.**
- Always set `object-position` explicitly for portraits (e.g., `style="object-position: 50% 25%"`) so faces are never cropped off.
- **Performance:** Use `fetchpriority="high"` on above-the-fold hero images and `loading="lazy"` on all below-the-fold images.
- **SEO:** Every image requires descriptive, natural `alt` text mentioning subject, style, and location where relevant.

### Standard Aspect Ratios

| Role | Aspect Ratio |
|---|---|
| Full-bleed hero banner | `h-[230px] sm:h-[300px] md:h-[350px]` (`w-full`) |
| Portrait / service / series card | `aspect-[3/4]` |
| Featured editorial portrait | `aspect-[4/5]` |
| Wide / landscape gallery frame | `aspect-[16/10]` |

---

## 6. Reusable Components & Patterns

All shared chrome is mounted automatically via `js/components.js`:

- **`#site-header`**: Compact wordmark (`VIVEK VISWAN`) left, uppercase nav links right, collapsible mobile drawer below `640px`. Set `<body data-page="page-id">` so the active link underlines automatically.
- **`#site-footer`**: Three-column editorial footer (Navigate, Connect, and `Let's Frame Your Story` with the custom SVG `ApertureMark`).
- **`window.EditorialLightbox`**: Call `window.EditorialLightbox.open(itemsArray, startIndex)` on any gallery page to launch the full-screen white-canvas viewer.

### Standard Editorial Patterns for New Pages

1. **Two-Column Page Intro:** Left `md:col-span-7` with `.display-title`; right `md:col-span-5` with `.editorial-copy` (`max-w-[330px] md:ml-auto`).
2. **Full-Bleed Band with Optional Overlay:** `photo-frame w-full` + `.hero-band-scrim` + white `.font-display` text aligned right inside `.editorial-container`.
3. **Hairline List Row:** `hairline-t py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start` (Title col 1–4, Copy/CTA col 5–8, Vertical image(s) col 9–12).
4. **Asymmetric Split:** Narrow copy column (`md:col-span-5`) paired with an offset vertical portrait (`md:col-span-4 md:col-start-9` or `md:col-span-6 md:col-start-7`).

---

## 7. Links, CTAs & Conversion Rules

- **No contact forms** anywhere on the site.
- Use `.editorial-link` with a directional arrow (`↳`, `→`, or `↗`) for primary actions.
- **WhatsApp links:** Add `data-wa-link` and an optional `data-wa-message="..."` attribute on any `<a>` tag. `js/main.js` automatically builds the `https://wa.me/...` URL from `js/config.js`.
- **Instagram links:** Add `data-ig-link` on any `<a>` tag to bind it to `SITE_CONFIG.contact.instagramUrl`.

```html
<a href="#" data-wa-link data-wa-message="Hi Vivek, I'd like to discuss a filmmaking project in Kochi." class="editorial-link">
  <span class="link-arrow" aria-hidden="true">&#8627;</span>
  <span>Enquire on WhatsApp</span>
</a>
```

---

## 8. Motion & Accessibility

- **Scroll Reveal:** Add `.reveal` to below-the-fold sections; `IntersectionObserver` in `js/main.js` transitions opacity and `14px` upward lift using `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** `css/styles.css` disables animations and marquee scrolling automatically when `prefers-reduced-motion: reduce` is active.
- **Keyboard & Screen Readers:** Always include `<a href="#main-content" class="skip-link">Skip to content</a>`, `<main id="main-content">`, `aria-label` on icon/image buttons, and visible `1px solid #000` focus outlines.

---

## 9. Starter Boilerplate for Future Pages

Copy this template when adding any new page (e.g., `films.html`, `journal.html`, `destinations.html`):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Title — Vivek Viswan | Photographer in Kochi, Kerala</title>
  <meta name="description" content="Concise, natural SEO description (140–160 characters)." />
  <link rel="canonical" href="https://vivekviswan.com/your-page.html" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['"Instrument Serif"', 'Georgia', 'serif'],
            body: ['"Inter"', 'Arial', 'sans-serif']
          }
        }
      }
    };
  </script>
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body data-page="your-page-id" class="bg-white text-[#171717]">
  <a href="#main-content" class="skip-link">Skip to content</a>
  <div id="site-header"></div>

  <main id="main-content">
    <section class="pt-14 sm:pt-20 pb-12">
      <div class="editorial-container">
        <p class="editorial-meta uppercase mb-3">Section Label</p>
        <h1 class="display-title m-0">Two-Line Editorial<br>Page Headline</h1>
      </div>
    </section>
  </main>

  <div id="site-footer"></div>

  <script src="js/config.js"></script>
  <script src="js/data.js"></script>
  <script src="js/components.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

---

## 10. Scaling Checklist

When expanding the site (e.g., adding **Filmmaking**, new **Locations**, or **Journal** pages):

- [ ] Add new top-level routes to `SITE_CONFIG.navLinks` in `js/config.js` (updates header & footer everywhere).
- [ ] Add new services or categories to `SITE_DATA` in `js/data.js`.
- [ ] Add the new URL to `sitemap.xml` for search engine indexing.
- [ ] Verify zero rounded corners, zero shadows, zero contact forms, and clean mobile stacking below `600px`.
