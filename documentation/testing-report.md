# Testing Report

**Tested:** 2026-12-07, local server (`python -m http.server`), Chromium via Playwright (automated), plus visual checks of screenshots.
**Sample data only:** Jamie Santos, jamie@example.com, date 2026-12-14, 10:00 AM, 2 guests (5 guests for the invalid case), "A quiet corner, please."
**Clock:** For the "today" tests the browser clock was fixed to 2026-12-07 13:30 so the results are repeatable.

## Result summary (local, automated)
**43 of 43 checks passed, 0 failed.**

| Check | Result | Evidence (actual output) |
|---|---|---|
| T1 blank required field -> native validation prompt | PASS | validationMessage='Please fill out this field.', focus=full-name, no custom feedback=True |
| T2 5 guests -> custom error text exact | PASS | Our little café can accommodate up to 4 guests per reservation. Please reduce your group size. |
| T2 values preserved | PASS | ['Jamie Santos', 'jamie@example.com', '2026-12-14', '10:00', '5', 'A quiet corner, please.'] |
| T2 guests field aria-invalid + focused | PASS | aria-invalid=true, focus=guests |
| T2 URL unchanged (no reload) | PASS | http://localhost:8765/ |
| T3 error cleared on valid submit | PASS |  |
| T3 confirmation heading | PASS | You're pawsitively booked! |
| T3 summary has name/email/date/time/guests/requests | PASS | Name \| Jamie Santos \| Email \| jamie@example.com \| Date \| Monday, December 14, 2026 \| Time \| 10:00 AM \| Guests \| 2 \| Requests \| A quiet corner, please. |
| T3 demo label present | PASS |  |
| T3 success region focused | PASS |  |
| Repeated submissions: no duplicate feedback | PASS | success boxes=1, reset buttons=1 |
| Success removed when later submission is invalid | PASS |  |
| Reset: form cleared, feedback removed, focus on name | PASS | ['', '', '', '', '', ''] |
| Regression: zero guests | PASS | A reservation needs at least 1 guest. Please enter a number from 1 to 4. |
| Regression: negative guests | PASS | A reservation needs at least 1 guest. Please enter a number from 1 to 4. |
| Regression: decimal guests | PASS | Please enter a whole number of guests (no decimals), like 2. |
| Regression: six guests | PASS | Our little café can accommodate up to 4 guests per reservation. Please reduce your group size. |
| Regression: five guests | PASS | Our little café can accommodate up to 4 guests per reservation. Please reduce your group size. |
| Regression: 1 guest accepted | PASS |  |
| Regression: 4 guests accepted | PASS |  |
| Regression: past date rejected | PASS | That date has already passed. Please choose today or a later date. |
| Regression: today + earlier slot (10:00 at 13:30) rejected | PASS | That session has already started today. Please choose a later time slot or another date. |
| Regression: today + later slot (2:00 PM at 1:30 PM) accepted | PASS |  |
| Regression: invalid email blocked by native validation | PASS | typeMismatch=True, message='Please enter a part following '@'. 'jamie@' is incomplete.' |
| Regression: whitespace-only name rejected | PASS | Please enter your full name. |
| Regression: HTML characters rendered as text | PASS | name='<img src=x onerror=alert(1)>', injected nodes=0, dialogs=[] |
| Label activation: each label focuses its control | PASS | [True, True, True, True, True, True] |
| All element IDs unique | PASS |  |
| Keyboard: Tab order follows page order (date field has 4 native stops: month/day/year/picker) | PASS | ['brand', 'full-name', 'email', 'reservation-date', 'time-slot', 'guests', 'requests', 'btn btn-primary'] |
| Keyboard: visible focus ring on every stop except the date picker button (computed style) | PASS | stops=['brand', 'full-name', 'email', 'reservation-date', 'reservation-date', 'reservation-date', 'reservation-date', 'time-slot', 'guests', 'requests', 'btn btn-primary'] ring=[True, True, True, True, True, True, False, |
| Keyboard: Enter in a field submits | PASS |  |
| Fonts: Outfit and DM Sans loaded from local files | PASS | ['Outfit 100 900', 'DM Sans 100 1000'] |
| Responsive 320px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 375px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 390px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 414px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 768px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 1024px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 1440px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Responsive 1920px: no horizontal overflow (error + success states) | PASS | overflow error=0, success=0, clipped=0 |
| Assets: all images load | PASS | [['./assets/icons/paw.svg', True], ['./assets/illustrations/sleeping-cat.svg', True], ['./assets/illustrations/paw-trail.svg', True], ['./assets/icons/guests.svg', True], ['./assets/icons/clock.svg', True], ['./assets/ic |
| No failed/4xx requests | PASS | [] |
| No console errors/warnings or page errors | PASS | [] |

## Required tests from the activity
| Test | Expected | Result | Evidence |
|---|---|---|---|
| 1. Leave a required field blank | Browser prompts to complete the field | PASS | "Please fill out this field." and focus moved to Full name |
| 2. 5 guests | Custom error appears, values stay | PASS | `screenshots/screenshot-1-custom-error.png` |
| 3. Correct to 2 guests | Error gone, confirmation with entered values | PASS | `screenshots/screenshot-2-success.png` |
| 4. 390px mobile width | Readable, no horizontal scroll | PASS | `screenshots/screenshot-3-mobile.png` |
| Screenshot 4 (live URL in address bar) | Success on the live site | See "Live website QA" below | `screenshots/screenshot-4-live-success.png` |

## Notes and limits
- **Native date picker:** the browser's own date control is used. Its text segments (mm/dd/yyyy) and picker popup are drawn by the browser, so they cannot match Figma exactly. The calendar icon and its keyboard focus ring are styled by the site's CSS (Chromium/Safari only; Firefox shows its own control).
- **Date input keyboard:** the date field has four tab stops in Chromium (month, day, year, calendar button). That is native behavior.
- **Tests were run in Chromium only.** Firefox and Safari were not tested.
- **Screen reader testing was not done** (aria-live region, aria-invalid, and focus movement are implemented but only checked through DOM state).
- **Hover state:** hover styles were checked visually in screenshots, not asserted automatically.

## Figma-to-website parity (desktop 1440px and mobile 390px)
Method: the six Figma frames (Default / Validation Error / Success, desktop and mobile) were exported through the Figma MCP and compared with full-page screenshots of the site, using the same sample values.

| Item | Figma | Website |
|---|---|---|
| Page heights (6 frames) | 1120 / 1242 / 1533 desktop; 1794 / 1964 / 2275 mobile | Identical heights in all six |
| Header | 81px | 81px |
| Form card | 548 x 818, radius 24 | 548 x 818, radius 24 |
| House rules card | 548 x 198, radius 20 | 548 x 198, radius 20 |
| Input | 482 x 48, radius 12 | 482 x 48, radius 12 |
| Date / time | 233 wide each, 16 gap | 233 wide each |
| Textarea | 96 high | 96 high |
| Button | 56 high, radius 16, #F4C58D | 56 high, radius 16, #F4C58D |
| Fonts | Outfit SemiBold, DM Sans Regular/SemiBold | Same, loaded from local woff2 files |
| H1 | Outfit 600, 48/56 (34/40 mobile) | 48/56 (34/40 mobile) |
| Colors | 12 color styles from the brief | Same hex values as CSS variables |

Pixel comparison: with differences measured at a threshold of 60 (sum of RGB channel differences), 1.2-1.6% of pixels differed on desktop and 3.1-3.4% on mobile. I inspected the diff overlays for the two Default frames; the error and success frames show the same diff percentage and identical dimensions but I did not inspect their overlays one by one. The overlays show these are text edges (font anti-aliasing and up to about 1px baseline shifts between Figma's and the browser's text rendering), the browser's native date field text, and a hover state caught in one screenshot. I did not find any layout, size, spacing, color, or asset differences. **This is not pixel-perfect and is not claimed to be.**

One issue found and fixed during parity: the first CSS version had a 98px textarea (browser row-based height) versus Figma's 96px; it is now a fixed 96px.

## Known issues
- The 1.5px input border renders as 1px on standard (1x) displays, because browsers round border widths down to whole device pixels. Figma draws 1.5px.

## Live website QA (GitHub Pages)
**URL:** https://sinagdevv.github.io/paws-and-pause/ (repository recreated and redeployed, retested 2026-12-07)

- GitHub Pages build status: `built`; the URL returned HTTP 200.
- The same 43 automated checks were run against the redeployed live URL in a fresh browser context (no cookies, no cache): **43 of 43 passed**. That covers CSS and JavaScript loading, fonts (Outfit, DM Sans) and all 7 images loading, no 4xx/failed requests, no console errors or warnings, the invalid submission (error shown, values kept), the corrected submission (confirmation shown), and no horizontal overflow from 320px to 1920px.
- A real Chrome Incognito window was also driven against the redeployed URL: 5 guests showed the custom error, the name stayed in the form, and 2 guests showed "You're pawsitively booked!".
- **Screenshot 4** (`screenshots/screenshot-4-live-success.png`) is an unedited crop of a real screen capture of a Chrome Incognito window with the live URL in the address bar after a successful submission with the sample data. No address bar was added or overlaid. It was taken at the same URL before the repository was recreated. The site files have not changed since, so it matches the current deployment.

## Opening index.html directly from disk (file://)
Testing the extracted ZIP over `file://` found a real bug: the two `<link rel="preload" as="font">` tags caused CORS errors in the console (the fonts still loaded through `@font-face`). I removed the preload tags. After the fix, `file://` has no console errors, no failed requests, all images load, both fonts load, and the 5-guest error and the corrected 2-guest success both work. (This check was run once, in Chromium.)
