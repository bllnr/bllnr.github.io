# bllnr.github.io

My portfolio, built with [Eleventy](https://www.11ty.dev/). Source files live in `src/`; Eleventy builds them into `_site/`, and GitHub Actions publishes that on every push to `main`.

## Working on the site

```
npm install      # once
npm start        # preview at http://localhost:8080, reloads on save
npm run build    # one-off build into _site/
```

## Where things are

| What | Where |
| --- | --- |
| `<head>`, header, footer | `src/_includes/layouts/base.njk`, `src/_includes/partials/` |
| Site name, URL, nav links | `src/_data/site.js` |
| Homepage project card | `src/_includes/partials/project-card.njk` |
| Colors, spacing, font sizes | `src/styling/tokens.css` |
| Layout classes | `src/styling/layout.css` |
| Header, footer, cards, figures, forms | `src/styling/components.css` |
| Images, PDFs | `src/assets/` |

A page only holds its own content. The shared parts come from the layout.

## Laying out a page

Every section is a `.page.stack`: it sits at the page's width with its blocks under each other. Inside it:

```html
<section class="page stack">
    <div class="section-title"><h3>Project Idea</h3></div>

    <p class="half">A block half the page wide.</p>

    <div class="split">                       <!-- two side by side -->
        <div>Left</div>
        <div>Right</div>
    </div>

    <div class="split split--narrow-wide">    <!-- text beside a wider figure -->
        <div>Text</div>
        <div>Figure</div>
    </div>
</section>
```

Everything stacks into one column below 1000px wide. Add `split--keep` to keep a pair side by side on phones too. For a figure with a caption that opens larger on click, wrap the image in `<a href="large.jpg" class="zoomable">` and put `<p class="fig_text">` under it.

## Adding a project

1. Create `src/projects/<name>/index.md` and put its pictures in `src/assets/<name>/`.
2. Start it with front matter:

   ```yaml
   ---
   layout: layouts/project.njk
   title: "My Project"                 # browser tab: "Isabell Nordmark | My Project"
   heading: "My Project"               # big title on the page (defaults to title)
   subtitle: "What it is about"
   meta:                               # small lines under the title; **bold** works
     - "**MSc Thesis in Something**"
     - "School | Year: 26"
   # hero:                             # large images under the title: one fills the width,
   #   - src: /assets/my-project/a.jpg #   two sit side by side
   #     alt: "What the image shows"
   # facts:                            # key results in large type under the title
   #   - value: "0.70"
   #     label: "AUC for the model"
   # contents: true                    # links to each section under the title
   order: 7                            # position on the homepage
   card_title: "My Project"
   card_summary: "One line about it"
   card_meta: "MSc thesis · 2026"      # small grey line
   # card_group: "Architecture"        # homepage heading it goes under (default "Software")
   # card_featured: true               # show it wide, above the groups
   card_image: /assets/my-project/cover.png
   # card_image_contain: true          # fit the image instead of cropping it
   # card_color: "blue-1"              # color behind the card, any name from tokens.css
   # card_image_tint: true             # for a drawing on a white background
   # description: "..."                # search engines and link previews
   # share_image: /assets/my-project/share.jpg
   # hidden: true                      # keep it off the homepage
   ---
   ```
3. Write the page below it in Markdown, using the blocks in the next part.

The homepage card appears automatically. For a page with its own hero (like `projects/robust/`), set `layout: layouts/base.njk`, which keeps only the header and footer. To leave the shared layout out entirely, set `layout: false` and write a whole HTML page.

## Writing a project page

The text is Markdown: a blank line starts a new paragraph, `**bold**`, `*italic*`, `[a link](/alz/)`, `- ` for a list and `1. ` for a numbered list. `###` is a heading inside a section, `####` a smaller one. Start every line at the left edge: an indented line is shown as code.

The blocks below, written `{% ... %}`, lay the page out. `src/projects/swBsc/index.md` and `src/projects/archMsc/index.md` use all of them.

| Block | What it makes |
| --- | --- |
| `{% section "Title" %} … {% endsection %}` | A part of the page, with a title and a line under it. Everything else goes inside one. |
| `{% split %} left {% column %} right {% endsplit %}` | Two columns, one under the other on phones. `{% split "narrow-wide" %}` makes the right one wider; `{% split "keep" %}` keeps them side by side on phones. |
| `{% half %} … {% endhalf %}` | A block half the page wide. |
| `{% figure src="/assets/a.png", caption="Figure: …" %}` | An image that opens larger when clicked. Also `alt="…"` (what the image shows, for screen readers; the caption is used when left out), `large="/assets/big.png"` (open a bigger image), `class="diagram"`, `zoom=false`. |
| `{% panels %} {% figure … %} … {% endpanels %}` | Small figures in a grid, two across. `{% panels "three" %}` for three across, `{% panels "views" %}` for a narrow and a wide column. |
| `{% chart src="/alz/sankey/chart.html", image="/assets/chart.png", alt="…", caption="…" %}` | A picture of an interactive chart, with a link that opens the chart. Works on phones, where a chart squeezed into the page does not. |
| `{% embed src="/alz/sankey/chart.html", title="…", caption="…" %}` | Another page shown inside this one. |
| `{% callout %} … {% endcallout %}` | Large coloured text, such as a research question. |
| `{% quote %} … {% endquote %}` | A quotation, in italics with a line beside it. |
| `{% small %} … {% endsmall %}` | Small print right under what it belongs to, such as a numbered list or a legend. |
| `{% sequence "SEQUENCE A", "The Foyer" %}` | A heading with a small label above it. |
| `{% references %} 1. … {% endreferences %}` | A numbered list shown as [1], [2]… |

For example:

```md
{% section "Method" %}

{% split %}
### Data Collection

Data was sourced from …
{% column %}
{% figure src="/assets/my-project/data.png", caption="Figure: Where the data comes from." %}
{% endsplit %}

{% endsection %}
```

Text written straight inside a section, not in a split, keeps to one column about 670px wide, which is easier to read than a full-width line. Use a split to put a figure beside the text it explains.

A table, or anything else Markdown has no way to write, can go in as plain HTML.
