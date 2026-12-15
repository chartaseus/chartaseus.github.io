export default {
  permalink: function ({ title, slug, page }) {
    if (page.inputPath !== "./src/notes/index.md") return `/notes/${slug || this.slugify(title)}/`;
  },
	layout: "post.md"
};
