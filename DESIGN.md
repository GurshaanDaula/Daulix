# Daulix — Design System (v5: "Poster")

Direction: **quiet editorial, turned up to full volume.** Built on the
patterns of tyshahello.win (the owner's reference), adapted for a tech
studio: full-screen ink and greige bands, a giant chunky wordmark, light
serif statements, tiny mono metadata everywhere, visible column lines, and
motion that feels engineered. Daulix keeps its own deep green.

**Borrowed patterns** (from the reference): a dark preloader with a counter
and corner metadata; a fixed four-column mono header; a full-width display
wordmark; serif sentences with pills set inline; numbered section bars
("03 / 07 · Services"); rows of descending big numerals; staggered cards
with mono file-name captions; a vertical side tab; a dark footer with the
giant wordmark.
**Not borrowed:** its logo and letterforms, photography, copy, product
(architecture) or layout measurements. Where the reference uses photos,
Daulix uses things it can make itself: a live generative "signal field"
canvas, line-drawn service plates, and pills holding UI fragments
(code, a live dot, a pulse line).

## Color

| Token | Value | Role |
|---|---|---|
| `--bg` | `#EAE6DE` | Paper bands |
| `--surface` | `#F2EFE9` | Raised panels on paper, starter card |
| `--border` | `#D3CDC2` | Hairlines and column lines on paper |
| `--border-strong` | `#B5AEA2` | Control borders, rules |
| `--text` | `#111110` | Ink text (~15:1) |
| `--text-muted` | `#5A554E` | Supporting text (~5.9:1) |
| `--text-faint` | `#67625B` | Mono metadata (~4.7:1) |
| `--ink` | `#111110` | Ink bands: hero, manifesto, services, contact, footer |
| `--ink-raised` | `#1C1B19` | Plates and panels on ink |
| `--on-ink` | `#EAE6DE` | Text on ink |
| `--on-ink-muted` | `#A39E96` | Secondary text on ink (~7:1) |
| `--on-ink-border` | `rgba(234,230,222,.14)` | Hairlines on ink |
| `--primary` | `#111110` | Buttons on paper, focus |
| `--accent` | `#1E4D3B` | Brand green on paper: emphasis, numerals, selection |
| `--accent-on-ink` | `#C2AE8E` | Emphasis on ink (tan) |
| `--signal` | `#3DD68C` | Live dots, the one highlighted line in the signal field |
| `--success` / `--error` | `#2E7D4F` / `#9F2A1F` | Copy feedback |

Rhythm: ink → paper → ink → paper…, with each change of band a scene change.

## Typography

| Family | Use |
|---|---|
| **Unbounded 800** | The DAULIX wordmark only (hero, loader, footer). Fitted to the full width with JS |
| **Instrument Serif** (+ italic) | Statements, headings, big numerals |
| **Inter Tight** 300/400/500 | Body and UI |
| **Geist Mono** 400/500 | All metadata: header, section bars, captions, notes. Uppercase, 11–12px, +0.06em |

| Token | Size | Use |
|---|---|---|
| `--fs-mega` | fitted (~17vw) | Wordmark |
| `--fs-statement` | clamp(40, 6.4vw, 104) / 1.02 | Statement and manifesto lines |
| `--fs-h2` | clamp(40, 5.6vw, 88) / 1.0 | Section headings |
| `--fs-num` | clamp(64, 9vw, 150) | Number rows (the last one ×1.6) |
| `--fs-h3` | clamp(24, 2.2vw, 32) | Card and step titles |
| `--fs-lead` | clamp(18, 1.5vw, 21) | Intros |
| `--fs-body` | 16 | Body |
| `--fs-meta` | 11–12, mono | Metadata |

## Grid, spacing

Full-bleed. Gutter `clamp(16px, 2vw, 32px)`. Four visible columns on paper
bands (1px `--border` lines); metadata rows sit on the same 4 columns.
8-point spacing scale (`--s-1` … `--s-10`: 4 → 160). Bands are
at least 100svh for the hero and manifesto.

## Shape and depth

Pills (999px) for buttons, chips and inline statement pills. Everything else
is square (2px at most). No shadows.

## Components

- **Loader**: ink, corner metadata, D-A-U-L-I-X letters assemble, counter
  000 → 100, then wipes up. About 1.5s, skipped on click/key, on repeat
  visits (session) and with reduced motion. `aria-hidden`; never traps focus.
- **Header**: fixed, four mono columns, `mix-blend-mode: difference`, so it
  reads on ink and paper without a background. Current section link
  marked with `aria-current`.
- **Side tab**: fixed vertical ink tab, "D. Start a project".
- **Section bar**: mono `03 / 07 · Services` left, a short tag right, hairline under.
- **Statement pills**: inline pills that grow open when the line scrolls in.
  Decorative (`aria-hidden`), so the sentence reads normally to screen readers.
- **Signal field**: canvas of flowing lines on ink, one line in `--signal`.
  Pauses offscreen; a single still frame with reduced motion.
- **Marquee**: mono list of services scrolling sideways; static with reduced motion.
- **Number rows**: hairline rows, serif numerals counting up once, the last
  one oversized.
- **Service cards**: 3 × 2, staggered heights, a line-drawn plate, a mono
  caption (`01 · BUILD · WEBSITES.SVG`), title, text, mono list.
- **Route line**: "First email → live system" as one giant serif line.
- **Starter**: chips → live summary → prefilled email (unchanged behaviour).
- **Copy email**: idle → Copied (2s) → idle; failure selects the address with a hint.
- **Buttons**: pills; on ink, paper pill with ink text; on paper, ink pill.
  Hover inverts, pressed scale .98, 2px focus ring.

## Motion

Feedback 100ms, state 200ms, reveal 320–600ms, standard easing
`cubic-bezier(.2,0,0,1)`. Hero letters move at different speeds as you
scroll (parallax). Pills open, numbers count, cards rise. Continuous motion
only in the signal field and the marquee. `prefers-reduced-motion`: no
loader, no parallax, no marquee, a still field, instant states.

## Imagery and icons

No stock photos. Plates are inline SVG line drawings (1.25px stroke,
`--on-ink-muted`, one tan or green detail). Real project screenshots can
replace plates later, square-cornered with a mono caption.
