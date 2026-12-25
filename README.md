# ui-ux-design-atomic

A Claude Code plugin (one skill) that helps Claude design your website, web app, mobile app or Mac app, and check the result on screen.

Ask an AI for a page and it usually works, but it looks like every other page. Think of a very good builder with no architect. This skill is the architect.

![Two homepages for the same climbing gym: a cartoon climber on pink waves without the skill, a real climbing photo with a marked route with it.](.github/before-after.png)

*Made with Claude Opus 5.6, one run each. The gym is fictional. Photo: [Holds along an indoor boulder problem](https://commons.wikimedia.org/wiki/File:Holds_along_an_indoor_boulder_problem.jpg) by Bobjgalindo, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cropped, edges faded, route and labels added.*

## What it does

- **Reads first**: your colors, your font, your components, your notes. What works stays.
- **Picks the right rules**: a page that sells, a work tool and a personal app don't follow the same ones.
  - It looks at the surface (web, mobile, Mac), the type of product and what you need, then opens only those files.
- **Creates, redesigns, polishes or reviews**: from the first direction to the last hover state.
  - Several directions to choose from before the big work.
  - Reviews list concrete problems, worst first.
- **Builds the tricky parts**: carousels, mobile menus, motion, glass effects that stay readable.
- **Checks its work**: one script reads the code, another opens the page in a real browser.

It steers away from the usual AI looks: purple gradients, rows of identical cards, invented testimonials. If you ask for a style, your choice wins.

## Install

As a Claude Code plugin:

```
/plugin marketplace add adam-atomic-git/ui-ux-design-atomic
/plugin install ui-ux-design-atomic@ui-ux-design-atomic-marketplace
```

Or copy the `skills/ui-ux-design-atomic` folder into `~/.claude/skills/`.

Then ask Claude: "design a landing page for my bakery", "make this screen premium", "review this page", "this menu feels off on mobile".

## The two checks

Claude runs them for you. You can run them yourself too.

```
node skills/ui-ux-design-atomic/scripts/check.mjs src            # reads the code
node skills/ui-ux-design-atomic/scripts/look.mjs http://localhost:3000 --out shots --theme both
```

- `check.mjs` finds removed focus outlines, blocked zoom, images without `alt`, clickable `div`s and common AI looks. It also knows French typography.
- `look.mjs` takes screenshots at 1440, 768, 390 and 320 px, then goes through the page with the Tab key and the mouse.
  - It lists what the keyboard never reaches, focus that shows nothing, and pages wider than the screen.
  - It puts every control on one image: at rest, under the mouse, with keyboard focus. A second image shows the keyboard focus on the smallest phone.
- Both only report. Add `--strict` to make them fail in CI.

## Free photos

```
node skills/ui-ux-design-atomic/scripts/photos.mjs "clay hands" "pottery kiln" --out /tmp/photos
node skills/ui-ux-design-atomic/scripts/photos.mjs --get 3,7 --out /tmp/photos --to public/images
```

`photos.mjs` searches Wikimedia Commons, the WordPress Photo Directory, then Openverse, and puts what it finds on one numbered image. A ★ marks the ones photographers picked for their quality. Pick the numbers, it downloads them and gives you the credit line to show on the page. It keeps only CC0, public domain, CC BY and CC BY-SA. These services limit how often you can ask, so it sometimes comes back empty; it tells you when that's the reason. Wikimedia asks tools to name a contact page: the script sends it this repository's address, nothing about you. If you fork it, put your own.

## Your own taste

Put your rules in `skills/ui-ux-design-atomic/private/INDEX.md`: fonts you like, recipes you reuse. The skill reads that file when it exists, it wins over the default rules, and git ignores it. Keep a copy elsewhere, since a plugin update can replace the folder.

## Requirements

- Node 18 or newer. `check.mjs` has no dependencies and only reads.
- `look.mjs` needs Playwright: `npm i -D playwright && npx playwright install chromium`. `photos.mjs` uses it for the numbered image; without it you get the thumbnails in a folder.
- Known limits: `look.mjs` doesn't open closed menus or dialogs, and doesn't drive native apps. A clickable `div` wired in JavaScript only shows up as a note. It sees that focus changes something on screen; whether the change is strong enough is for you to judge on the image.

For a full design system (tokens, components, audit), see [design-system-atomic](https://github.com/adam-atomic-git/design-system-atomic).

## Credits

The rules were rewritten from several open source skills, and from tests on real projects. Sources and licenses: [NOTICE.md](NOTICE.md).

## Contributing

Bug reports and first pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to run the checks, and the [`good first issue`](https://github.com/adam-atomic-git/ui-ux-design-atomic/labels/good%20first%20issue) label lists small tasks to start with.

## License

MIT, see [LICENSE](LICENSE).
