# Muze logo bundle

Approved design, 15 November 2026: `muze.nl`, a red dot, a smaller `nl` whose `l` aligns with the top of `muze`, and the optional slogan `a solid company` aligned to the wordmark's visible left and right edges.

## Files

All production SVG and PNG files have **transparent backgrounds**. “Black” means the approved dark lettering for light backgrounds; “white” means white lettering for dark backgrounds. Both retain the red dot and, where present, the muted slogan.

| Design | SVG | Small PNG | Medium PNG |
|---|---|---|---|
| Dark lettering, no motto | `svg/muze-black.svg` | `png/muze-black-small.png` | `png/muze-black-medium.png` |
| Dark lettering, with motto | `svg/muze-black-with-motto.svg` | `png/muze-black-with-motto-small.png` | `png/muze-black-with-motto-medium.png` |
| White lettering, no motto | `svg/muze-white.svg` | `png/muze-white-small.png` | `png/muze-white-medium.png` |
| White lettering, with motto | `svg/muze-white-with-motto.svg` | `png/muze-white-with-motto-small.png` | `png/muze-white-with-motto-medium.png` |

| Raster size | Without motto | With motto |
|---|---|---|
| Small | 256 × 49 px | 256 × 88 px |
| Medium | 1024 × 196 px | 1024 × 353 px |

`preview.png` displays the designs on light and black backgrounds. It is a viewing aid, not a production logo file.

SVG lettering is converted to paths. The SVGs contain no live text, embedded font files, raster images, scripts or external resources. No font installation or webfont service is needed to display them. For responsive use, set their width and keep height automatic; do not stretch the aspect ratio.

## Fonts

| Element | Typeface | Exact settings |
|---|---|---|
| `muze` and `nl` | Bodoni Moda, version 2.005 | Upright; weight axis `wght=450`; optical-size axis `opsz=24` |
| `a solid company` | Gelasio, version 1.008 | Upright Regular; `wght=400` |

**The slogan is Gelasio, not Georgia.** Gelasio was used as the approved Georgia approximation. Its designer describes it as metrics-compatible with Georgia; its letterforms are not identical. The earlier Noto Serif studies are not used here. The historical Muze logo's exact original font was not established; Bodoni Moda is the chosen typeface for this new design.

Source fonts are bundled unmodified in `fonts/`, together with each font's SIL Open Font License:

- Bodoni Moda: https://fonts.google.com/specimen/Bodoni+Moda
- Bodoni source: https://github.com/indestructible-type/Bodoni
- Gelasio: https://fonts.google.com/specimen/Gelasio
- Gelasio source: https://github.com/SorkinType/Gelasio

The bundled font files and their SHA-256 checksums in `source/design.json` are authoritative for reproduction. Future upstream versions may have different outlines or metrics. Font licences apply to the font software; they do not grant rights to the Muze brand.

## Colours

| Element | Black variant, for light backgrounds | White variant, for dark backgrounds |
|---|---|---|
| Wordmark | `#171a20` (approved near-black) | `#ffffff` |
| Dot | `#b51226` | `#ff4252` |
| Motto | `#657080` | `#aaa9a6` |
| Background | Transparent | Transparent |

The white variant uses the brighter red approved for dark backgrounds. The preview's light background is `#f7f4ee`; its dark background is `#000000`. Those background colours are not baked into the production assets.

## Geometry and spacing

The vector master uses **504 units per main-font em**, with the main wordmark baseline at `y=0`. SVG y coordinates increase downwards. Scale the entire design uniformly for other sizes.

The final positions preserve the approved 3× raster study's manually tuned spacing, then use true vector outline bounds to align the motto. Browser font stacks and a single global `letter-spacing` value will not reproduce these individual adjustments exactly.

| Setting | Value |
|---|---|
| Main wordmark font size | 504 master units |
| `nl` font size | 315 units (62.5% of the main font size) |
| Motto font size | 192 units (38.095238% of main font size) |
| `m` → `u` tracking adjustment | −0.100 main em = −50.4 units |
| `u` → `z` tracking adjustment | −0.050 main em = −25.2 units |
| `z` → `e` tracking adjustment | −0.050 main em = −25.2 units |
| `n` → `l` tracking adjustment | −0.125 of the reference `nl` em; final origins below are authoritative |
| Red-dot radius | 32.76 units = 0.065 main em |
| Red-dot diameter | 65.52 units = 0.130 main em |
| Red-dot centre | `(1146.76, −32.76)`; bottom aligned to baseline |
| Motto visible top | `y=35.28` |
| Lowest wordmark ink | `y=5.04` |
| Visible gap to motto | 30.24 units = 0.060 main em |
| Motto baseline | `y=181.3425` |
| Motto tracking | +2.222677475 units between characters, including spaces; about +0.011576445 motto em |
| SVG clear inset | 16 master units on every side of the visible bounds |

The dot does **not** overlap either adjacent letter. Its right gap was reduced optically in two final steps, moving `nl` left by a total of 0.025 main em relative to the initial clear-gap placement. The left gap was retained. The circle's shape means bounding-box gaps alone do not describe the perceived whitespace.

The `nl` size came from matching its `l` to the apparent height of `muze` in the approved study. Round letters retain their natural optical overshoot.

### Exact wordmark origins

All glyph baselines are `0`. These frozen positions avoid differences from font kerning, hinting and rounding between applications.

| Character | X origin | Font size |
|---|---:|---:|
| m | 0 | 504 |
| u | 380.771875 | 504 |
| z | 653.681250 | 504 |
| e | 864.356250 | 504 |
| n | 1173.400000 | 315 |
| l | 1320.004221636 | 315 |

The wordmark's visible horizontal bounds are `16.223329184` to `1412.715813831`, a width of `1396.492484648` units. The motto uses precisely the same bounds. It is aligned by adjusting tracking and its starting position, **not by stretching glyphs horizontally**.

The build script derives the motto tracking from the font outlines, so the long decimal values need not be typed manually. `source/resolved-metrics.json` records the complete bounds, viewBoxes and exported raster dimensions.

## Recreate the assets

Use the included `source/build.py`, `source/design.json` and bundled fonts. Tested with Python 3.12, FontTools 4.61.1, CairoSVG 2.9.1 and Pillow 13.0.0.

From this bundle's directory:

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python source/build.py
```

CairoSVG also needs the native Cairo library. On Debian/Ubuntu this is normally provided by `libcairo2`; other operating systems need their corresponding Cairo installation. The generated SVGs themselves have no runtime dependencies.

The script checks font-file hashes, instantiates the specified variable-font axes in memory, converts glyphs to paths, aligns the slogan's outline bounds, and regenerates all four SVGs, all eight PNGs, the preview and the resolved metrics. PNGs are rendered at three times their output dimensions and downsampled with Lanczos filtering. Tiny antialiasing differences are possible across Cairo versions; SVG geometry remains authoritative.

For editable design work, import an SVG into a vector editor: every letter and the red dot remain separate shapes. To recreate live text, use the exact fonts, axes, sizes and individual origins above, then position the motto using its measured ink bounds. Preserve the red dot as a separate circle.

To make additional raster sizes, edit `png_widths` in `source/design.json` and rerun the build. Keep the aspect ratio. To change the slogan's font to actual Georgia later, remeasure its bounds and refit its tracking; the current assets intentionally preserve the approved Gelasio rendering.
