---
target: site homepage
total_score: 20
max_score: 32
na_heuristics: 9,10
p0_count: 0
p1_count: 2
target_identity: "file:/Users/kyle/Documents/DEV/my-site/site/index.html"
target_fingerprint: "sha256:2b318b4f786b9579bcc87a83ee3ecd71ca931689001a44263bf7d4e0ca5d580b"
target_path: /Users/kyle/Documents/DEV/my-site/site/index.html
timestamp: 2026-11-27T21-14-48Z
slug: site-index-html
---
# Homepage critique — `site/index.html`

## Design health score

| # | Heuristic | Score | Key issue |
|---|---|---:|---|
| 1 | Visibility of System Status | 3/4 | Few task states; menu controls are labeled. |
| 2 | Match System / Real World | 3/4 | Journalism language is clear but general. |
| 3 | User Control and Freedom | 3/4 | About, Writing, and direct contact offer clear routes. |
| 4 | Consistency and Standards | 2/4 | The inherited page presentation weakens the portfolio feel. |
| 5 | Error Prevention | 2/4 | Few risky actions; contact options could be clearer. |
| 6 | Recognition Rather Than Recall | 3/4 | Navigation labels are familiar, but there is little preview of the work. |
| 7 | Flexibility and Efficiency | 2/4 | Visitors must leave the homepage to find writing samples. |
| 8 | Aesthetic and Minimalist Design | 2/4 | Two abstract lists take space that could showcase reporting. |
| 9 | Error Recovery | n/a | No substantial task flow to recover from. |
| 10 | Help and Documentation | n/a | Not a help or instructional page. |
| **Total** | | **20/32 — Acceptable** | **Put published work at the center.** |

## Design specificity verdict

The page’s content is personal to Kyle, but its structure feels close to a standard hosted portfolio. It calls out journalism and reporting interests without giving visitors a quick way to judge that work.

The deterministic detector found two warnings in `site/index.html`: `cramped-padding` on `div.content-block-group`, where children meet the colored section edge, and `skipped-heading` where the page moves from H1 to H3 for “Journalistic Focus.” The detector reports line 0 because the exported markup is compressed. No browser visual check was available, so the padding warning should be confirmed in a rendered view.

## Overall impression

The homepage is calm and easy to navigate, but it tells visitors more about Kyle’s intentions than his published work. The biggest opportunity is to feature a few strong clips near the top.

## What’s working

- The opening clearly identifies Kyle as a journalist.
- The navigation is short and understandable.
- Direct email contact is available.

## Priority issues

1. **[P1] Published work is missing from the homepage.** The bio mentions investigative writing, photojournalism, and interviews, but the homepage has no featured story links. Add two or three representative pieces near the introduction, with title, publication, format, and a short description. Suggested command: `$impeccable layout`.
2. **[P1] “Journalistic Focus” and “My Approach” repeat broad claims.** Their lists overlap around storytelling, interviews, and research. Replace or shorten them to make room for concrete reporting examples. Suggested command: `$impeccable distill`.
3. **[P2] The visual identity feels generic.** The footer now has a personal sign-off. Give the work a more distinct editorial presentation. Suggested command: `$impeccable bolder`.
4. **[P2] The next step for an editor is understated.** Email is present near the bottom, while “Read my work” has no prominent path on the homepage. Add a clear route to clips and make contact easy to spot. Suggested command: `$impeccable clarify`.
5. **[P2] The heading sequence skips H2.** “Journalistic Focus” is an H3 after the site title H1. Use a logical heading hierarchy to make the page easier to navigate with assistive technology. Suggested command: `$impeccable audit`.
6. **[P2] Check whether “incoming Junior” is still current.** Verify this bio phrase before relying on it as current portfolio copy. Suggested command: `$impeccable clarify`.

## Persona red flags

- **Hiring editor:** Sees claims about investigative writing and photojournalism but no homepage clips to assess quickly.
- **First-time visitor:** Has to infer what Kyle has published from a broad bio and focus lists.
- **Mobile visitor:** The markup includes responsive navigation, but the reading order and image layout could not be checked in a live browser.

## Minor observations

- The beach image has empty alt text. That’s appropriate if decorative; if it adds context, give it a concise description.
- The portrait alt text repeats the full name already used as the site title, which may produce a redundant screen-reader announcement.
- The local export may differ from the live site.

## Questions to consider

- Which two or three published pieces best show the range and quality of Kyle’s reporting?
- Could the homepage open with a featured story instead of a general bio?
- What should an editor do immediately after deciding the work is a fit?
