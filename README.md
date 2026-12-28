# Personal website

Source of my personal website. Built with Astro and React islands.

One file holds the content: `src/data/site.ts`. The build turns it into the HTML pages, one Markdown file per page, `llms.txt`, an RSS feed and the "view as agent" panel. People and agents read the same facts.

## Commands

| Command              | Action                                                                              |
| -------------------- | ----------------------------------------------------------------------------------- |
| `npm install`        | Install dependencies (Node 22.23 or newer)                                          |
| `npm run dev`        | Start the dev server at `localhost:4321`                                            |
| `npm run build`      | Build the site to `dist/`                                                           |
| `npm run activity`   | Refresh the activity strip from the GitHub API (needs `gh` login or `GITHUB_TOKEN`) |
| `npm run check:todo` | Fail while any `[CONFIRM: ...]` placeholder remains                                 |

Set `SITE_URL` (or `WEBSITE_URL`) to the public address before a production build.

## Workflow

- `main` is protected. Changes arrive through a pull request. The checks `check`, `build` and `secrets` must pass.
- Cloudflare Workers Builds deploys `main` to `beatrizleite.dev` after each merge.
- Dependabot opens weekly update pull requests. A weekly job checks the links.

## License

All rights reserved for text and design. No license is granted yet for the code.
