# Content

Every item on the site is its own file, so a commit that adds a project, a role
or an article shows up as a new file.

| Folder | What goes in it | Order on the page |
|---|---|---|
| `projects/` | one project per `.ts` file | by `order` (ascending) |
| `experience/` | one role per `.ts` file | current role first, then newest end date |
| `education/` | one degree per `.ts` file | newest graduation date first |
| `skills/` | one skill group per `.ts` file | by `order` |
| `archive/` | one small repo per `.ts` file | by group, then `order` |
| `blog/` | one article per `.md` file | newest `date` first |

The filename (without the extension) is the item's id, so pick a short,
lowercase, hyphenated name: `projects/signal-room.ts`.

## Add a project

Copy an existing file in `projects/`, rename it, and edit it. The shape is
`ProjectEntry` in `src/types/index.ts`. Give it an `order` that puts it where you
want it: existing projects use 10, 20, 30 and so on, so `25` slots in between
two of them without touching either. Images go in `public/projects/<name>/` and
are referenced as `/projects/<name>/<file>`.

## Add a role, degree, skill group or repo

Same idea: copy a file in the folder and edit it. Roles and degrees sort
themselves by date, so they have no `order`. Skill groups and archive repos use
`order` as projects do.

## Add an article

Add `blog/<slug>.md` with frontmatter (see `blog/_example.md`) and set
`draft: false`. Posts from Substack appear on their own and need no file.

Personal details and the certificate list are in `src/data/profile.ts`.
