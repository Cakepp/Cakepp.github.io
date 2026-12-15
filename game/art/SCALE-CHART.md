# Puffpuff Isle: size chart (native pixels at 1x, before screen zoom)
Tile: 32x16 iso. Heights are sprite heights from feet to top.

| Tier | Height | vs player | Footprint | Notes |
|---|---|---|---|---|
| Pet | 14-18 | 0.4x | under 1 tile | follows behind-left |
| Small mob (packs) | 22-28 | 0.6x | 1 tile | must read in packs of 6-10 |
| Big mob | 30-34 | 0.8x | 1 tile | |
| Elite | 36-44 | 1.0x (crown on top) | 1-2 tiles | small mob scaled 1.5x is OK |
| **Player** | **40** (head about 16) | 1.0x | 1 tile | px48 layers |
| Field boss | 72-88 | 2x | 3x3 tiles | own art; do not just upscale a mob |
| Dungeon boss | 96 | 2.4x | 3x3 | |
| World boss | 160-200 | 4-5x | 6x6 | may exceed the screen top; show the HP bar at the screen top |

Rules
- Draw everything at an integer zoom with nearest-neighbour. Never mix fractional scales on screen.
- Pixel density must match. A mob with 2x2 "fat pixels" next to a hero with 1x1 pixels looks wrong. New mob art is drawn at native size.
- Upscaling art by a whole number (2x, 3x) is allowed only for bosses during the placeholder phase.
- Shadows: ellipse width 70% of sprite width, height 3-6 px.
