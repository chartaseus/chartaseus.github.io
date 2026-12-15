export default async function (eleventyConfig) {
  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setLiquidOptions({
    jsTruthy: true,
    timezoneOffset: -420,
  });
  eleventyConfig.addPassthroughCopy("**/files");
  eleventyConfig.addPassthroughCopy("src/assets");
	eleventyConfig.addPairedShortcode("figure", function (image, caption) {
    return `<figure>
${image}<figcaption>${caption}</figcaption>
</figure>`;
	});
}
