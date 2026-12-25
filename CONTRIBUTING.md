# Contributing

Thanks for taking a look. Bug reports, small fixes and new cases for the code check are all welcome, and so is a first pull request.

## Find something to do

- Issues labeled [`good first issue`](https://github.com/adam-atomic-git/ui-ux-design-atomic/labels/good%20first%20issue) are small. Each one says which file to open and how to check the result.
- Leave a comment before you start, so two people don't do the same work.
- For anything bigger, open an issue first and describe what you want to change.

## Run it

You need Node 18 or newer. The code check has nothing to install:

```
git clone https://github.com/adam-atomic-git/ui-ux-design-atomic
cd ui-ux-design-atomic
node skills/ui-ux-design-atomic/scripts/check.mjs path/to/your/code
sh skills/ui-ux-design-atomic/scripts/test/run.sh
```

`look.mjs` opens pages in a browser, so it needs Playwright: `npm i --no-save playwright && npx playwright install chromium`.

To try your copy of the skill in Claude Code, start it with `claude --plugin-dir .` from this folder.

## Where things are

| Folder in `skills/ui-ux-design-atomic/` | What it holds |
|---|---|
| `SKILL.md` | The entry point Claude reads first |
| `core.md`, `real-choices.md` | The rules every screen shares, and the looks to avoid |
| `surfaces/`, `types/`, `needs/`, `reference/` | Rules Claude opens when the page or the request calls for them |
| `scripts/` | The code check, the page check, the photo search |
| `scripts/test/` | Trap pages where every rule must fire, clean pages where none may |

## Rules for the scripts

- `check.mjs` has no dependencies, reads files only and never uses the network.
- A false alarm is worse than a miss: the clean test pages must still come out empty.
- Design rules come from tests on real pages. To change one, open an issue with a screenshot first.
- If you bring in a rule from another project, name it with its license so it can go in `NOTICE.md`.

## Send a pull request

- One change per pull request.
- Show the output of the check before and after on a small example.
- Leave the version number alone. It changes at release time.
- Code written with an AI is fine if you ran it and can explain it.

Your contribution is published under the [MIT license](LICENSE), like the rest of the project.
