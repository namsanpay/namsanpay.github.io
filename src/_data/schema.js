// 구조화 데이터(JSON-LD) — 실제 화면 내용과 일치하는 것만 넣습니다.
import site from "./site.js";
const tel = (s) => (s || "").split("~")[0];
export default {
  org: {
    "@context": "https://schema.org",
    "@type": ["Organization", "LegalService"],
    "@id": `${site.url}/#org`,
    name: site.center,
    alternateName: ["NAMSAN CASE", "남산케이스", "노무법인 남산 개별분쟁 해결센터"],
    parentOrganization: { "@type": "Organization", name: site.name, url: site.mainSite },
    url: `${site.url}/`,
    logo: `${site.url}/assets/brand/apple-touch-icon.png`,
    image: `${site.url}/assets/brand/og.png`,
    description: site.description,
    telephone: tel(site.phone),
    email: site.email,
    sameAs: [site.mainSite, site.paySite],
    areaServed: { "@type": "Country", name: "대한민국" },
    address: {
      "@type": "PostalAddress", addressCountry: "KR",
      addressRegion: site.offices[0].region, addressLocality: site.offices[0].locality, streetAddress: site.offices[0].street,
    },
    knowsAbout: ["직장 내 괴롭힘 외부조사", "직장 내 성희롱 외부조사", "징계조사", "징계·해고 자문", "저성과자 관리", "근로자성 분쟁", "인력 구조조정", "노동위원회 사건 대응"],
  },
};
