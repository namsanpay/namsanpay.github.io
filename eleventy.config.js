import fs from "node:fs";

// IndexNow(빙·네이버 색인 알림) 인증 키 — src/<키>.txt 파일과 같은 값
const INDEXNOW_KEY = "a62d1c199abcf5bdaf5991f846bc490f";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" });
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });
  eleventyConfig.addPassthroughCopy({ [`src/${INDEXNOW_KEY}.txt`]: `${INDEXNOW_KEY}.txt` });
  eleventyConfig.ignores.add("src/insights/_*.md");
  eleventyConfig.addGlobalData("buildVer", () => Date.now().toString(36));

  // 실무 Q&A: src/insights 폴더의 .md 파일 (파일명이 _ 로 시작하거나 draft: true 이면 제외)
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/insights/*.md")
      .filter((p) => !p.page.inputPath.split("/").pop().startsWith("_"))
      .filter((p) => !p.data.draft)
      .sort((a, b) => b.date - a.date || (a.data.no || "").localeCompare(b.data.no || ""))
  );

  eleventyConfig.addFilter("ymd", (d) => {
    const dt = new Date(d);
    const p = (n) => String(n).padStart(2, "0");
    return `${dt.getFullYear()}.${p(dt.getMonth() + 1)}.${p(dt.getDate())}`;
  });
  eleventyConfig.addFilter("iso", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("byId", (arr, id) => (arr || []).find((x) => x.id === id));
  eleventyConfig.addFilter("postByNo", (posts, no) => (posts || []).find((p) => p.data.no === no));
  eleventyConfig.addFilter("prevNext", (posts, url) => {
    const i = posts.findIndex((p) => p.url === url);
    return { newer: i > 0 ? posts[i - 1] : null, older: i >= 0 && i < posts.length - 1 ? posts[i + 1] : null };
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
