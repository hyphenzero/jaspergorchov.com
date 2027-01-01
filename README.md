# jaspergorchov.com

My personal site: projects, blog posts, and notes. Next.js (App Router), React, Tailwind CSS, and MDX.

## Develop

```bash
pnpm install
pnpm dev
```

| Command       | What it does                        |
| ------------- | ----------------------------------- |
| `pnpm dev`    | Dev server on http://localhost:3000 |
| `pnpm build`  | Production build                    |
| `pnpm check`  | Lint, typecheck, and format check   |
| `pnpm format` | Format with Prettier                |

## Content

- Projects: `src/app/projects/<slug>/index.mdx`
- Blog posts: `src/app/blog/<slug>/index.mdx`
- Notes: `src/app/blog/_notes/<slug>/index.mdx`

## Environment

Set these in `.env.local`. They're only needed for the admin page and the newsletter.

- `ADMIN_PASSWORD`, `SESSION_SECRET`: admin login
- `DATABASE_URL`: Postgres
- `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `FROM_EMAIL`, `TEST_EMAIL`, `SITE_URL`: newsletter
