# Macademia

A standalone Hugo theme for an academic portfolio site. Dark wabi-sabi tea-room palette: warm brown bg, washi-paper ink, single matcha accent, cinnabar seal highlight, and paper-grain noise overlay. EB Garamond + IBM Plex Mono.

Requires Hugo `>= 0.160.1` (extended).

## Quick start

In `config.toml`:

```toml
theme = "macademia"

[params]
  description = "Short site description."
  date_format = "2006-01-02"
  avatar = "img/avatar.jpg"
  # og_image = "img/og-card.png"  # optional 1200x630 social card (avatar fallback uses summary card)

  [params.fonts]
    body = "\"EB Garamond\", Georgia, Cambria, \"Times New Roman\", serif"
    # Optional: defaults to `body` when `body` is set
    # display = "..."
    # mono = "\"IBM Plex Mono\", ui-monospace, monospace"
    google_stylesheets = [
      "https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=IBM+Plex+Mono:wght@400;500&display=swap"
    ]

  [params.macademia]
    self_author = ["Ada Lovelace", "A. Lovelace"]  # bolded in publications; hidden on solo posts/talks
    # show_self_author = true                      # set true to also show owner name on solo posts/talks
```

Run `hugo server` for local dev, `hugo --minify` for prod build.

## Brand mark & favicon

Macademia renders a square *hanko* mark in the navbar via `partials/macademia/hanko.html` and links `/favicon.svg` in `<head>`. You can customize it in three ways:

1. **Monogram via config**: set `params.macademia.brand.monogram = "AL"` to render a 1–2 character monogram inside the default hanko frame.
2. **Custom image via config**: set `params.macademia.brand.logo = "img/logo.svg"` (path under your site's `static/`).
3. **Custom inline SVG override**: place your own `layouts/partials/macademia/hanko.html` and `static/favicon.svg` in your site root to override the theme defaults cleanly.

## Section model

Every top-level content section under `content/` should be declared under `[params.macademia.sections.<section>]` with a `class`. The class controls how the section list, single pages, tag pages, and search links render.

| class          | List page renders                                                          | Single page renders                                          |
| -------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `post`         | Magazine list of `page-card` items (date · author · tags)                  | Prose article with `page-meta` + featured image              |
| `publications` | Compact `publication-row` list (year · title · authors · venue · actions)  | (typically disabled — see *Disabling single pages* below)    |
| `project-tags` | Project grid built from configured tags; cards link to canonical tag pages | Not used for leaf pages                                      |
| `resources`    | Structured card list of software/tools/resources from frontmatter `items`  | Not used for leaf pages                                      |
| `page`         | Just the prose; no child enumeration                                       | Standard prose article                                       |

Sections not declared in config default to `class = "post"` and are **hidden from the nav if they have no child pages** (controlled by `params.macademia.navigation.hide_empty_sections`, default `true`). Always declare a section's class — even `class = "page"` — if you want it in the nav without children.

```toml
[params.macademia.sections.posts]
  class = "post"
  name  = "Posts"

[params.macademia.sections.projects]
  class = "project-tags"
  name  = "Projects"

[params.macademia.sections.publications]
  class = "publications"
  name  = "Publications"

[params.macademia.sections.about]
  class = "page"
  name  = "About"
```

### Projects (single-source list)

Define each project once under `[[params.macademia.projects.items]]`. Order in the list controls display order, and tag matching is case- and slug-insensitive (`urlize`):

```toml
[[params.macademia.projects.items]]
  tag = "project-alpha"
  label = "Project Alpha"
  summary = "Short description of your first research theme."
  featured = true

[[params.macademia.projects.items]]
  tag = "project-beta"
  label = "Project Beta"
  summary = "Short description of your second research theme."
  featured = true

[[params.macademia.projects.items]]
  tag = "collaborations"
  label = "Collaborations"
  summary = "External collaborations across fields."
  featured = false
```

Optional: set `params.macademia.projects.sections = ["posts", "talks", "publications"]` to customize section grouping order on project tag pages (any other tagged sections append automatically).

To add a rich write-up and optional figure above the linked papers/posts on any project tag page, create `content/tags/<tag>/_index.md` (with an optional bundled `featured.png`/`featured.jpg` plus `image_alt` / `image_caption` frontmatter).

### Software / Resources sections

Declare a section with `class = "resources"` and list items in its `_index.md` frontmatter:

```yaml
---
title: Software
summary: Packages, web apps, and reusable tools.
items:
  - name: Tool Name
    kind: R Package / Web App
    summary: Short description of what the tool does.
    links:
      - label: GitHub
        url: https://github.com/adalovelace/tool
      - label: Paper
        url: https://doi.org/10.xxx/xxx
---
```

## Homepage

The homepage hero pulls from `[params.macademia.home]` plus the `about` section's `summary`:

```toml
[params.macademia.home]
  eyebrow                 = "Field One / Field Two / Field Three"
  avatar_alt              = "Portrait of Ada Lovelace"
  summary_section         = "about"          # page whose .Params.summary fills the hero copy
  publications_section    = "publications"
  publications_title      = "Featured Publications"
  publications_link_label = "All publications"
  publications_count      = 4
  project_section         = "projects"
  project_title           = "Projects"
  project_link_label      = "All projects"
  posts_section           = "posts"
  posts_title             = "Recent Posts"
  posts_link_label        = "All posts"
  posts_count             = 4
```

The featured-publications list filters child pages where `featured: true`. The project list shows items with `featured = true`, falling back to all configured project items.

## Profile / social links

Render via `partial "profile-links.html"`. Configure under `[[params.macademia.profile.links]]`:

```toml
[[params.macademia.profile.links]]
  key     = "github"
  icon    = "github"               # matches an SVG in profile-icon.html
  name    = "GitHub"
  handle  = "adalovelace"
  url     = "https://github.com/adalovelace"
  enabled = true
```

`params.macademia.profile.show_on_sections` (default `["about"]`) decides which list pages also append the chip row beneath their heading.

Available icons (in `partials/profile-icon.html`): `mail`, `scholar`, `github`, `bluesky`, `twitter`, `mastodon`, `orcid`. Unknown icon → ALL-CAPS letter fallback.

## Publications

Frontmatter (`content/publications/<slug>/index.md`):

```yaml
---
title: "Paper title"
slug: "2025_example_paper"
date: "2025-05-01"
summary: "2025 Example Journal"          # short label, used in card and search
authors:
  - "First Author"
  - "Ada Lovelace"                       # bolded automatically when listed in self_author
  - "Last Author"
cofirst: 2                               # optional: adds co-first superscript * to first N authors
doi: "10.xxx/xxx"
doi_url: "https://doi.org/10.xxx/xxx"    # required: title links here (resolves to journal)
journal: "Example Journal"
journal_short: "Ex J"                    # preferred for the row meta line
year: 2025
tags:                                    # ordinary tags; configured project tags render as projects
  - "project-alpha"
featured: true                           # controls homepage featured list
pdf: "/publications/example.pdf"         # optional → "PDF ↗" pill
preprint: "https://doi.org/..."          # optional → "Preprint ↗" pill
code: "https://github.com/..."           # optional → "Code ↗" pill
data: "https://..."                      # optional → "Data ↗" pill
behind_the_scene: "post-slug"            # optional → "Behind the Scene →" pill
---
```

Field semantics:
- **Title link**: always external. Uses `doi_url`. If absent, the title renders unlinked.
- **Action pills**: optional `pdf`, `fulltext`/`full_text`, `preprint`, `code`, `data`, and `behind_the_scene`/`bts`. When none are set on a publication, the `.pub-actions` column is omitted so rows span full width cleanly.
- **No DOI button**: The title is the journal link; a separate DOI button would be redundant.
- **Author bolding & truncation**: `partials/publication-card.html` bolds any author name in `params.macademia.self_author` (string or list; legacy `selfAuthor` still works) and truncates lists longer than `params.macademia.publications.max_authors` (default `5`; set `0` to show all authors).

### Disabling single publication pages

By default, every publication file would emit `/publications/<slug>/index.html`. To suppress those (e.g. when publications are auto-generated from a script and have no body content worth a detail page), put a cascade on the section landing:

```yaml
# content/publications/_index.md
---
title: Publications
summary: Peer-reviewed work, most recent first.
cascade:
  - target:
      kind: page
    build:
      render: link
      list: always
---
```

`target.kind: page` scopes the cascade to leaf pages only (the section's own `_index.md` still renders). `render: link` keeps publication leaf pages from emitting detail HTML, while `list: always` keeps them enumerable from section lists, the search index, and tag pages.

## Search

- **Setup**: Add `content/search.md` with `type: search`, `url: /search/`, and `exclude_search: true`, and include `"JSON"` in `[outputs] home`. The header search box automatically appears only when `/search/` exists and `params.macademia.search.enabled` is not `false`.
- **Indexed sections**: By default, all sections declared under `[params.macademia.sections]` are indexed automatically (no duplicate list to maintain). Set `params.macademia.search.sections` only if you want to restrict search to a subset.
- **Per-page exclusion**: set `private: true` or `exclude_search: true` in frontmatter.
- **Permalinks**: for unrendered `class = "publications"` leaf pages, search results link to `doi_url` (fallback `fulltext`, `full_text`, then `RelPermalink`).
- **Client**: `static/js/search.js` fetches `/index.json`, scores by term hits in title/summary/authors/tags/body, sorts by score then date, caps at 30.

## Tweakable knobs

```toml
[params.macademia.theme]
  custom_css = ["css/extra.css"]   # extra stylesheets layered after site.css

[params.macademia.brand]
  monogram = "AL"                  # optional 1-2 char seal monogram (or logo = "img/logo.svg")

[params.macademia.publications]
  max_authors = 5                  # default 5; set 0 to disable "et al." truncation

[params.macademia.navigation]
  hide_empty_sections = true       # (default) hide nav items whose section has 0 leaf pages

[params.macademia.labels]
  slides = "Slides"                # button label on talk/post pages
```

Responsive navbar collapsing is controlled solely by CSS (`@media (max-width: 1080px)` in `site.css` — override in `custom_css` if desired); `navigation.js` reads the button's computed visibility rather than duplicating a breakpoint.

## Layout & partial map

```
layouts/
  _default/
    baseof.html      # html shell, favicon, OpenGraph, font/preconnect, header + footer + JS
    list.html        # branches by section class (post, publications, project-tags, page)
    single.html      # branches by section class
  taxonomy.html      # /tags/ overview (Projects + Topics)
  term.html          # /tags/<tag>/ index (grouped by section for configured projects)
  index.html         # homepage hero + featured pubs + projects + recent posts
  index.json         # search index emitter
  search/single.html # /search/ form + results
  partials/
    site-header.html       # sticky nav with hanko brand mark
    site-footer.html       # mono caps copyright + footer.links
    profile-links.html     # round social chip row
    profile-icon.html      # icon-key → SVG
    page-card.html         # standard list item (post / talk / project)
    page-meta.html         # date · authors · tags row
    publication-card.html  # compact publication row
    publication-links.html # Full text + Behind the Scene pills
    project-card.html      # project cards for configured project tags
    macademia/
      brush.html                  # matcha brushstroke SVG
      hanko.html                  # default square-seal mark (override in site layouts/ if desired)
      section-divider.html        # caps label · hairline · matcha link
      section-config.html         # lookup helper for section class/name
      section-name.html           # section display name
      self-authors.html           # normalized site-owner author list
      project-items.html          # single-source normalized project item list
      project-is-tag.html         # tests whether a tag is a configured project (urlize-normalized)
      project-label.html          # display label for a project tag
      project-summary.html        # summary for a project tag
      project-tags.html           # configured project tag list
      project-tags-from-page.html # configured project tags present on a page
      project-url.html            # canonical /tags/<tag>/ URL
```

CSS lives at `static/css/site.css` (single file, no preprocessor). Palette tokens are CSS variables on `:root` — override them via `custom_css` rather than editing `site.css`.

## Footer

```toml
copyright = "&copy; Ada Lovelace 2020 - {year}"   # {year} is replaced with the build year

[[params.macademia.footer.links]]
  name = "Privacy"
  url  = "/privacy/"
```

## Adding a new section

1. Create `content/<section>/_index.md` (and child pages as needed).
2. Add `[params.macademia.sections.<section>]` with `class` and `name` (this also enables search indexing automatically).
3. Add a `[[menu.main]]` entry pointing to `/<section>/`.
