// Content blocks for project pages, used as Nunjucks tags inside Markdown files.
// Each block writes the HTML and classes, so a page only holds its words and pictures.
// See "Writing a project page" in README.md for how to use them.

import markdownIt from "markdown-it";

const md = markdownIt({ html: true });

// The page itself is Markdown, so its HTML must have no blank lines:
// a blank line would end the HTML block and turn the rest back into Markdown.
const html = (string) => string.replace(/\n\s*\n/g, "\n").trim();

const escape = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Nunjucks hands keyword arguments (name="value") over as a last object argument.
const splitArgs = (args) => {
  const last = args.at(-1);
  if (last && typeof last === "object" && last.__keywords) {
    return [args.slice(0, -1), last];
  }
  return [args, {}];
};

const block = (classes, content) =>
  html(`<div class="${classes}">\n${md.render(content.trim())}\n</div>`);

const COLUMN = "<!--column-->";

// "Part 1: The Idea" -> "part-1-the-idea", for links to a section.
const slug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function blocks(eleventyConfig) {
  eleventyConfig.addFilter("md_inline", (text) => md.renderInline(String(text ?? "")));

  // Finds the sections of a rendered page, for the row of links under a project's title.
  eleventyConfig.addFilter("section_links", (content) =>
    [...String(content).matchAll(/<section class="page stack" id="([^"]+)">\s*<div class="section-title"><h3>(.*?)<\/h3>/g)].map(
      ([, id, title]) => ({ id, title }),
    ),
  );

  // {% section "Title" %} ... {% endsection %}
  // A section of the page, opened by a title with a rule under it.
  // Text written straight inside it is kept to a comfortable reading width.
  eleventyConfig.addPairedShortcode("section", (content, title) =>
    html(`<section class="page stack"${title ? ` id="${slug(title)}"` : ""}>
${title ? `<div class="section-title"><h3>${md.renderInline(title)}</h3></div>` : ""}
${md.render(content.trim())}
</section>`),
  );

  // {% split %} left {% column %} right {% endsplit %}
  // Two columns side by side, stacked on narrow screens.
  // {% split "narrow-wide" %} puts text beside a wider figure.
  // {% split "keep" %} stays side by side on narrow screens too.
  eleventyConfig.addPairedShortcode("split", (content, variant) => {
    const columns = content.split(COLUMN).map((column) => block("flow", column));
    const classes = ["split", variant && `split--${variant}`].filter(Boolean).join(" ");
    return html(`<div class="${classes}">\n${columns.join("\n")}\n</div>`);
  });
  eleventyConfig.addShortcode("column", () => COLUMN);

  // {% half %} ... {% endhalf %}: a block half the page wide.
  eleventyConfig.addPairedShortcode("half", (content) => block("half flow", content));

  // {% callout %} ... {% endcallout %}: large text, such as a research question.
  eleventyConfig.addPairedShortcode("callout", (content) => block("highlight-text flow", content));

  // {% quote %} ... {% endquote %}: a quotation set off by a line at its side.
  eleventyConfig.addPairedShortcode("quote", (content) =>
    html(`<blockquote class="quote flow">\n${md.render(content.trim())}\n</blockquote>`),
  );

  // {% small %} ... {% endsmall %}: text in the small size, such as notes and lists under a figure.
  eleventyConfig.addPairedShortcode("small", (content) => block("text_small flow", content));

  // {% references %} 1. ... {% endreferences %}: a numbered list shown as [1], [2]...
  eleventyConfig.addPairedShortcode("references", (content) => block("references", content));

  // {% panels %} {% figure ... %} ... {% endpanels %}: small figures in a grid.
  // {% panels "three" %} for three across, {% panels "views" %} for a narrow and a wide column.
  eleventyConfig.addPairedShortcode("panels", (content, variant) => {
    const classes = ["panel-grid", variant && `panel-grid-${variant}`].filter(Boolean).join(" ");
    return html(`<div class="${classes}">\n${content.trim()}\n</div>`);
  });

  // {% figure src="/assets/a.png", alt="What it shows", caption="Figure: ..." %}
  // An image that opens larger when clicked, with an optional caption.
  //   large   a bigger image to open instead of src
  //   class   classes for the image, such as "diagram"
  //   zoom    set to false for an image that does not open larger
  // src and alt can be lists, for several images under one caption.
  eleventyConfig.addShortcode("figure", (...args) => {
    const [positional, options] = splitArgs(args);
    const { src = positional[0], caption = positional[1], large, zoom = true } = options;
    const sources = [src].flat();
    const captionText = caption ? md.renderInline(String(caption)) : "";
    // Without alt text, the caption (minus "Figure:") names the image.
    const fallbackAlt = String(caption ?? "").replace(/^Figure:\s*/i, "").replace(/<[^>]+>|\*\*/g, "");
    const alts = [options.alt ?? fallbackAlt].flat();
    const images = sources.map((source, i) => {
      const img = `<img src="${escape(source)}" alt="${escape(alts[i] ?? alts[0])}"${options.class ? ` class="${escape(options.class)}"` : ""} loading="lazy" decoding="async" />`;
      return zoom ? `<a href="${escape(large ?? source)}" class="zoomable">${img}</a>` : img;
    });
    return html(`<figure>
${images.join("\n")}
${captionText ? `<figcaption class="fig_text">${captionText}</figcaption>` : ""}
</figure>`);
  });

  // {% chart src="/alz/sankey/chart.html", image="/assets/chart.png", alt="…", caption="Figure: …" %}
  // A picture of an interactive chart, with a link that opens the chart itself.
  // Works on every screen, unlike a chart squeezed into the page.
  eleventyConfig.addShortcode("chart", (...args) => {
    const [, { src, image, alt = "", caption }] = splitArgs(args);
    return html(`<figure class="chart">
<a href="${escape(image)}" class="zoomable"><img src="${escape(image)}" alt="${escape(alt)}" loading="lazy" decoding="async" /></a>
<figcaption class="fig_text">${caption ? md.renderInline(String(caption)) + " " : ""}<a href="${escape(src)}" class="chart-link">Open the interactive chart</a></figcaption>
</figure>`);
  });

  // {% embed src="/alz/sankey/chart.html", title="What it shows", caption="Figure: ..." %}
  // Another page shown inside this one, such as an interactive chart.
  // Not lazy-loaded: the Sankey charts stay blank on phones when they are.
  eleventyConfig.addShortcode("embed", (...args) => {
    const [, { src, title, caption, class: classes = "interactive-sankey" }] = splitArgs(args);
    return html(`<figure>
<iframe src="${escape(src)}" title="${escape(title)}" class="${escape(classes)}"></iframe>
${caption ? `<figcaption class="fig_text">${md.renderInline(String(caption))}</figcaption>` : ""}
</figure>`);
  });

  // {% sequence "Sequence A", "The Foyer & Gathering Space" %}: a heading with a small label above it.
  eleventyConfig.addShortcode("sequence", (label, title) =>
    html(`<div class="sequence-header">
<span class="text_small">${md.renderInline(label)}</span>
<h4>${md.renderInline(title)}</h4>
</div>`),
  );
}
