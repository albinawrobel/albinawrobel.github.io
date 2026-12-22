# How to edit your site (no coding needed)

Do everything on github.com in your `albinawrobel.github.io` repository. To edit a file, click it, then click the pencil icon. When you're done, click **Commit changes**. The live site updates in about 1 to 2 minutes.

**After any change:** open the **Actions** tab and wait for the green check. Then open your site and press **Ctrl + F5** (or **Cmd + Shift + R** on a Mac) to see the new version. If the check turns red, don't worry: your old site stays up. Send the error to Claude.

To upload several files at once: **Add file → Upload files**, drag in the files (keep their folders), then **Commit changes**.

## Where everything lives

| What you want to change | File |
|---|---|
| Name, tagline, email, LinkedIn, headshot, tracking | `_config.yml` |
| Home page (headline, your story, Lexa and Casper) | `index.md` |
| "What are you trying to grow?" section at the bottom of pages | `_includes/closing.html` |
| Old About page, which now sends people to the home page | `about.md` |
| Contact page | `contact.md` |
| "Pitch me a problem" form questions | `pitch.md` |
| Where the form sends answers | `pitch_form` in `_config.yml` |
| Current projects (Zeloni, the demand model) | the `_projects` folder |
| The three "Start here" picks on the Resources page | `_data/start_here.yml` |
| The three pieces under "Free resources" on the home page (the first three in the list show) | `_data/featured.yml` |
| Footer links | ask Claude (`_layouts/default.html`) |
| The three resource categories (names and descriptions) | `_data/industries.yml` |
| Your pieces that live on other sites, like zeloni.app | `_data/external.yml` |
| Colours and fonts | top of `assets/css/style.css` |
| Privacy page | `privacy.md` |

Edit the text between the tags and leave the `<...>` parts alone.

## Turn on the pitch form (one time)
1. Make a free account at formspree.io and create a new form that sends to your email.
2. Copy the form's link. It looks like `https://formspree.io/f/abcdwxyz`.
3. Open `_config.yml`, find the line `pitch_form: ""` and paste the link between the quotes. Commit.

Until you do this, the form opens an email with the answers filled in instead.

## Change your photo on the home page
1. Upload a square-ish photo to `assets/img/` (for example `albina.jpg`).
2. In `_config.yml`, under `author:`, set `photo: "/assets/img/albina.jpg"`. Commit.

## Write a new article
1. Open the `_posts` folder.
2. Click **Add file → Create new file**.
3. Name it `YYYY-MM-DD-short-title.md`, for example `2026-12-01-the-mentor-feedback-trap.md`.
   - The words in the name become the web address: `/resources/the-mentor-feedback-trap/`. Use keywords people would search for.
4. Paste this at the very top, then write your article underneath in Markdown:

```
---
layout: post
industry: [everyone]
title: "Your headline here"
description: "One sentence summary, 120 to 155 characters. Shows in Google results."
---
```

5. Commit. The article appears on the Resources page and in its category automatically.

`industry` decides which category page it appears on. Use one or more of `everyone`, `ecommerce` and `tech-startups`, for example `industry: [everyone, tech-startups]`. If you leave it out, the piece only shows on the "all articles" page.

## Write a new guide
Guides are short, step-by-step pieces (under about 5 minutes). Make one exactly like an article, in the `_posts` folder, but add `type: guide` to the top:

```
---
layout: post
type: guide
industry: [everyone]
title: "Your headline here"
description: "One sentence summary. Shows in Google results."
---
```

## Add a new calculator or tool
Copy `tools/roi-calculator.html`, give it a new name, and change the `title`, `description` and `permalink` at the top. Keep `tool: true` so it's listed automatically. Calculators in the `tools` folder are hidden right now because `_config.yml` has a line `- tools` under `exclude:`; delete that line to turn them on, and add an `industry:` line like the articles have. (Ask Claude to build the next one for you.)

## How the Resources page fills itself
- **Start here** shows the three pieces listed in `_data/start_here.yml`. Swap the links to change them, and write a new `short` line for each.
- **The topic lists** come from the groups in `_data/industries.yml`. New pieces show up by themselves. Clicking a topic name opens a page with summaries.
- **By format** opens the full lists of guides, articles and tools.
- To add a piece that lives on another site, add an entry to `_data/external.yml`.

Delete nothing from `_posts` except pieces you want gone. The sample article (`2026-11-22-article-template.md`) is switched off and never shows.

## Add or edit a project
Each project is one file in the `_projects` folder. Copy `zeloni.md`, rename it, and change the top:

```
---
layout: project
title: "Project name"
description: "One sentence for Google, 120 to 155 characters."
status: "In progress"
order: 3
---
```

- `order` sets the order on the home page (1 comes first).
- The home page shows the title and the first word or two of `status` (up to the first comma). Add `link: "https://example.com"` and `link_label: "example.com"` to show a small link under the title.
- For a research-style page like the demand model, add `paper: true`.
- Below the top section, write the page in Markdown with `## Headings`.

## Markdown cheat sheet
- `## Heading`, `### Smaller heading`
- `**bold**`, `*italic*`
- `[link text](https://...)`
- `- bullet`
- `> quote`
- Three backticks ``` above and below a code block

## Don't touch
`_layouts`, `_includes`, `assets/js` and the bottom half of `_config.yml`. They run the site. Ask Claude if you want something there changed.
