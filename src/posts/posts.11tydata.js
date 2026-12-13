export default {
	permalink: function ({ title, slug }) {
		return `/posts/${slug || this.slugify(title)}/`;
	},
};
