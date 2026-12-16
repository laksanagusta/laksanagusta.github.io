# Portfolio design system

The [homepage](https://app.wonder.so/share/dika/files/01a1b3f1-27cf-7d76-85a6-1f27681006d0/branches/main/pages/01a1b3f1-27d1-782d-a62b-079a04c7390d?nodeId=f3d3bfac-500a-5db0-bc68-f4bf1491b7a5) and [engagement gallery](https://app.wonder.so/share/dika/files/01a1b3f1-27cf-7d76-85a6-1f27681006d0/branches/main/pages/01a1b3f1-27d1-782d-a62b-079a04c7390d?nodeId=4ccf58d7-2cbf-591f-acc3-c9732ae6db51) follow the Hippo file in Wonder. Keep this guide, `design-system.html` and `styles.css` in sync.

## Shared tokens

| Property | Value | Use |
| --- | --- | --- |
| Background | oklch(0.985 0 0) | Portfolio canvas |
| Ink | oklch(0.274 0.006 286.033) | Headings, quote and black handwriting |
| Body | oklch(0.552 0.016 285.938) | Supporting copy, controls and gallery heading |
| Divider | Body at 22% | Row borders, media outlines and empty days |
| Caption | #625D54 | Project description |
| Gallery | #F5F5F5 | Wall behind the photographs |
| Blue ink | #233C78 | Handwritten captions or dates |
| Print accent | #B65D43 | Pressed border and keyboard focus outline on gallery prints |
| Activity | #BFDBFE, #60A5FA, #2563EB, #1E3A8A | Increasing contribution levels |
| Body and headings | Geist Mono, 14px, 1.66667 line height | Regular copy and medium headings |
| Quote | Geist Mono, 14px/23.33px | Testimonial |
| Project caption | Geist Mono, 14px/20px | Medium title, regular description and link |
| Handwriting | Caveat, 19px semibold and 15px regular | Caption and date |

## Portfolio

At 1440px, center a 672px reading column with 120px above and below. Leave 80px between sections. Pair the name with a slash, role and employer in plain text. Leave 24px before the bio. Center the four 22px company logos vertically in the bio with 2px gaps. Keep the line height unchanged. Use the body color for section headings.

- Place a single Manrisk feature 16px below the 32px heading row. Center the 1040 × 693px stage. Round the stage by 16px and inset screenshots by 36px with 12px corners. Set the caption 12px below, aligned to the reading column.
- Space the experience heading 24px above the ruled list. Give each row 18px vertical padding and 24px between columns. On small screens group the role with the company.
- Leave 16px before the quote and 24px before its attribution. Set the quote in regular body-sized ink. Separate the author name and role by 6px. Use text only and matching 16px left and right arrows.
- Center the 53 × 7 contribution grid inside a 12px rounded border with 16px padding. Use 9px squares with 2px corners, then a total and five-step legend. The pattern and total are a snapshot from the frame. The footer shows Jakarta local time.
- At 720px or narrower use 24px gutters, 64px page padding and 56px section gaps. Use 10px stage and 6px screenshot corners. Allow captions, legend and identity to wrap.

## Engagement

At 1462 × 760px, place the 672px header 80px from the top. Include a 32px reset button and the hint “Drag photos to move them” in #6F6F6F at 40% opacity. Use ink for the hint in high contrast mode. Leave 16px before the 632px scrolling viewport. On smaller screens keep the print size and allow the header to wrap.

Arrange seven photos as 21 prints across three staggered rows on a 2072 × 951px board. Soften the viewport edges with progressive blur and a fade into the canvas. Portrait prints are 190 × 256px with 170 × 204px crops. Landscape prints are 256 × 190px with 204 × 170px crops and vertical captions on the right. Use embossed #FFFDF8 paper, a 1px #DAD6CD edge, 9px padding and a 41px caption strip. Apply a subtle inset shadow and rotate each print by up to 5 degrees.

Use the terracotta print accent for the 1px border during a press or drag and the 2px keyboard focus outline. Keep this accent local to the board. Drag prints to move them or drag the background to pan. Arrow keys pan the gallery or move a focused print by 16px. Double-click, double-tap or press Enter or Space to view the uncropped image over a 65% black backdrop. Close with Escape, the close button or a backdrop click. Reset restores the original arrangement without moving the viewport.

## Motion

Use the shared ease-out curve `cubic-bezier(0.23, 1, 0.32, 1)`. Pointer presses scale to 97% over 140ms and release in 100ms. Dialogs fade and scale from 97% over 220ms, then close in 150ms. Hover feedback requires a fine pointer.

Lift held prints to 102.5% in 120ms and settle in 160ms. Follow the pointer directly. Only the background coasts after release, slowing to rest over 240ms. Reset returns moved prints in 260ms. Grabbing a returning print takes over at its visible position.

Keyboard commands act immediately. Reduced motion retains a 100ms dialog fade, press opacity and the held shadow. Disable glide, animated resets and scale. Higher contrast and reduced transparency remove the blurred edges. Keep reading text, contribution cells and the clock stationary.

## x.ai light reference

The standalone `xai-light.html` catalog follows the live x.ai light theme inspected through Chrome on November 2, 2026. This section governs the x.ai reference and its component previews.

### Overview

The current source identifies itself as SpaceXSI. The reference embeds its XVF variable font, GeistMono variable font, symbol, and two news images. Product conversations and terminal sessions are static reconstructions. The orange developer artwork is recreated with a textured gradient. The broader source review also identified sales forms, pricing segments, category filters, marketplace search, FAQ accordions, comparison tables, and changelog timelines. Catalog copy, validation messages, pricing values, focus examples, and status badges are adapted locally.

### Colors

Canvas uses #FFFFFF and foreground uses #0A0A0A, measured directly. Muted tab text is #7D8187. The warm card #F9F8F6, secondary #F2F1EF, and divider #DEDEDB are approximate sRGB representations of the live surfaces. Use media for saturated color.

### Typography

Use XVF at weights 200–800. The desktop hero is 60/60 px, weight 450, tracking −0.6 px. Feature headings use 48/48 px, weight 500, tracking −0.48 px. Section headings use 30/36 px, weight 500. Card titles use 24/32 px, weight 500. Body copy uses 16/26 px. Actions use 14/20 px, weight 500. Code uses GeistMono at 12/24 px. The catalog introduction uses a fixed 36/44 px heading and 15/24 px supporting text. Catalog labels use 11–13 px text. Component previews preserve the source type specimens.

### Layout

The desktop shell has a maximum outer width of 1,280 px with 24 px side padding. Product cards use 12 px grid gaps. Editorial and CTA cards use 24 px gaps. The reference catalog uses a 64 px documentation header, a 208 px sticky component directory, and a main content column within a 1,480 px outer shell. The introduction is left-aligned and uses a fixed 36/44 px heading, reducing to 30/38 px on mobile. At 960 px, a jump selector replaces the sidebar. At 680 px, specimens stack into a single column. Source navigation remains inside its own preview.

### Elevation & Depth

Use warm tonal surfaces and restrained dividers. The announcement has a faint outline. Dropdowns have a light shadow. Product cards stay flat.

### Shapes

Use 6 px for menu links, 8 px for editorial media and inferred fields, 12 px for code windows, 16 px for cards, and a full pill radius for actions and language selectors.

### Components

Primary buttons have dark fill with white text. Secondary buttons have warm pale fill. Outline actions use a thin gray border. Standard buttons are 40 px tall with 10 × 18 px padding. Split actions are 36 px tall. Hover, pressed, focus, and disabled states are implemented in the HTML. The code panel supports language selection and copying. Product navigation supports expansion and Escape dismissal. Forms support invalid and successful local preview states. The dialog uses native modal behavior. The sales form combines text, email, select, radio, and textarea examples. Marketplace search combines a name query with the selected category, shows result counts, and supports an empty state and reset. Audience and billing selectors maintain single selection. Billing values are illustrative. FAQ previews use native disclosure controls. Tables scroll within their preview, and timelines use a date rail and content column.

### Do's and Don'ts

Keep this reference aligned with observed x.ai typography, geometry, and colors. Document reconstructed or inferred elements explicitly. Changes to this reference must be reflected in this section and the HTML catalog.


### Showcase organization

The x.ai catalog has five specimen groups plus a reference section.

- Foundations contains palette, typography, and space and shape.
- Navigation & actions contains site navigation, buttons, announcements, and segmented controls and filters.
- Inputs & feedback contains the enquiry form, FAQ accordion, confirmation feedback, dialogs, and warning cards.
- Cards & commerce contains KPI cards, product previews, marketplace search, pricing, editorial cards, and conversion cards.
- Content & developer contains the developer panel, comparison table, release timeline, article layout, and footer groups.

Each of the 23 specimens keeps a stable anchor ID, a title, a preview, a source link, and usage notes in a native disclosure. Only adapted or extended specimens show a provenance label. Specimens have open layouts with a 16 px title-to-preview interval, 32 px column gaps, and 48 px row gaps. Section headings use a quiet divider and 32 px separation from their examples. Component cards retain their actual 16 px radius and tonal surfaces. Catalog framing stays flat. The catalog spacing tokens are 8, 16, 24, 32, and 48 px.

### Source review coverage

The sitemap and homepage navigation exposed 298 URLs on x.ai. The review inspected page structure across 221 URLs before the user requested that browsing stop. The inspected set includes all 96 top-level and supporting URLs in the review queue, 90 news articles, guide articles, and a subset of marketplace detail pages. This was a structural review with source typography and geometry measurements inherited from the homepage inspection. It was not an exhaustive visual or interaction audit of every URL. Linked subdomains and authenticated applications were outside the reviewed set.


### Badge color families

The badge specimen includes 18 color families. This palette is a requested extension of the observed x.ai visual system. Each family supports soft, solid, and outline treatments. Badge text uses 11/16 px typography, 3 × 9 px padding, a 1 px border, and a full pill radius. Family tokens are available through `.badge-color-{name}`. Combine these with `.badge.tinted`, then optionally `.solid` or `.outline`.

Soft badges use the soft background with the family ink color and a transparent border. Solid badges use the fill color with white text. Outline badges use white with the family ink and border colors. Text labels communicate status alongside color. The specimen shows every family in all three treatments and adds six status examples.

| Family | Soft background | Solid fill | Text | Outline border |
| --- | --- | --- | --- | --- |
| Neutral | #FAFAFA | #404040 | #262626 | #E5E5E5 |
| Red | #FEF2F2 | #B91C1C | #991B1B | #FECACA |
| Orange | #FFF7ED | #C2410C | #9A3412 | #FED7AA |
| Amber | #FFFBEB | #B45309 | #92400E | #FDE68A |
| Yellow | #FEFCE8 | #A16207 | #854D0E | #FEF08A |
| Lime | #F7FEE7 | #4D7C0F | #3F6212 | #D9F99D |
| Green | #F0FDF4 | #15803D | #166534 | #BBF7D0 |
| Emerald | #ECFDF5 | #047857 | #065F46 | #A7F3D0 |
| Teal | #F0FDFA | #0F766E | #115E59 | #99F6E4 |
| Cyan | #ECFEFF | #0E7490 | #155E75 | #A5F3FC |
| Sky | #F0F9FF | #0369A1 | #075985 | #BAE6FD |
| Blue | #EFF6FF | #1D4ED8 | #1E40AF | #BFDBFE |
| Indigo | #EEF2FF | #4338CA | #3730A3 | #C7D2FE |
| Violet | #F5F3FF | #6D28D9 | #5B21B6 | #DDD6FE |
| Purple | #FAF5FF | #7E22CE | #6B21A8 | #E9D5FF |
| Fuchsia | #FDF4FF | #A21CAF | #86198F | #F5D0FE |
| Pink | #FDF2F8 | #BE185D | #9D174D | #FBCFE8 |
| Rose | #FFF1F2 | #BE123C | #9F1239 | #FECDD3 |

The badge specimen spans the catalog width. All 54 variants appear in two comparison matrices with color families as row headers and Soft, Solid, and Outline as column headers. Each matrix needs at least 420 px, otherwise they stack. Narrow matrices allow contained horizontal scrolling with keyboard focus. Repeated color-family boxes and treatment labels have been removed.


### KPI cards

The `c-kpi` specimen is a local component extension using the existing x.ai palette, XVF typography, 16 px card radius, warm surface, and colored badge system. It contains six cards for revenue, API volume, median latency, error rate, request target, and active project breakdown. All values and historical traces are illustrative.

KPI cards use 24 px padding, a 12 px muted label, and a 34/42 px metric at weight 450 with tabular numbers. Unit suffixes use 14 px muted text. A 96 × 38 px sparkline complements the numeric delta, and the card footer explains the direction that represents improvement. Green denotes improvement, including lower latency. Red denotes a worsening metric, including a rising error rate. Text labels and arrows accompany color.

The request-target card uses a labeled native progress element. The project card breaks the total into production and development counts. The period selector updates all six cards and their traces together for 7, 30, or 90 days, with a live status announcement. The grid fits as many 260 px minimum cards as the preview width allows, preserving DOM order as it wraps. The specimen is linked from the Cards & commerce directory.


### Layout and distillation pass

The catalog is a reading and comparison surface. Its primary path is directory, component title, then the live preview. Technical details remain available under Usage notes and source links. The repeated outer specimen borders, shaded footer strips, decorative section numbers, identifier labels, and introductory eyebrow have been removed. All 23 component previews, 18 badge families, 54 badge treatments, six KPI examples, and existing interactions remain accessible.

The sidebar keeps grouped destinations and ensures the active item stays within its own scrollable area. At 960 px, a sticky group selector replaces the sidebar. Anchor offsets account for the active navigation height. Product and pricing cards use a 240 px minimum auto-fit grid, KPI cards use 260 px, and the developer composition stacks when its specimen container is 760 px wide or less. These rules follow content width and avoid alternating column counts across sidebar breakpoints.

Catalog placeholders use the existing muted ink token. Functional labels have an 11 px floor, with body copy and source type specimens retaining their existing hierarchy. The white header uses a simple divider. Native notes, fields, focus outlines, and the contained comparison-table scroller carry the interaction cues.


### Comparison table variants

The comparison-table specimen presents Minimal and Outer border variants using the same illustrative data. The outer-border variant wraps the table in a scrollable region with a 1 px divider-token border and 12 px corners. Header cells use the warm surface token. Rows keep horizontal separators, with the final separator removed so the outer edge stays a single stroke. Keyboard focus remains visible around the scroll region. Variants are separated by 32 px and labeled above their previews.


### Dialog components

The dialog specimen provides a locally validated workspace form and a destructive confirmation. Native dialogs keep focus inside while open, support Escape, and return focus to the initiating control. Close controls have a 40 px hit area. Destructive confirmation places initial focus on Cancel. Every dialog has a linked title and description. Example creation and removal produce local feedback.

Dialog surfaces use a maximum width of 460 px, 16 px corners, 24 px content padding, and a separated action footer. On mobile they keep 16 px viewport margins, use 20 px content padding, and scroll vertically when needed. The destructive button uses the existing red fill #B91C1C with #991B1B on hover and white text.

### Warning cards

Warning cards reuse the amber badge family. Soft cards use #FFFBEB, text #92400E, and border #FDE68A. Outline cards use white with the same foreground and border. Both use 16 px corners, 24 px desktop padding, a 24 px outlined warning icon, a 15/24 px title, and 13/22 px supporting text. Mobile padding is 20 px, and dismiss targets are 40 px.

The informative example expands usage details inline. The outline example supports dismissing or saving the sample changes, then restoring the original warning. Visibility changes move keyboard focus to the next available control. Warnings always pair color with an icon and clear text. Figures and actions in these previews are illustrative.
