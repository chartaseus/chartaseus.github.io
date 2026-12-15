export default {
  permalink: function ({ title, slug, page }) {
    if (page.inputPath !== "./src/posts/index.md") return `/posts/${slug || this.slugify(title)}/`;
  },
	layout: "base.html"
};
