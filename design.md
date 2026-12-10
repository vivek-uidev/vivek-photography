# Lundani Studio — Website Design Specification

> **Purpose:** Visual reconstruction reference for an AI coding agent implementing the Lundani Studio photography website in semantic HTML, CSS and JavaScript.
>
> **Reference set:** User-supplied full-page desktop screenshots of `/about` and `/services` (captured 10 Dec 2026), plus the publicly accessible website pages reviewed on 10 Dec 2026.
>
> **Accuracy note:** Measurements below are estimates from screenshots, not source CSS values. Colour values are sampled/visually estimated from raster captures. The live Framer site exposes page content and navigation, but not its original design tokens, component source, exact font files, animation curves or breakpoint definitions. Treat inferred values as reconstruction targets, not verified implementation facts.

---

## 1. Design direction and visual identity

Lundani Studio uses a restrained editorial-photography aesthetic:

- Minimal, white-first canvas with very little decorative UI.
- High-contrast, narrow/condensed serif display typography for headlines and section titles.
- Very small, quiet sans-serif supporting copy and navigation.
- Large cinematic photography used as the primary visual element.
- Asymmetric editorial composition: text and images sit in deliberately offset columns rather than a conventional centered card grid.
- Thin grey dividers, generous whitespace and almost no visible borders.
- Muted, neutral interface colours let colourful photography supply most of the visual character.
- CTAs are understated text links rather than prominent filled buttons, except for the large closing/footer invitation.

The page should feel like a printed fashion or photography journal translated into a responsive website. Avoid adding gradients, rounded cards, shadows, icon-heavy UI, bright brand colours or generic SaaS layouts.

### Visual hierarchy

1. Photography and large serif headlines.
2. Section titles and service names.
3. Short explanatory paragraphs.
4. Tiny metadata, labels, pricing and navigation.
5. Hairline separators and small directional symbols.

---

## 2. Site map and page inventory

The public website navigation exposes these top-level pages:

| Route | Page | Visible structure |
|---|---|---|
| `/` | Home | Brand/header, editorial headline, studio description, featured project/image sequence, social links and closing CTA |
| `/about` | About | Two-part headline, wide hero image, studio introduction, supporting copy/image composition, team heading and six-person portrait grid |
| `/services` | Services | Headline and intro, wide photographic banner, four service rows with descriptions/pricing/booking links/images |
| `/contact` | Contact | Large contact headline, introductory paragraph, contact information, image and enquiry form |
| `/works` and `/works/[slug]` | Work / project detail | Work navigation and CMS-style project detail routes; public project examples include Ascent Beauty and Glamore Scents |

**Evidence boundary:** The supplied screenshots visually document About and Services in detail. Home and Contact were inspected through their public text/navigation structure. Individual Work project detail pages are available publicly, but a full-page visual capture of every Work page was not supplied. Do not assume unobserved page-specific animations or exact layout dimensions.

### Shared site-wide shell

- White page background.
- Compact top navigation, repeated across pages.
- Brand wordmark aligned toward the left edge of the central content area.
- Four small navigation links aligned right: Works, About, Services, Contact.
- Repeated footer with site navigation, social destinations and a large “Let's Capture your Story” contact invitation.
- The public Framer page contains a Framer/template promotional badge in the captured browser output. This is platform/template chrome, not part of the core studio design; omit it in a clean recreation unless deliberately reproducing the hosted template preview.

---

## 3. Colour system

The interface is almost monochrome. Photography contains the majority of saturated colours.

### Recommended reconstruction palette

| Token | HEX | Usage | Confidence |
|---|---|---|---|
| `--color-page` | `#FFFFFF` | Main page and section background | High |
| `--color-text` | `#171717` | Main headlines and body copy | Medium |
| `--color-text-muted` | `#555555` | Secondary text and descriptions | Medium |
| `--color-text-faint` | `#777777` | Tiny metadata, understated labels | Low |
| `--color-divider` | `#D5D5D5` | Service-row separators | Medium |
| `--color-image-neutral` | `#C6C6C4` | Approximate neutral image backdrop, not a UI fill | Low |
| `--color-black` | `#000000` | Tiny arrow/aperture mark and strongest text | High |

The screenshots are predominantly pure white (`#FFFFFF`) with black/dark text and very light grey rules. Do not introduce a beige background unless a specific source image naturally contains it.

### Colour behaviour

- No obvious coloured button fills.
- No visible gradients.
- No strong panel backgrounds.
- No coloured active-navigation pill.
- Photography is allowed to introduce warm skin tones, greens, floral pinks, event lighting and product colours.
- Keep the UI colour palette neutral even when image content is colourful.

---

## 4. Typography

### Display typography

The reference uses an elegant, high-contrast serif with narrow proportions and a fashion-editorial character. Headings appear tall and relatively condensed.

A likely close match is **Instrument Serif** (the template directory describes the typography as Instrument Serif for headings/body). Treat the exact font as unverified from screenshots. Confirm the actual font file if available before final implementation.

Suggested fallback stack:

```css
font-family: "Instrument Serif", "Bodoni MT", "Didot", Georgia, serif;
```

Use regular weight. Avoid bold display headings.

### Supporting typography

Supporting copy and navigation use a very small, neutral sans-serif. Public design references identify Manrope/Inter in some catalog metadata, but the exact pairing is not proven by the supplied captures. A practical reconstruction stack is:

```css
font-family: "Inter", "Manrope", Arial, sans-serif;
```

Use regular weights and tight line-height. Avoid oversized body copy.

### Approximate desktop type scale

| Role | Approx. size | Weight | Line-height | Notes |
|---|---:|---:|---:|---|
| Main page headline | 30–36 px | 400 | 1.05–1.15 | Two-line editorial headings |
| Hero overlay headline | 27–32 px | 400 | 1.05–1.15 | White text over image |
| Section heading | 23–28 px | 400 | 1.05–1.2 | e.g. “Our Team” |
| Service title | 25–30 px | 400 | 1.05–1.15 | Two lines |
| Intro/lead paragraph | 17–20 px | 400 | 1.25–1.4 | Larger serif copy |
| Body description | 8–11 px | 400 | 1.25–1.4 | Small sans-serif |
| Price / CTA / labels | 8–10 px | 400 | 1.2–1.4 | Quiet metadata |
| Header navigation | 7–9 px | 400 | 1.0–1.2 | Small uppercase or compact labels |
| Footer links | 9–11 px | 400 | 1.4–1.6 | Serif-like appearance in screenshot |

The screenshot source is 1567–1718 px wide, so the displayed font sizes above are estimates in CSS pixels at a desktop viewport, not measurements of source font declarations. Preserve the strong difference between large serif titles and tiny sans-serif supporting copy.

### Typography rules

- Headlines wrap intentionally into short lines.
- Use sentence case, not all-caps display headings.
- Navigation labels are compact and visually secondary.
- Supporting paragraphs should remain narrow; do not stretch them across the full content width.
- Use letter spacing sparingly. Some project headings appear widely tracked in extracted text, but this may be a text extraction artefact or visual treatment on detail pages.

---

## 5. Global layout and spacing

### Desktop content frame

The supplied pages have wide white margins and a central content area. The Services screenshot is 1718 × 2048 px; its main content appears approximately 970–1000 px wide, centered. The About screenshot is 1567 × 2048 px; its main content appears around 900–1000 px wide, with some full-bleed image bands.

Recommended implementation:

```css
:root {
  --content-width: 1000px;
  --page-gutter: 24px;
  --section-space: 72px;
  --section-space-large: 104px;
  --grid-gap: 12px;
  --hairline: 1px;
}
.container {
  width: min(var(--content-width), calc(100% - 2 * var(--page-gutter)));
  margin-inline: auto;
}
```

### Spacing rhythm

| Element | Approx. spacing |
|---|---:|
| Header top padding | 10–16 px |
| Header horizontal inset | 0 within content frame |
| Header to page headline | 60–75 px |
| Headline to hero image | 24–36 px |
| Hero image to next section | 24–32 px |
| Between major content sections | 72–110 px |
| Service row vertical padding | 26–34 px |
| Service-row separator | 1 px |
| Image-to-copy gap | 18–30 px |
| Footer top margin | 80–110 px |
| Footer bottom padding | 55–75 px |

Spacing is intentionally uneven. Use alignment and whitespace to create rhythm rather than forcing every section into identical cards.

---

## 6. Header and navigation

### Structure

A minimal horizontal header appears at the top of all inspected pages.

- Left: small “LUNDANI STUDIO” wordmark.
- Right: four links in a single compact row: WORKS, ABOUT, SERVICES, CONTACT.
- No visible large logo graphic.
- No large navigation container, background panel, border or button treatment.
- The header sits within the same central max-width frame as the main content.

### Approximate dimensions

- Header height: 28–40 px.
- Top offset: 8–14 px.
- Wordmark: approximately 9–11 px.
- Navigation: approximately 7–9 px.
- Link gaps: approximately 12–18 px.
- Align vertically around the text baseline/center.

### Behaviour

- Links navigate to their corresponding page routes.
- Keep the header visually quiet and consistent across routes.
- No mobile menu state is visible in the supplied desktop screenshots. On narrow screens, collapse navigation to a compact menu control only if required by the responsive layout; this is an implementation inference, not a verified source behaviour.
- No active-page indicator is clearly visible in the supplied captures.

---

## 7. About page (`/about`)

### 7.1 Intro headline block

The top content starts well below the header and is left-aligned within the central frame.

- Main headline: “We Dont just / Capture Pictures” (preserve exact visible copy only if reproducing the reference; punctuation is not shown).
- Two lines, large black serif.
- Narrow text width, around 300–420 px.
- Substantial blank space around the headline.
- The block is not centered across the viewport.

### 7.2 Full-width hero image band

- A wide landscape image spans the full viewport width.
- Image features a female portrait in an outdoor garden setting, centered slightly right of the viewport midpoint.
- Green foliage enters from the left; bright pink flowers/umbrellas or floral elements appear to the right.
- Image is cropped edge-to-edge with no visible rounded corners.
- Approximate displayed height in screenshot: 270–300 px at 1567 px viewport width.
- Use `object-fit: cover` and carefully tuned `object-position` to preserve the portrait's face and surrounding environmental details.
- A white serif overlay phrase, “We Preserve / Memories”, sits over the lower-right/center-right portion of the image.
- Overlay is positioned independently of the image crop; keep adequate contrast with a subtle darkened image treatment only if needed. No visible text panel.

### 7.3 Lead statement

Below the hero, a short editorial statement sits left in the content frame:

> “We’re a studio shaped by light, detail, and story—focused on creating photography that feels intentional and refined.”

- Large serif copy, around 17–20 px.
- Width around 390–450 px.
- Three to four short lines.
- Top spacing around 24–32 px from the hero band.

### 7.4 Studio description + supporting image

This section uses an asymmetric two-column arrangement.

- Left column: two short, dense paragraphs in tiny sans-serif text.
- Right column: portrait-oriented image of a woman in a flower garden, wearing a translucent/colourful head covering.
- The image is approximately 170–190 px wide and 210–230 px tall in the supplied desktop capture.
- Text block is narrow and visually small; avoid turning it into a large conventional body paragraph.
- Large whitespace separates this block from the lead statement and team section.
- At desktop, align the image to the right of the copy, with a broad horizontal gap.
- On mobile, stack the copy and image vertically.

The visible copy describes the studio's technical precision, refined creative approach, retouching, portraits, product imagery, editorial work and commercial campaigns.

### 7.5 Team section

- Section title “Our Team” appears in large serif at the left of the section.
- A short supporting sentence sits separately toward the right.
- Team portraits are arranged in an asymmetric six-image composition, not a uniform six-card component.
- First row: three portraits aligned across the right/center portion of the content area.
- Second row: three portraits with deliberately offset positions and generous gaps; the left and center/right positions do not simply repeat a standard three-column grid.
- Portraits are rectangular, portrait orientation, with square or near-square corners and no visible borders or shadows.
- Approximate image dimensions in the screenshot: 125–185 px wide and 150–190 px tall depending on source crop and display scale.
- Use consistent crop ratios and a mix of head-and-shoulder and three-quarter/full-body portraits.
- Do not add names, role labels or card backgrounds unless they are visible in a later responsive state. Public page text identifies six team members, but the supplied screenshot itself primarily shows the portrait grid.

### 7.6 About footer

Use the global footer described in Section 13.

---

## 8. Services page (`/services`)

### 8.1 Intro heading

- Large two-line serif headline: “What We Bring / to the Frame”.
- Left-aligned within the central content frame.
- A short sans-serif introduction sits on the right side of the same upper region:
  “We create striking images for every project, blending creativity and precision in every shot.”
- Large blank area between the top header and headline.
- Headline around 30–36 px; intro around 8–10 px.
- This creates a two-column editorial intro, not a centered title block.

### 8.2 Wide hero/banner image

- Full-bleed horizontal photograph directly below the intro.
- Approximate height: 280–300 px in the supplied screenshot.
- Shows two people in a bright creative studio/interior. A woman occupies the right foreground; a man is farther back toward the left.
- Warm natural window light, strong sunlight and interior shadows.
- Edge-to-edge image, no border, no rounded corners.
- Use `object-fit: cover`; tune `object-position` to keep the foreground face in the right third and the second person visible left of center.

### 8.3 Service list layout

The four services are presented as large horizontal editorial rows. Each row is separated by a thin grey line. There are no enclosing cards.

**Desktop row columns:**

1. Service title at left, in large serif.
2. Description and booking link in the middle.
3. Starting price in a small text line near the middle column.
4. One or two service images aligned at the right.

The title column is visually prominent and occupies roughly 25–30% of the row width. The description/price/CTA occupy the middle. Images occupy the final 25–30%.

Approximate row dimensions:

- Main list width: 970–1000 px.
- Row height: 135–155 px.
- Vertical padding: 24–30 px.
- Divider: 1 px, light grey.
- Service title: 25–30 px serif, usually two lines.
- Description and price: 8–10 px sans-serif.
- CTA: 8–10 px, black text with a small directional/turn arrow glyph.
- Image height: approximately 130–150 px.
- Image widths: one image around 105–125 px; paired images together around 210–230 px with a narrow 4–6 px gap.

### 8.4 Service row content

#### Wedding Photography

- Title: “Wedding / Photography”.
- Description: genuine moments, emotions and details; a timeless and elegant story of the day.
- Price line: “Starting from $20,000.”
- CTA: “Book Now” with a small arrow/turn symbol.
- One vertical wedding photograph, showing a couple in a church/ceremonial interior.

#### Event Photography

- Title: “Event / Photography”.
- Description: documentary-style coverage of key moments, atmosphere and energy.
- Price line: “Starting from $20,000.”
- CTA: “Book Now”.
- Two adjacent vertical event photographs with colourful stage/event lighting and energetic crowd/performer imagery.

#### Portrait Photography

- Title: “Portrait / Photography”.
- Description: personal and professional portraits focused on expression, light and authenticity.
- Price line: “Starting from $1,500.”
- CTA: “Book Now”.
- One vertical editorial portrait partially framed by white flowers/foliage.

#### Product Photography

- Title: “Product / Photography”.
- Description: product visuals highlighting form, texture and detail for e-commerce, campaigns and social media.
- Price line: “Starting from $1,500.”
- CTA: “Book Now”.
- Two adjacent product photographs: close-up beauty/fragrance bottle on skin and a hand holding a bottle against a light background.

**Important:** These prices are the values displayed on the public template, not recommended real-world prices. Preserve them only when recreating the reference content.

### 8.5 Service row responsive behaviour

The desktop layout depends on four columns and may become cramped on mobile. A reasonable responsive adaptation is:

- Tablet: keep title and copy in two columns; place images as a compact right-aligned image group.
- Mobile: stack each row. Show service title first, description and price next, CTA after the text, then image(s). Keep the divider between services.
- Keep images at a useful width; avoid shrinking them to tiny thumbnails.
- Maintain the editorial typography hierarchy and whitespace.

These breakpoints and exact mobile ordering are inferred because only desktop screenshots were supplied.

---

## 9. Home page (`/`)

The public home page contains the following visible content and sequence:

1. Shared header.
2. Main headline: “Photography for Modern Stories”.
3. Short studio description: clean, high-quality studio photography, professional lighting, sharp detail, brands, portraits and commercial projects.
4. Featured work/image sequence with six named projects:
   - In the Garden
   - Mr & Mrs
   - Ascent Beauty
   - Black and White
   - Glamore Scents
   - The Waters
5. Repeated project links/images appear in the page structure, consistent with a horizontal image strip or duplicated track for continuous movement.
6. Footer navigation, social links and “Let's Capture your Story” CTA.

A third-party template description characterizes the home layout as a light, minimal design with a horizontal scrolling strip of six photographs, a three-column region, a button and social links. Treat the exact motion and image dimensions as approximate until visually inspected in a browser.

### Home-page reconstruction notes

- Lead with typography and imagery, not a large UI card.
- Project names should be associated with their image and link to the corresponding `/works/[slug]` page.
- If recreating a moving/looping gallery, duplicate the image sequence for seamless looping and pause or reduce movement for reduced-motion users.
- Avoid adding filters or category chips unless found in the actual page.

---

## 10. Work index and project detail pages

### Known project routes

Publicly discoverable project examples include:

- `/works/ascent-beauty`
- `/works/glamore-scents`

The homepage lists six projects, so the Work collection should be modelled as CMS-like reusable project data rather than hard-coded independent pages.

### Known project detail content patterns

**Ascent Beauty**
- Project/client: Ascent Beauty
- Year: 2026
- Location: Miami, Florida
- Description focuses on makeup artistry, skin texture, close compositions, precision, tone and refined beauty-brand visuals.

**Glamore Scents**
- Project/client: Trade Kings
- Year: 2025
- Location: Dubai
- Description focuses on fragrance product imagery, texture, reflections, detail and a clean luxurious feel.

### Reusable project detail structure (content-backed)

- Shared header.
- Large project title.
- Compact metadata labels/values (Client, Year, Location).
- Short project description.
- Large project imagery/gallery.
- Shared footer.

The exact project-detail image grid, image ratios, and transitions were not established by the supplied About/Services screenshots. Use the live project page as the authority if implementing that page at pixel-level fidelity.

---

## 11. Contact page (`/contact`)

The public Contact page includes:

- Large serif headline: “Your Story Starts Here”.
- Intro paragraph inviting questions and project enquiries.
- Contact information groups:
  - Email
  - Phone
  - Address
- A supporting image.
- Enquiry form with:
  - Name
  - Email
  - Phone
  - Budget
  - Service selector
  - Message
  - Submit action
- Shared footer.

Publicly visible template content includes an email address, phone number and New York address. These are template data, not universal design tokens. Replace with the correct studio's contact details in a real implementation.

### Form visual direction

The supplied screenshots do not show the form styling in detail. Keep the form consistent with the site's minimalist system:

- White background.
- Small sans-serif field labels.
- Thin, neutral borders or bottom rules.
- No bright filled input backgrounds.
- Compact, restrained submit treatment.
- Clear focus state for keyboard accessibility.
- Native select/textarea behaviour may be styled to match the neutral visual language.

Do not invent exact field heights, border radii or validation states without a direct visual reference.

---

## 12. Image art direction and media treatment

Photography is the primary brand asset. It should not look like generic stock thumbnails placed in a template.

### Image characteristics

- Editorial fashion/portrait sensibility.
- Natural or controlled studio lighting.
- Strong subject separation and intentional composition.
- Close-up portraits, environmental portraits, events, weddings and product imagery.
- A mix of warm and cool colour temperatures, but neutral UI around them.
- Subjects are often placed off-centre to allow text or whitespace.
- Vertical images dominate service and team modules.
- Wide landscape images are used as full-bleed section banners.

### Image rules

- Use `object-fit: cover` for fixed-ratio image frames.
- Set per-image `object-position`; do not assume center crop always works.
- Do not apply rounded corners or drop shadows.
- Keep image gaps small in paired image groups.
- Use high-resolution sources and serve responsive variants.
- Use descriptive alt text for meaningful images.
- Lazy-load below-the-fold images; prioritize the first hero image.

### Suggested ratios

| Image role | Approximate ratio |
|---|---|
| Full-width hero/banner | 16:4 to 16:5 |
| About supporting portrait | 3:4 |
| Team portraits | 3:4 or 4:5 |
| Service single image | 3:4 |
| Service paired images | 3:4 each |
| Work gallery | Content-dependent; likely mixed landscape and portrait |

---

## 13. Footer

The footer is spacious and divided into three visual groups across the central content width.

### Left group: site links

- Works
- About
- Services
- Contact

### Middle group: social links

- Instagram
- TikTok
- Pinterest

### Right group: closing CTA

- Large serif text split over two lines: “Let's Capture / your Story”.
- Small circular aperture/shutter-like mark to the right of the CTA.
- CTA links to Contact.

### Footer styling

- White background, no enclosing panel.
- Large top margin after the final page section.
- Three-column desktop composition.
- Link lists use small text with relaxed vertical rhythm.
- CTA is the largest footer element.
- Aperture icon is black, compact and circular.
- No visible social icon buttons; social destinations appear as text links.
- On mobile, stack the three groups vertically or use two columns for the link lists followed by the CTA.

Approximate desktop footer top spacing: 80–110 px after the previous content. Bottom padding: 55–75 px.

---

## 14. Buttons, links and iconography

### Booking links

- Service rows use “Book Now”.
- Link is visually plain, not a filled button.
- A small directional arrow/turn glyph precedes the label.
- Use a compact inline flex arrangement with 6–9 px gap.
- Entire link should be clickable, with a generous invisible hit area for accessibility.

### Footer CTA

- Large serif text functions as the main closing action.
- Small aperture/shutter icon sits to its right.
- Keep the icon black, minimal and approximately 20–26 px on desktop.
- Do not replace with a generic arrow-in-circle button.

### Icon style

- Minimal black glyphs only.
- No icon library is visually required beyond the tiny arrow and aperture mark.
- Use an SVG aperture symbol or CSS/SVG custom mark if reproducing the shutter graphic.

---

## 15. Animation, hover and interaction

### What is known

The template's public description advertises smooth scroll animations and Framer interactions. The home page structure includes repeated project image entries, suggesting a scrolling/looping image strip. The supplied static screenshots cannot establish exact timing, easing, hover transitions or reveal distances.

### Conservative reconstruction targets (inferred)

- Section reveal: subtle opacity/vertical movement on scroll, if matching the live preview.
- Image strip: horizontal movement or marquee-style loop on the Home page, if confirmed in browser.
- Link hover: small opacity or underline change; keep it subtle.
- Image hover: a restrained scale or opacity shift only if observed on the live site.
- Service booking links: slight opacity/arrow movement may be used, but avoid dramatic button animation.
- Navigation: simple text colour/opacity transition.

Suggested motion tokens, only as implementation defaults:

```css
:root {
  --motion-fast: 160ms;
  --motion-standard: 280ms;
  --motion-slow: 600ms;
  --ease-editorial: cubic-bezier(.22, 1, .36, 1);
}
```

Use `prefers-reduced-motion: reduce` to disable non-essential movement. Do not make important content dependent on animation.

---

## 16. Responsive behaviour

### Verified vs inferred

The template is publicly described as fully responsive. The supplied visual evidence is desktop-only, so exact breakpoints, mobile navigation and mobile section ordering are not directly verified.

### Suggested responsive system

| Range | Layout target |
|---|---|
| Large desktop | 1200 px and above; centered ~1000 px content frame; full-bleed hero images |
| Desktop/laptop | 900–1199 px; retain editorial columns with narrower gutters |
| Tablet | 600–899 px; reduce content width and gaps; simplify asymmetric grids |
| Mobile | Below 600 px; single-column sections, stacked service rows, compact header |

### Mobile rules

- Use 18–22 px page gutters.
- Header: wordmark left and compact menu control right if all links do not fit.
- Headline: approximately 30–34 px, with intentional line breaks.
- Hero image: keep full viewport width; reduce height while protecting the subject's face.
- About copy/image composition: stack vertically; preserve the image's portrait ratio.
- Team gallery: use a two-column grid with consistent gaps; do not preserve large desktop offsets if they cause awkward empty space.
- Services: stack each service row with title, description, price, CTA and image group.
- Footer: stack groups; make the CTA prominent but not oversized.
- Prevent horizontal overflow from any moving image strip.
- Ensure form controls are full-width and comfortable to tap.

### Responsive image handling

Use `srcset`/`sizes` or `<picture>` so full-width hero images are not downloaded at desktop dimensions on mobile. Keep subject-specific focal points with media-query-specific `object-position` when needed.

---

## 17. Reusable UI components and patterns

Implement these as reusable components or partials:

| Component | Responsibility | Reuse |
|---|---|---|
| `SiteHeader` | Wordmark and primary navigation | All pages |
| `PageIntro` | Large serif title with optional right-side intro copy | Services and other editorial pages |
| `FullBleedHero` | Full-width photographic banner, optional text overlay | About, Services |
| `EditorialTextBlock` | Large lead statement or compact body copy | About, Home, Contact |
| `ImageTextSplit` | Asymmetric text and image composition | About, Contact |
| `ServiceRow` | Title, description, price, booking link and image group | Services |
| `ServiceImageGroup` | One or two tightly spaced service images | Services |
| `TeamGallery` | Asymmetric six-portrait grid | About |
| `ProjectTicker` | Repeating horizontal featured-work strip | Home, if verified |
| `ProjectCard` | Project image, title and route | Home / Works |
| `ProjectMetadata` | Client, year and location | Work detail |
| `ProjectGallery` | Responsive project image sequence | Work detail |
| `ContactDetails` | Email, phone and address | Contact |
| `ContactForm` | Enquiry fields and submit state | Contact |
| `SiteFooter` | Three-column links, socials and closing CTA | All pages |
| `ApertureMark` | Small shutter icon | Footer CTA |

### Design patterns to preserve

1. Editorial two-column introductions.
2. Full-bleed horizontal photography bands.
3. Large serif display type paired with very small sans-serif descriptions.
4. Asymmetric image/text alignment.
5. Hairline separators between service rows.
6. Image-first presentation with no visible card chrome.
7. Repeated shared header and footer.
8. CTA language based on capturing a story, not generic “Get Started” SaaS language.

---

## 18. Suggested CSS design tokens

The following is a practical starting point for recreating the screenshots. Values are approximate and should be tuned against the reference.

```css
:root {
  /* Colours */
  --color-page: #FFFFFF;
  --color-ink: #171717;
  --color-ink-soft: #555555;
  --color-ink-muted: #777777;
  --color-line: #D5D5D5;
  --color-black: #000000;

  /* Fonts */
  --font-display: "Instrument Serif", "Bodoni MT", "Didot", Georgia, serif;
  --font-body: "Inter", "Manrope", Arial, sans-serif;

  /* Type */
  --text-nav: 8px;
  --text-meta: 9px;
  --text-body-small: 10px;
  --text-lead: 19px;
  --text-section: 26px;
  --text-display: 34px;

  /* Layout */
  --content-width: 1000px;
  --page-gutter: 24px;
  --header-height: 36px;
  --section-gap: 80px;
  --section-gap-large: 104px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 80px;
  --space-10: 104px;

  /* Borders and motion */
  --line-width: 1px;
  --motion-fast: 160ms;
  --motion-standard: 280ms;
  --motion-slow: 600ms;
  --ease-editorial: cubic-bezier(.22, 1, .36, 1);
}
```

---

## 19. Implementation guidance for close visual matching

1. Build the global max-width frame and full-bleed image bands first.
2. Load the closest available serif and sans-serif fonts before tuning spacing; typography strongly affects line breaks and vertical rhythm.
3. Recreate the desktop About and Services layouts at the supplied screenshot dimensions before adding responsive rules.
4. Use actual photography with matching subject placement and crop. Image composition is a major part of perceived fidelity.
5. Keep text widths constrained and preserve intentional blank space.
6. Avoid cards, shadows, large radii, bright buttons and unnecessary decoration.
7. Implement the shared header/footer once and reuse them across routes.
8. Model services and projects as data-driven arrays so each row/project uses the same component structure.
9. Add responsive behaviour only after desktop geometry is stable.
10. Test keyboard focus, alt text, form labels, reduced motion and mobile overflow without changing the visual direction.

### Suggested content/data models

- **Service:** `title`, `description`, `startingPrice`, `bookingHref`, `images[]`.
- **Project:** `slug`, `title`, `client`, `year`, `location`, `description`, `coverImage`, `gallery[]`.
- **Team member:** `name`, `role`, `portrait`, `profileHref`.
- **Navigation item:** `label`, `href`.

---

## 20. Evidence and confidence register

| Detail | Basis | Confidence |
|---|---|---|
| White background and monochrome UI | Both supplied full-page screenshots | High |
| Large editorial serif headlines | Both supplied screenshots | High |
| Small supporting sans-serif copy | Both supplied screenshots | High |
| Central content frame and full-bleed hero images | Both supplied screenshots | High |
| About page section sequence and six-person portrait layout | Supplied About screenshot and public About page text | High |
| Four Services rows and their content | Supplied Services screenshot and public Services page | High |
| Header labels and shared footer links | Screenshots and public site navigation | High |
| Home page six featured project names | Public Home page | High |
| Contact page form fields and contact blocks | Public Contact page | High |
| Work project metadata | Public project detail pages | High |
| Exact HEX values beyond white/black | Estimated from screenshot pixels | Medium/Low |
| Exact font family and weights | Visual match plus third-party template metadata | Medium |
| Exact spacing, widths and font sizes | Estimated from screenshot dimensions | Medium |
| Exact animations, easing and hover states | Template feature description; not directly verified | Low |
| Exact mobile breakpoints and mobile layout | Template is described as responsive; no supplied mobile capture | Low |

### Public references consulted

- Lundani Studio Home: https://lundanistudio.framer.website/
- About: https://lundanistudio.framer.website/about
- Services: https://lundanistudio.framer.website/services
- Contact: https://lundanistudio.framer.website/contact
- Example project: https://lundanistudio.framer.website/works/ascent-beauty
- Example project: https://lundanistudio.framer.website/works/glamore-scents
- Framer template listing: https://www.framer.com/marketplace/templates/lundani/
- Template overview: https://templens.com/framer/lundani_free_framer

---

## 21. Final reconstruction checklist

- [ ] White background and restrained monochrome interface.
- [ ] Narrow editorial serif headlines with regular weight.
- [ ] Tiny sans-serif navigation and supporting copy.
- [ ] Compact header aligned to central content frame.
- [ ] Full-width hero image bands with correct subject crop.
- [ ] About intro, asymmetric text/image split and offset team portraits.
- [ ] Four Services rows with thin separators and one/two images per row.
- [ ] Minimal “Book Now” text links with directional glyph.
- [ ] Home featured-work image sequence and project links.
- [ ] Work detail metadata and image galleries.
- [ ] Contact details and enquiry form.
- [ ] Three-part footer with social links and large closing CTA.
- [ ] Mobile stacking and no horizontal overflow.
- [ ] Reduced-motion support and accessible focus states.
- [ ] No added UI decoration that changes the original visual language.
