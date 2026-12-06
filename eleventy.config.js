import fs from "node:fs";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" });
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });
  // IndexNow(빙·네이버 색인 알림) 인증 키 파일
  eleventyConfig.addPassthroughCopy({ "src/47c7c3834c9dc3a29c446253bb64f51b.txt": "47c7c3834c9dc3a29c446253bb64f51b.txt" });
  eleventyConfig.ignores.add("src/posts/_*.md");
  // 배포할 때마다 디자인 파일 주소를 바꿔 브라우저가 옛 파일을 쓰지 않게 함
  eleventyConfig.addGlobalData("buildVer", () => Date.now().toString(36));
  eleventyConfig.addFilter("won", (n) => Number(n).toLocaleString("ko-KR") + "원");
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));

  // 게시글: src/posts 폴더의 .md 파일 (파일명이 _ 로 시작하면 제외)
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/posts/*.md")
      .filter((p) => !p.page.inputPath.split("/").pop().startsWith("_"))
      .filter((p) => !p.data.draft)
      .sort((a, b) => b.date - a.date)
  );

  // 게시글 200편 시리즈의 글 번호 참조: {% rel "21,22" %}
  // 이미 게시된 글만 " (관련 글: 제목)" 링크로 바꾸고, 미게시·보류 글은 아무것도 출력하지 않음
  // 번호 → 주소 대응표: src/_data/guideMap.json
  const guideMap = JSON.parse(fs.readFileSync("src/_data/guideMap.json", "utf8"));
  const postInfo = (slug) => {
    const f = `src/posts/${slug}.md`;
    if (!fs.existsSync(f)) return null;
    const fm = (fs.readFileSync(f, "utf8").match(/^---\n([\s\S]*?)\n---/) || [])[1] || "";
    if (/^draft:\s*true\s*$/m.test(fm)) return null;
    const t = (fm.match(/^title:\s*"?(.*?)"?\s*$/m) || [])[1];
    return t ? { url: `/board/${slug}/`, title: t.replace(/\\"/g, '"') } : null;
  };
  eleventyConfig.addShortcode("rel", (nums) => {
    const links = String(nums)
      .split(",")
      .map((n) => guideMap[n.trim()])
      .filter(Boolean)
      .map(postInfo)
      .filter(Boolean)
      .map((p) => `<a href="${p.url}">${p.title}</a>`);
    return links.length ? ` (관련 글: ${links.join(", ")})` : "";
  });

  eleventyConfig.addFilter("ymd", (d) => {
    const dt = new Date(d);
    const p = (n) => String(n).padStart(2, "0");
    return `${dt.getFullYear()}.${p(dt.getMonth() + 1)}.${p(dt.getDate())}`;
  });
  // 한국시간 기준 날짜 (예: 2026.12.06) — 글 상단 작성일·수정일 표시용
  eleventyConfig.addFilter("kdate", (d) => {
    const k = new Date(new Date(d).getTime() + 9 * 3600 * 1000);
    const p = (n) => String(n).padStart(2, "0");
    return `${k.getUTCFullYear()}.${p(k.getUTCMonth() + 1)}.${p(k.getUTCDate())}`;
  });
  eleventyConfig.addFilter("kiso", (d) => {
    const k = new Date(new Date(d).getTime() + 9 * 3600 * 1000);
    return k.toISOString().slice(0, 10);
  });
  eleventyConfig.addFilter("iso", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("excerpt", (html = "") =>
    html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120)
  );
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
