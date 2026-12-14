---
name: excalidraw-mockup
description: Draws a desktop Excalidraw mockup of one screen of the clinic app as docs/mockups/<screen>.excalidraw, in the shared minimal style (sage green, Helvetica, clinic logo, Romanian text). Use when the user asks for a mockup, wireframe or macheta of a screen, or to restyle one. A mockup drawn in its own style breaks the shared look and the components that the app will copy from it.
---

# Drawing an Excalidraw mockup

**Write only `.excalidraw` files in `docs/mockups/`. Never touch the app
code (`src/`).** A mockup is shapes and text: no HTML, no Vue, no CSS.

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Read docs/mockups/README.md: find the screen, its number and its
         user role. Open the mockups that already exist and copy their
         header, menu and card from there instead of redrawing them.
         The screen is not in the README → ask before drawing it.
- [ ] 2. Write down what the screen shows: its fields, buttons and links,
         and the realistic Romanian text of each one. Something unclear
         (which fields, which actions) → ask, at most three questions.
- [ ] 3. Draw it following "Style" and "Layout" below.
- [ ] 4. Check it against "Before you hand it over". Anything fails →
         back to 3.
- [ ] 5. Say what you drew, what you added unasked, and what you could not
         check (for example, that you did not open the file in Excalidraw).
         Do not commit.

## Style

Simple and minimal: few elements, a lot of white space, one accent colour.

| What | Value |
|---|---|
| Font | `fontFamily: 2` (Helvetica) for every text. Excalidraw has no serif font; never the hand-drawn ones (1 Virgil, 5 Excalifont). |
| Lines | `roughness: 0`, `strokeWidth: 1`, `fillStyle: "solid"`: clean, not sketchy. |
| Corners | `roundness: {"type": 3}` on cards, inputs and buttons. |
| Page background | `#edf3ee`, a pale sage green. |
| Card / input background | `#ffffff`. |
| Accent | `#4f7d66`, a deep sage green: primary button, links, the clinic name. |
| Soft accent | `#b7d3c4`: highlights, selected rows, badges. |
| Text | `#1e1e1e` main, `#495057` secondary, `#868e96` hint, `#adb5bd` placeholder. |
| Borders | `#ced4da` for cards, `#adb5bd` for inputs. |

Text sizes: page title 28, clinic name 24, section title 20, button 18,
body and labels 16, links and help 14–15, footer 13. At most three sizes
on one screen besides the title.

Do not add other colours, shadows, gradients, emoji or icons drawn from
shapes. One primary (filled) button per screen; the other actions are
links or outline buttons.

## Layout

- One desktop screen, 1440 × 900: a browser window with a 40 px top bar
  (three dots and an address bar showing `clinica-veterinara.ro/<page>`).
- Spacing in steps of 8: 8 between a label and its input, 24 to 32
  between fields, 40 padding inside a card.
- Inputs are 44 high, buttons 48, both as wide as the card content.
- Screens before login (Login, Înregistrare) have no menu: one card,
  centred, with the logo on top.
- Screens after login reuse the same header (logo, clinic name, user name)
  and the menu of the user's role. Draw them once, then copy them.

## Logo

The clinic logo is `docs/mockups/pictures/Logo_veterinar.png`. Embed it
as an Excalidraw `image` element (80 × 80 in a card, 40 × 40 in a header)
and put the PNG, base64-encoded, in the file's `files` section, so the
mockup opens on any computer. Never draw a logo from shapes.

The icon is from Flaticon and needs credit: the "Atribuiri" section of
docs/mockups/README.md must keep its line. A new picture → add its credit
there in the same commit.

## Text

- Romanian, with diacritics (ă, â, î, ș, ț); short and polite, in the
  second person singular: „Conectează-te”, „Ai uitat parola?”.
- Realistic values in fields and tables (`exemplu@email.ro`, „Rex, câine,
  4 ani”), never lorem ipsum.
- A text centred in a button is bound to it (`containerId` on the text,
  `boundElements` on the button), so it stays centred when moved.

## Writing the file

Excalidraw files are JSON: `{"type": "excalidraw", "version": 2,
"elements": [...], "appState": {...}, "files": {...}}`. With more than a
few elements, generate the JSON with a short script kept in the
scratchpad, not in the repo, and only commit the `.excalidraw` result.
Text width is not computed by Excalidraw on load: estimate it as
characters × font size × 0.52 and centre from that.

## Before you hand it over

- The file parses as JSON and every element has a unique `id`.
- Every text is Romanian, real, and uses `fontFamily: 2`.
- Only the colours in "Style" are used.
- Nothing overlaps and nothing leaves the card or the 1440 × 900 window.
- The header and menu match the other mockups exactly.
- The logo is the embedded PNG, and its credit is in the README.
