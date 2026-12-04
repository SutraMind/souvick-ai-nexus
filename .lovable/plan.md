# Use both photos properly

The circular portrait is already in the About section. The wide photo is uploaded but unused — this plan puts it to work.

## What changes

1. **Refresh both image assets** from the newest uploads, so the site always serves the latest versions.
2. **Use the wide photo as the social preview image.** When the site link is shared on LinkedIn, X, Slack, or messaging apps, the preview card will show the wide portrait instead of a blank tile.
3. **Add a subtle hero portrait.** On desktop, show the circular portrait to the right of the hero text — softly framed with the existing gradient ring, layered over the network backdrop. Hidden on mobile so the headline stays the focus.

## Technical notes

- Re-run `lovable-assets create` for both uploads and update the `.asset.json` pointers in `src/assets/`.
- Set `og:image` and `twitter:image` in the `head()` of `src/routes/index.tsx` only (leaf route), using the absolute CDN URL of the wide photo; add `og:image:width`/`height` and alt text.
- Hero portrait added in `src/components/sections/hero.tsx` as a two-column grid at `lg` and up, reusing the existing gradient-ring treatment from About; `loading="eager"` with explicit dimensions to avoid layout shift.
