export type Locale = "en" | "th";

/**
 * English source of truth for every visible string on the landing page.
 * `Dictionary` is derived from this object so the Thai dictionary is guaranteed
 * to stay in sync (same keys / shape) — TypeScript will error if it drifts.
 */
const en = {
  nav: {
    hireAsOwner: "Hire as owner",
    findHelper: "Find a Helper",
    links: [
      { href: "#why", label: "Why krib" },
      { href: "#how", label: "How it works" },
      { href: "#rules", label: "Rules" },
      { href: "#warranty", label: "Warranty" },
      { href: "#invite", label: "Invite & Earn" },
    ],
  },
  hero: {
    titleLine1: "Trust and Quality.",
    titleLine2: "Skill Made Visible.",
    subtitle:
      "Find trusted Helpers with visible skills, clear job terms, and real work profiles so hiring feels less like a gamble.",
    alt: "Homeowner welcoming a Helper at the door",
  },
  why: {
    title: "Why krib",
    subtitle:
      "We connect you with verified professionals who deliver exceptional service. Our platform ensures quality, reliability, and peace of mind for every job.",
    cards: [
      {
        title: "Real Work Score",
        body: "See real work profiles before you hire. View Helper skills, service scope, Do & Don’t, price, rating, and work history before making a decision.",
      },
      {
        title: "Secure Payment",
        body: "Your payment is held safely until the job is approved. Pay through the app. Payment is held securely and released only after the work process is completed.",
      },
      {
        title: "Fair Protection",
        body: "Warranty and refund support when work doesn’t go as planned. Request rework first. If unresolved, krib helps settle it fairly.",
      },
    ],
  },
  how: {
    title: "How it works",
    subtitle:
      "Learn how our process works to keep your workflow secure from start to finish.",
    steps: [
      { title: "Choose with confidence", alt: "Browse helpers and submit an offer with confidence" },
      { title: "Pay safely, start clearly", alt: "Verify identity and pay securely through the app" },
      { title: "Approve and stay protected", alt: "Approve completed work and stay protected" },
    ],
    cta: "Read Owner quick guide PDF",
  },
  rules: {
    title: "Rules & Fees",
    subtitle: "Clear rules before you hire. No hidden bank charges from krib.",
    feeCards: [
      {
        chip: "> 48 Hrs.",
        title: "Cancel more than 48 hours before the job",
        body: "5% cancellation charge. 95% refund to your original payment method.",
      },
      {
        chip: "< 48 Hrs.",
        title: "Cancel within 48 hours",
        body: "50% refund. The other 50% is paid to the Helper for late cancellation.",
      },
      {
        title: "Helper no-show",
        body: "Get a 100% refund if the Helper does not arrive within the agreed time window.",
      },
    ],
    infoCards: [
      {
        title: "Owner no-show",
        body: "If the Helper arrives and waits as required, the job may be closed in full.",
      },
      {
        title: "No hidden withdrawal fee",
        body: "No hidden withdrawal fee — krib does not charge Owner or Helper withdrawal fees.",
      },
    ],
    cta: "Read full rules PDF",
  },
  warranty: {
    title: "Warranty",
    subtitle:
      "If work is not as agreed after two claim rounds, krib helps both sides negotiate a fair refund outcome automatically.",
    steps: [
      { label: "Approve Work", alt: "Approve completed work with confidence" },
      { label: "Claim up to 2 Times", alt: "Claim warranty support up to two times" },
      { label: "Fair Refund Support", alt: "Fair refund support when work is not as agreed" },
    ],
    cta: "Read full warranty guide PDF",
  },
  invite: {
    title: "Invite & Earn",
    ownerPrefix: "Invite a new Owner:",
    ownerReward: "earn 100 THB.",
    helperPrefix: "Invite a new Helper:",
    helperReward: "earn 300 THB.",
    subtitle: "Guide them to complete sign-up and get rewarded.",
    referralCta: "Read referral guide PDF",
    alt: "Krib mascots celebrating referral rewards",
  },
  footer: {
    columns: [
      { title: "Home", items: ["Hire as Owner", "Become a Helper"] },
      {
        title: "Legal / Policy",
        items: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Refund/Dispute"],
      },
      { title: "Download", items: ["Android / iphone", "Brand guideline"] },
      { title: "Our channels", items: ["Facebook", "Tiktok", "Line OA", "Youtube"] },
      {
        title: "Company",
        items: ["kribwork.skill Co.,ltd.", "Email: krib@kribwork.com", "TAX ID: 0125567035020"],
      },
    ],
      copyright: "© 2026 Krib. All rights reserved.",
  },
};

/**
 * Shape shared by every locale. Derived from `en`, so the Thai dictionary must
 * match it exactly — TypeScript errors on any drift between the two.
 */
export type Dictionary = typeof en;

const th: Dictionary = {
  nav: {
    hireAsOwner: "จ้างในฐานะเจ้าของบ้าน",
    findHelper: "ค้นหาผู้ช่วยงาน",
    links: [
      { href: "#why", label: "ทำไม krib" },
      { href: "#how", label: "วิธีการใช้งาน" },
      { href: "#rules", label: "กฎกติกา" },
      { href: "#warranty", label: "การรับประกัน" },
      { href: "#invite", label: "เชิญและรับรางวัล" },
    ],
  },
  hero: {
    titleLine1: "ความไว้วางใจและคุณภาพ",
    titleLine2: "ทำทักษะให้ประจักษ์",
    subtitle:
      "ค้นหาผู้ช่วยงานที่ไว้วางใจได้ พร้อมทักษะที่มองเห็นชัดเจน เงื่อนไขงานที่ตรงไปตรงมา และประวัติการทำงานจริง ให้การจ้างงานไม่ใช่การเสี่ยงโชคอีกต่อไป",
    alt: "เจ้าของบ้านต้อนรับผู้ช่วยงานที่หน้าประตู",
  },
  why: {
    title: "ทำไม krib",
    subtitle:
      "เราเชื่อมต่อคุณกับผู้เชี่ยวชาญที่ผ่านการตรวจสอบแล้ว เพื่อมอบบริการที่เป็นเลิศ แพลตฟอร์มของเรารับประกันคุณภาพ ความน่าเชื่อถือ และความสบายใจในทุกการจ้างงาน",
    cards: [
      {
        title: "คะแนนงานจริง",
        body: "ดูประวัติการทำงานจริงก่อนตัดสินใจจ้าง ตรวจสอบทักษะ ขอบเขตการให้บริการ สิ่งที่ทำและไม่ทำ ราคา คะแนนรีวิว และประวัติการทำงานของผู้ช่วยงานก่อนตัดสินใจ",
      },
      {
        title: "การชำระเงินปลอดภัย",
        body: "เงินของคุณจะถูกเก็บไว้อย่างปลอดภัยจนกว่างานจะได้รับการอนุมัติ ชำระผ่านแอป เงินจะถูกเก็บไว้อย่างปลอดภัยและปล่อยให้เฉพาะเมื่อกระบวนการทำงานเสร็จสมบูรณ์",
      },
      {
        title: "การคุ้มครองที่เป็นธรรม",
        body: "บริการรับประกันและคืนเงินเมื่องานไม่เป็นไปตามที่วางไว้ แจ้งขอแก้งานก่อน หากยังไม่ได้รับการแก้ไข krib จะช่วยไกล่เกลี่ยให้เป็นธรรม",
      },
    ],
  },
  how: {
    title: "วิธีการใช้งาน",
    subtitle: "เรียนรู้ขั้นตอนการทำงานของเราเพื่อให้การทำงานของคุณปลอดภัยตั้งแต่ต้นจนจบ",
    steps: [
      { title: "เลือกอย่างมั่นใจ", alt: "ท่องดูผู้ช่วยงานและส่งข้อเสนออย่างมั่นใจ" },
      { title: "ชำระปลอดภัย เริ่มต้นชัดเจน", alt: "ยืนยันตัวตนและชำระเงินอย่างปลอดภัยผ่านแอป" },
      { title: "อนุมัติแล้วได้รับการคุ้มครอง", alt: "อนุมัติงานที่เสร็จแล้วและได้รับการคุ้มครอง" },
    ],
    cta: "อ่านคู่มือฉบับย่อสำหรับเจ้าของบ้าน (PDF)",
  },
  rules: {
    title: "กฎกติกาและค่าธรรมเนียม",
    subtitle: "กฎกติกาที่ชัดเจนก่อนจ้าง ไม่มีค่าธรรมเนียมธนาคารแอบแฝงจาก krib",
    feeCards: [
      {
        chip: "> 48 ชม.",
        title: "ยกเลิกก่อนเวลางานมากกว่า 48 ชั่วโมง",
        body: "เก็บค่ายกเลิก 5% คืนเงิน 95% ไปยังวิธีการชำระเงินเดิมของคุณ",
      },
      {
        chip: "< 48 ชม.",
        title: "ยกเลิกภายใน 48 ชั่วโมง",
        body: "คืนเงิน 50% อีก 50% จ่ายให้ผู้ช่วยงานสำหรับการยกเลิกล่าช้า",
      },
      {
        title: "ผู้ช่วยงานไม่มาตามนัด",
        body: "รับเงินคืน 100% หากผู้ช่วยงานไม่มาถึงภายในช่วงเวลาที่ตกลงกันไว้",
      },
    ],
    infoCards: [
      {
        title: "เจ้าของบ้านไม่อยู่",
        body: "หากผู้ช่วยงานมาถึงและรอตามที่กำหนด งานอาจถูกปิดโดยเรียกค่าจ้างเต็มจำนวน",
      },
      {
        title: "ไม่มีค่าถอนเงินแอบแฝง",
        body: "ไม่มีค่าถอนเงินแอบแฝง — krib ไม่เรียกเก็บค่าธรรมเนียมการถอนเงินจากเจ้าของบ้านหรือผู้ช่วยงาน",
      },
    ],
    cta: "อ่านกฎกติกาฉบับเต็ม (PDF)",
  },
  warranty: {
    title: "การรับประกัน",
    subtitle:
      "หากงานไม่เป็นไปตามที่ตกลงหลังรอบการร้องเรียนสองครั้ง krib จะช่วยให้ทั้งสองฝ่ายเจรจาต่อรองผลการคืนเงินที่เป็นธรรมโดยอัตโนมัติ",
    steps: [
      { label: "อนุมัติงาน", alt: "อนุมัติงานที่เสร็จแล้วอย่างมั่นใจ" },
      { label: "ร้องเรียนได้สูงสุด 2 ครั้ง", alt: "ร้องขอการรับประกันได้สูงสุดสองครั้ง" },
      { label: "ช่วยเหลือการคืนเงินอย่างเป็นธรรม", alt: "ช่วยเหลือเรื่องการคืนเงินอย่างเป็นธรรมเมื่องานไม่เป็นไปตามที่ตกลง" },
    ],
    cta: "อ่านคู่มือการรับประกันฉบับเต็ม (PDF)",
  },
  invite: {
    title: "เชิญและรับรางวัล",
    ownerPrefix: "เชิญเจ้าของบ้านใหม่:",
    ownerReward: "รับ 100 บาท",
    helperPrefix: "เชิญผู้ช่วยงานใหม่:",
    helperReward: "รับ 300 บาท",
    subtitle: "ชวนให้พวกเขาสมัครให้สำเร็จแล้วรับรางวัล",
    referralCta: "อ่านคู่มือการชวน (PDF)",
    alt: "มาสคอต krib ฉลองรางวัลการชวน",
  },
  footer: {
    columns: [
      { title: "หน้าแรก", items: ["จ้างในฐานะเจ้าของบ้าน", "สมัครเป็นผู้ช่วยงาน"] },
      {
        title: "ข้อกำหนด / นโยบาย",
        items: ["นโยบายความเป็นส่วนตัว", "เงื่อนไขการให้บริการ", "นโยบายคุกกี้", "คืนเงิน / ร้องเรียน"],
      },
      { title: "ดาวน์โหลด", items: ["Android / iPhone", "แนวทางแบรนด์"] },
      { title: "ช่องทางของเรา", items: ["Facebook", "Tiktok", "Line OA", "Youtube"] },
      {
        title: "บริษัท",
        items: ["kribwork.skill Co.,ltd.", "อีเมล: krib@kribwork.com", "เลขประจำตัวผู้เสียภาษี: 0125567035020"],
      },
    ],
    copyright: "© 2026 Krib. สงวนลิขสิทธิ์",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, th };

export const localeLabels: Record<Locale, { code: Locale; label: string; flag: string }> = {
  en: { code: "en", label: "EN", flag: "🇺🇸" },
  th: { code: "th", label: "TH", flag: "🇹🇭" },
};
