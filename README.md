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

1. Create `src/projects/<name>/index.html` (or `index.md`).
2. Start it with front matter:

   ```yaml
   ---
   title: "My Project"                 # browser tab: "Isabell Nordmark | My Project"
   order: 7                            # position on the homepage
   card_title: "My Project (longer title for the card)"
   card_image: /assets/my-project/cover.png
   # card_image_contain: true          # fit the image instead of cropping it
   # description: "..."                # search engines and link previews
   # share_image: /assets/my-project/share.jpg
   # scripts: [/scripts/image-viewer.js]
   # hidden: true                      # keep it off the homepage
   ---
   ```
3. Write the page content below it, without `<html>`, `<head>`, header or footer.

The homepage card appears automatically. To leave the shared layout out entirely (like `projects/robust/`), set `layout: false`.
