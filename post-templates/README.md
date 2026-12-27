# Writing an update

1. Copy `airac.md` or `temporary-instruction.md` into `docs/updates/posts/`, e.g. `docs/updates/posts/airac-2701.md`.
2. Fill it in. `slug` is the end of the page's address, so it must be different for every post.
3. Push to main. The newest post goes to the top of the Updates page by itself.

- Everything above `<!-- more -->` shows on the Updates page; the rest is behind "Continue reading".
- `categories` must be AIRAC Updates, Temporary Instructions or Notices (the list is in `mkdocs.yml`).
- `tags` are the grey labels above the title, normally ICAO codes.
- `draft: true` keeps a post off the live site.
- `pin: true` keeps a post at the top of the list.

These templates are not part of the website.
