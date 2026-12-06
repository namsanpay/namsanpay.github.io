// 홈페이지 기본 정보 — 빈 값("")인 항목은 화면에 표시되지 않습니다.
// 연락처는 노무법인 남산 공식 대표 연락처(남산PAY와 동일). 사건 담당 노무사가 정해지면 contact.name 등을 채웁니다.
export default {
  name: "노무법인 남산",
  center: "남산 개별분쟁 해결센터",
  brand: "NAMSAN CASE",
  url: "https://namsancase.com",
  title: "남산 개별분쟁 해결센터 | 노무법인 남산",
  tagline: "기업의 인사분쟁, 조사부터 해결까지.",
  description: "직장 내 괴롭힘·성희롱 외부조사, 징계·해고, 저성과자 관리, 근로자성 분쟁, 인력 구조조정 및 노동위원회 대응.",

  phone: "02-585-7747~8",
  email: "namsan@namsanhr.com",
  fax: "02-585-7743",
  hours: "평일 09:00 – 18:00 (점심 12:00 – 13:00)",
  contact: { name: "", phone: "", email: "" }, // 사건 상담 담당 노무사 — 대표 확인 후 기재
  mainSite: "https://www.namsanhr.com",
  paySite: "https://namsanpay.com",
  ceo: "정규형",
  bizNo: "",
  offices: [
    { label: "서울 본사", region: "서울특별시", locality: "중구", street: "삼일대로 363 장교빌딩 2601호", address: "서울특별시 중구 삼일대로 363 장교빌딩 2601호, 2602호 (서울지방고용노동청 26층)", phone: "02-585-7747~8", fax: "02-585-7743" },
    { label: "당진 지사", region: "충청남도", locality: "당진시", street: "무수동로 20 홍헌빌딩 3층", address: "충남 당진시 무수동로 20 홍헌빌딩 3층", phone: "041-357-7955~6", fax: "041-357-7743" },
  ],

  categories: ["괴롭힘", "성희롱", "징계조사", "저성과자", "근로자성", "구조조정", "노동위원회"],

  privacyOfficer: "",
  privacyRetention: "",
  naverVerification: "",
  googleVerification: "",
  ga4Id: "",
};
