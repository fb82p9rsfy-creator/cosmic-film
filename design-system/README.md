# IRAD — design system

**إيراد | هندسة الإنجاز وصناعة المستقبل — IRAD: The Architecture of Achievement.**
The visual system of the Revenue Development Department (إدارة تنمية الإيرادات) at King Abdulaziz Specialist Hospital, Al-Jouf. It covers the master film, on-screen graphics, reports and the screens that follow from them.

Source: extracted from the film brief in this repository's README.md. The repository has no UI code, stylesheets or logo files. The brief is the only source, so every value marked *derived* below is new, built from the brief's five colours.

## Using it

```html
<html lang="ar" dir="rtl" data-theme="cinema">  <!-- or data-theme="paper" -->
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
```

| File | What |
| --- | --- |
| `tokens.json` | The source of truth: colours per theme, type, spacing, radius, shadows, strokes. |
| `tokens.css` | CSS custom properties (`--ground`, `--accent`, `--space-4` …) and one `.ir-<style>` class per text style. Generated: edit `tokens.json`, then run `node design-system/build-tokens.mjs`. |
| `components.css` | The components, built only from the tokens. |
| `components/*.md` | When and how to use each component. |
| `examples/index.html` | Every component in both themes. Open it in a browser. |

In the motion-graphics build, read colours and sizes from `tokens.json` rather than copying hex values.

## The idea

**One hospital, connected paths. مستشفى واحد… مسارات مترابطة.** Every department is a path; the department is where they meet. The system draws that literally: silver lines run from left to right across a deep navy architecture and turn gold where they converge on a result. Nothing cuts, no slide sits on a flat colour, and gold is earned.

## What was extracted

| From the brief | Became |
| --- | --- |
| Deep corporate navy `#0A1628` | `navy`, the cinema `ground` |
| Platinum silver `#E2E8F0` | `platinum`: cinema `ink` and `path-silver` |
| Architectural glass blue `#1E3A8A` | `glass`: `surface-glass` fills, paper `link` |
| White `#FFFFFF` | `white`: paper surface, `on-glass` |
| Warm gold `#D4AF37` | `gold`: `accent`, `accent-fill`, `path-gold` |
| "Silver and gold connected paths, no hard cuts, no plain backgrounds" | The path motif, `PathDivider`, the rule that ground always carries paths in film |
| "Full support for luxurious Arabic type (RTL)" | Arabic-first families, `dir="rtl"` everywhere, Latin as the secondary script |
| Figures shown as growth (2,400,000 → 5,750,000, 76.9%) | `StatCard`: from, to, change |
| Leaders and honourees named on screen | `LowerThird`, `Honoree` |
| No images of women | Content rule below; honourees are shown by name and light, never by portrait |

**Issues found in the brief, and the fixes**
- Gold on white is 2.1:1, below AA. On light grounds gold is a fill only; gold *text* uses `accent` (deep gold `#8A6A0F`, 4.7:1).
- Glass blue on navy is 1.75:1. It is a fill on navy, never text; links on navy use `link` (`#8FA8F0`, 7.8:1).
- The launch logo is written with kashida (إيــــــراد). Kashida is a display flourish for `display-xl` only; in running text write إيراد.
- Five colours with no surfaces or muted text. Added *derived* `surface`, `line`, `line-strong`, `ink-muted`, `danger` and a paper theme.

## Colour

Two themes. **Cinema** (dark) comes first and is the default: film, screens, presentations. **Paper** (light) is for print and long reports.

- Text is `ink` on `ground` or `surface`; secondary text is `ink-muted`. On `surface-glass` use `on-glass`; on `accent-fill` use `on-accent`.
- Gold is for **arrival**: a growth figure, the activation moment, the one primary action. If more than about a tenth of a frame is gold, it has stopped meaning anything.
- Paths: `path-silver` runs everywhere; `path-gold` only from the point where paths converge.
- `danger` means an error or a negative figure. It is never decorative. Positive change is shown with `accent` and an arrow, so up and down differ in shape, not only in colour.

## Type

Arabic first, right-to-left. Hosted on Google Fonts (no font files were in the repo):

- **Reem Kufi** (`--font-display`): geometric Kufic, matching the architectural brief. Wordmark, chapter titles, figures.
- **IBM Plex Sans Arabic** (`--font-sans`): all text and UI. Carries Latin too.
- **Amiri** (`--font-verse`): Quranic text only, fully vocalised, in `ink`, never animated letter by letter and never with music under it.

Rules: Arabic needs leading of about 1.6–1.75 (the styles set it). Never letter-space Arabic. Figures use Western digits with thousands separators, as in the brief (5,750,000), and `font-variant-numeric: tabular-nums` when they count up. Mix scripts by giving Latin its own element with `dir="ltr"`.

## Space, radius and lines

A 4px base: `space-1` … `space-16`. On 1080p video the safe margin is `space-12` doubled (96px). Corners are architectural: `radius-0` in film, `radius-md` (6px) on screen controls, `radius-node` only for path nodes. Lines are hairlines (`stroke-hair`); gold paths and focus rings are `stroke-path`. Shadows are rare: `elevation` for floating panels, `glow-gold` for the one activated thing.

## Motion (film and screen)

Paths draw on; they do not fade in. Camera moves are continuous (dolly along the paths); no hard cuts, wipes or slide transitions. Figures count up over 1.2–1.6s with an ease-out, then the change percentage lands in gold. Respect `prefers-reduced-motion` on screens: show the final state.

## Voice and content

- Formal Modern Standard Arabic; short, confident lines. Taglines use the brief's ellipsis cadence: "مستشفى واحد… مسارات مترابطة".
- Titles before names: الدكتور، الأستاذ. Names are never abbreviated.
- Every figure shows where it started: from → to, and the change.
- No images of women. Honour the idea's owner with a light-and-architecture composition and a title, not a portrait.
- Quranic text opens in silence and is never overlaid with other graphics.

## Components

Static HTML and CSS, right-to-left (`components.css`, prefix `ir-`). No JavaScript is needed. Guidelines for each are in `components/`; `examples/index.html` shows them all in both themes.

- **Button**: primary (gold, once per view), secondary (glass outline), quiet.
- **StatCard**: a KPI as from → to with the change.
- **LowerThird**: a name and role on screen.
- **Honoree**: an honouree's name plate with a gold node, no photo.
- **PathDivider**: the silver path that turns gold at its node.
- **Badge**: one or two words of status.

The consumer provides `dir="rtl"` and `lang="ar"` on the page, the Google Fonts link (or the `@import` at the top of components.css), and `data-theme="cinema"` or `"paper"` on `<html>`.

## Logo

The repository holds no logo file. Until the official إيراد mark is supplied, set the name in `display-xl` (Reem Kufi 600) in `ink`, with the kashida form only at launch size. Do not draw a substitute mark.
