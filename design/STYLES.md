# Style specs

Shared: 4px spacing grid, screen padding 16, tile gap 10–12, min touch target 44, text contrast ≥ 4.5:1. Colour pairs (`--tN` + `--tN-fg`) always travel together.

## 1 · Nocturne Bento (ref IMG_1841 · native dark)
- Layout: bento grid, 2 columns. Order: header → one full-width hero tile → wide dark chart tile → two half tiles. Gap 12.
- Shape: all tiles radius 28; controls 16; chips/badges pill. Dark tiles use `--surface` + 1px `--line`; pastel tiles (`--t1…t4`: violet, salmon, butter, mint) have no border and dark text.
- Type: Space Grotesk. Display numbers 48–56 / 700 / −0.03em. Unit next to a number 12 / 500 muted. Small labels 11 / 600, uppercase, +0.08em.
- Charts: 2px line + soft fade underneath, one highlighted dot; or rounded-cap bars. Progress rings thick with rounded ends.
- Nav: 4 items, active item = pill filled `--primary` with icon + label; others icon + 9px label.
- Light derivation: white tiles on `#F3F0F8`; pastel tiles unchanged.
- Never: shadows on tiles, gradients other than chart fades, more than 4 pastel colours per screen.

## 2 · Terra Retro (ref IMG_1840 · native light)
- Layout: 2-column tile grid, gap 10, one full-width tile whenever data is wide (heatmap, trend, longest streak). Screen title 26/700 with a small caps label above.
- Shape: radius 24; solid fills, **no borders, no shadows** (only the FAB has a shadow). Tiles: deep purple, violet (the reference's orange), peach, sage, mustard.
- Type: Outfit 700–800. Big numbers 44–48 / 800; “day streak”-style captions 10 / caps +0.1em at 70% of tile text colour.
- Details: flat retro icon 28–36px at the top corner of a tile; row of 6–8 streak dots (5px); heatmap 7 columns, cell radius 10, 4 purple intensities, today outlined in `--primary`.
- FAB: 52–56 circle, `--primary`, bottom-end, 20px above the nav. Nav: icon + 10px label, active = tinted capsule behind the icon.
- Dark derivation: deep violet paper `#1B1530`; tiles lifted one step lighter, same layout.
- Never: borders, glassy effects, pure white or pure black.

## 3 · Velvet Soft (ref IMG_1838 · native dark)
- Layout: single column, large rounded blocks, generous space (gap 16–20). Hero card peach with ticket notches (dashed divider + two 20px circle cut-outs). A white vertical avatar capsule may overlap the hero card edge.
- Shape: hero/tiles radius 36–44; controls 22; buttons pill. Soft-UI shadow pair on every raised element (`--shadow`: dark-lower-right + light-upper-left). Recessed areas use `--raised`.
- Type: Plus Jakarta Sans. Title 28 / 600, amounts 28–32 / 700, labels 13–14 / 500.
- Sliders: track 14 pill (`--raised`), fill in the person's colour (sky / violet / rose), 5–7 dots along the track, thumb 30–34 circle in peach with a lighter 6px inner ring.
- Buttons: primary = raised pill with `--shadow`; secondary = text only. Search = 64px peach rounded square. Bottom actions sit in one recessed pill bar.
- Light derivation: lavender `#E8E1F6`, white highlight shadow stronger, peach hero unchanged.
- Never: hard 1px borders, flat shadows, sharp corners.
