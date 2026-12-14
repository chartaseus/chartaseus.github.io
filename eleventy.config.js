export default async function (eleventyConfig) {
	eleventyConfig.setInputDirectory("src");
	eleventyConfig.addPassthroughCopy("**/files");
	eleventyConfig.addPairedShortcode("figure", function (image, caption) {
    return `<figure>
${image}<figcaption>${caption}</figcaption>
</figure>`;
	});
}
