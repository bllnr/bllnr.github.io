// Eleventy builds src/ into _site/, which is what GitHub Pages serves.
//
// Run `npm start` for a local preview with live reload, `npm run build` for a one-off build.

import blocks from "./config/blocks.js";

export default function (eleventyConfig) {
  // Content blocks for project pages: {% section %}, {% split %}, {% figure %} and more.
  eleventyConfig.addPlugin(blocks);

  // Static files are copied to the output unchanged.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/scripts");
  eleventyConfig.addPassthroughCopy("src/styling");
  eleventyConfig.addPassthroughCopy("src/contact/*.js");
  eleventyConfig.addPassthroughCopy("src/projects/**/*.js");
  eleventyConfig.addPassthroughCopy("src/projects/colorThemeGenerator/generator");

  // Self-contained pages that are copied as-is, not run through the layout.
  eleventyConfig.addPassthroughCopy("src/alz/sankey");
  eleventyConfig.addPassthroughCopy("src/projects/robust/demo");
  eleventyConfig.addPassthroughCopy("src/projects/robust/project-assets");
  eleventyConfig.ignores.add("src/alz/sankey/**");
  eleventyConfig.ignores.add("src/projects/robust/demo/**");
  eleventyConfig.ignores.add("src/assets/**");

  // Every project page is tagged "projects" (see src/projects/projects.json).
  // This list, sorted by each page's `order`, builds the homepage grid.
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi
      .getFilteredByTag("projects")
      .filter((page) => !page.data.hidden)
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999)),
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
