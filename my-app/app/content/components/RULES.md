# Translating the component pages

`en/<slug>.md` holds the English pages (23 files, about 18,000 words). Write `<code>/<slug>.md` with the same file names.

- Translate yourself: no translation service, no script that generates translations. Every sentence must be there: no summary, nothing added.
- First three lines: `title:`, `description:`, `image:` keep these English words. Title: at most 65 characters, ideally under 60, with the words people type in Google in that language. Description: at most 165. `image` unchanged.
- Keep the Markdown structure: same headings and levels, same number of list items and table cells, same images and links (addresses unchanged), same formulas and code. Translate the image descriptions and link texts too. In code, translate only the comments.
- Keep symbols, units, part numbers, pin names and digits 0-9. Use the terms electronics students and engineers really use; keep the English word when they do. Same terms as `app/i18n/locales/<code>.json`.
- Natural, clear, educational. Where the English is clumsy, write it well; do not copy the clumsiness. If a statement is technically wrong, translate the correct one and list it in your final answer.
- Check: from `my-app/`, `node scripts/components-check.mjs <code>` must print OK.
- Only write in your own `<code>/` folders. No commit, no build, no other agent.
