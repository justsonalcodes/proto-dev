export type Locale = "en" | "th";

/**
 * English source of truth for every visible string on the landing page.
 * `Dictionary` is derived from this object so the Thai dictionary is guaranteed
 * to stay in sync (same keys / shape) — TypeScript will error if it drifts.
 */
const en = {
  navOwner: {
    roleLabel: "Owner",
    cta: "Find a Helper",
    links: [
      { href: "#why", label: "Why krib" },
      { href: "#how", label: "How it works" },
      { href: "#rules", label: "Rules" },
      { href: "#warranty", label: "Warranty" },
      { href: "#invite", label: "Invite & Earn" },
    ],
  },
  navHelper: {
    roleLabel: "Helper",
    cta: "Get the App",
    links: [
      { href: "#why", label: "Why krib" },
      { href: "#how", label: "How it start" },
      { href: "#get-jobs", label: "Get Jobs" },
      { href: "#get-paid", label: "Get Paid" },
      { href: "#rules", label: "Work Rules" },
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
  helperHero: {
    titleLine1: "Good Work Gets Seen.",
    titleLine2: "Skill Made Visible.",
    subtitle:
      "Turn your real skills into better jobs, better trust, and a stronger work profile",
    alt: "Homeowner welcoming a Helper at the door",
  },
  why: {
    title: "Why krib",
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
  whyHelper: {
    title: "Why krib",
    cards: [
      {
        title: "Visible Work Profile",
        body: "Show your real skills, service scope, price, Do & Don’t, certificates, and work history so customers know why they should choose you.",
      },
      {
        title: "Better Jobs",
        body: "Get matched with jobs that fit your skills, location, and availability. The clearer your profile, the easier customers can trust and hire you.",
      },
      {
        title: "Get Paid Safely",
        body: "Work with clear job terms, QR check-in, proof of work, warranty, and fair refund flow so every job has a clear process from start to finish.",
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
  howHelper: {
    title: "How it start",
    subtitle:
      "From building your profile to getting paid, here's how krib keeps every job clear and secure.",
    steps: [
      { title: "Get the app", alt: "Helper downloads the krib app on their phone to get started" },
      { title: "Build a profile that stands out", alt: "Helper creates a visible work profile showing their skills" },
      { title: "Apply for the right jobs", alt: "Helper browses jobs that match their skills and applies" },
      { title: "Get paid safely", alt: "Helper checks in with QR, submits proof of work, and gets paid securely" },
    ],
    cta: "Read Helper quick guide PDF",
  },
  helperGetPaid: {
    title: "Get Paid",
    subtitle: "Good work gets recorded, paid, and remembered.",
    steps: [
      {
        title: "Approve Work",
        body: "Take photos or videos to show the work is complete.",
        alt: "Helper submitting photos and videos as proof of completed work",
      },
      {
        title: "Get approved",
        body: "The Owner confirms completion and the warranty starts.",
        alt: "Owner approving completed work and starting the warranty",
      },
      {
        title: "Receive payment",
        body: "After the warranty period ends, payment goes to your wallet.",
        alt: "Payment released to the helper's wallet after the warranty ends",
      },
      {
        title: "Build reputation",
        body: "Good work improves your profile and helps you earn more.",
        alt: "Helper profile reputation improving with good work",
      },
    ],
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
    ],
    getAppTitle: "Get the App and start today",
    cta: "Read full rules PDF",
  },
  getJobs: {
    title: "Get Jobs",
    subtitle: "Clear job offers. Fast response. Better chances to get hired.",
    steps: [
      { title: "Stay ready", body: "Set your skills, price, location, and availability.", alt: "Helper sets skills, price, location, and availability to stay ready for jobs" },
      { title: "Accept fast", body: "Respond to job offers within 3 minutes.", alt: "Helper responds to a job offer within three minutes" },
      { title: "Get confirmed", body: "The Owner confirms and pays before the job starts.", alt: "Owner confirms and pays before the helper starts the job" },
      { title: "Manage the job", body: "Use Job Order for location, chat, call, offers, and check-in.", alt: "Helper uses Job Order for location, chat, call, offers, and check-in" },
    ],
  },
  workRules: {
    title: "Work Rules",
    subtitle: "Clear rules help protect your time, your work, and your income.",
    steps: [
      { title: "Respond fast", body: "Accept job offers within the required time.", alt: "Helper accepts a job offer within the required time" },
      { title: "Check in properly", body: "Start every job with QR check-in.", alt: "Helper starts a job with QR check-in" },
      { title: "Send extra Offers", body: "Use krib for extra time, materials, or services.", alt: "Helper sends an extra offer for added time, materials, or services" },
      { title: "Cancel through the app", body: "Request cancellation and wait for Owner confirmation.", alt: "Helper requests a cancellation through the app and waits for Owner confirmation" },
      { title: "Follow warranty steps", body: "Handle claims through the krib process.", alt: "Helper handles warranty claims through the krib process" },
    ],
  },
  warranty: {
    title: "Warranty",
    subtitle:
      "If work is not as agreed after two claim rounds, krib helps both sides negotiate a fair refund outcome automatically.",
    steps: [
      { label: "Approve Work", alt: "Approve completed work with confidence" },
      { label: "Claim up to 2 Times", alt: "Claim warranty support up to two times" },
      { label: "Then, Fair Refund Support starts", alt: "Fair refund support when work is not as agreed" },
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
  navOwner: {
    roleLabel: "เจ้าของบ้าน",
    cta: "ค้นหาผู้ช่วยงาน",
    links: [
      { href: "#why", label: "ทำไม krib" },
      { href: "#how", label: "วิธีการใช้งาน" },
      { href: "#rules", label: "กฎกติกา" },
      { href: "#warranty", label: "การรับประกัน" },
      { href: "#invite", label: "เชิญและรับรางวัล" },
    ],
  },
  navHelper: {
    roleLabel: "Helper",
    cta: "ดาวน์โหลดแอป",
    links: [
      { href: "#why", label: "ทำไม krib" },
      { href: "#how", label: "วิธีการใช้งาน" },
      { href: "#get-jobs", label: "รับงาน" },
      { href: "#get-paid", label: "รับเงินค่าจ้าง" },
      { href: "#rules", label: "กฎการทำงาน" },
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
  helperHero: {
    titleLine1: "งานดีได้รับการมองเห็น",
    titleLine2: "ทำทักษะให้ประจักษ์",
    subtitle:
      "เปลี่ยนทักษะจริงของคุณให้เป็นงานที่ดีขึ้น ความไว้วางใจที่มากขึ้น และโปรไฟล์งานที่แข็งแกร่งขึ้น",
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
  whyHelper: {
    title: "ทำไม krib",
    cards: [
      {
        title: "โปรไฟล์งานที่เห็นได้จริง",
        body: "โชว์ทักษะจริงของคุณ ขอบเขตการให้บริการ ราคา สิ่งที่ทำและไม่ทำ ใบรับรอง และประวัติการทำงาน เพื่อให้ลูกค้ารู้ว่าทำไมควรเลือกคุณ",
      },
      {
        title: "งานที่ดีกว่า",
        body: "รับงานที่เหมาะกับทักษะ สถานที่ และเวลาที่คุณพร้อม ยิ่งโปรไฟล์ของคุณชัดเจนเท่าไร ลูกค้ายิ่งไว้วางใจและจ้างคุณได้ง่ายขึ้นเท่านั้น",
      },
      {
        title: "รับเงินอย่างปลอดภัย",
        body: "ทำงานด้วยเงื่อนไขที่ชัดเจน เช็คอินด้วย QR หลักฐานการทำงาน การรับประกัน และกระบวนการคืนเงินที่เป็นธรรม เพื่อให้ทุกงานมีขั้นตอนชัดเจนตั้งแต่ต้นจนจบ",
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
  howHelper: {
    title: "วิธีการใช้งาน",
    subtitle: "ตั้งแต่การสร้างโปรไฟล์จนถึงการได้รับเงิน นี่คือวิธีที่ krib ทำให้ทุกงานชัดเจนและปลอดภัย",
    steps: [
      { title: "ดาวน์โหลดแอป", alt: "ผู้ช่วยงานดาวน์โหลดแอป krib บนโทรศัพท์เพื่อเริ่มต้นใช้งาน" },
      { title: "สร้างโปรไฟล์ที่โดดเด่น", alt: "ผู้ช่วยงานสร้างโปรไฟล์การทำงานที่โชว์ทักษะของตน" },
      { title: "สมัครงานที่เหมาะกับคุณ", alt: "ผู้ช่วยงานท่องดูงานที่ตรงกับทักษะและส่งคำขอ" },
      { title: "รับเงินอย่างปลอดภัย", alt: "ผู้ช่วยงานเช็คอินด้วย QR ส่งหลักฐานการทำงาน และรับเงินอย่างปลอดภัย" },
    ],
    cta: "อ่านคู่มือฉบับย่อสำหรับผู้ช่วยงาน (PDF)",
  },
  helperGetPaid: {
    title: "รับเงินค่าจ้าง",
    subtitle: "งานที่ดีได้รับการบันทึก ได้รับค่าจ้าง และถูกจดจำ",
    steps: [
      {
        title: "อนุมัติงาน",
        body: "ถ่ายภาพหรือวิดีโอเพื่อแสดงว่างานเสร็จสมบูรณ์",
        alt: "ผู้ช่วยงานส่งภาพถ่ายและวิดีโอเป็นหลักฐานงานที่เสร็จสมบูรณ์",
      },
      {
        title: "ได้รับการอนุมัติ",
        body: "เจ้าของบ้านยืนยันงานเสร็จสมบูรณ์ และการรับประกันเริ่มต้นขึ้น",
        alt: "เจ้าของบ้านอนุมัติงานที่เสร็จแล้วและเริ่มการรับประกัน",
      },
      {
        title: "รับเงิน",
        body: "หลังระยะเวลารับประกันสิ้นสุด เงินจะเข้ากระเป๋าเงินของคุณ",
        alt: "ปล่อยเงินเข้ากระเป๋าเงินของผู้ช่วยงานหลังการรับประกันสิ้นสุด",
      },
      {
        title: "สร้างชื่อเสียง",
        body: "งานที่ดียกระดับโปรไฟล์ของคุณและช่วยให้คุณมีรายได้มากขึ้น",
        alt: "ชื่อเสียงโปรไฟล์ผู้ช่วยงานดีขึ้นจากงานที่ดี",
      },
    ],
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
    ],
    getAppTitle: "ดาวน์โหลดแอปและเริ่มใช้งานวันนี้",
    cta: "อ่านกฎกติกาฉบับเต็ม (PDF)",
  },
  getJobs: {
    title: "รับงาน",
    subtitle: "ข้อเสนองานชัดเจน ตอบรับเร็ว โอกาสได้รับจ้างมากขึ้น",
    steps: [
      { title: "รักษาความพร้อม", body: "ตั้งค่าทักษะ ราคา สถานที่ และเวลาว่างของคุณ", alt: "ผู้ช่วยงานตั้งค่าทักษะ ราคา สถานที่ และเวลาว่างเพื่อรักษาความพร้อมรับงาน" },
      { title: "ตอบรับรวดเร็ว", body: "ตอบรับข้อเสนองานภายใน 3 นาที", alt: "ผู้ช่วยงานตอบรับข้อเสนองานภายในสามนาที" },
      { title: "รอยืนยัน", body: "เจ้าของบ้านยืนยันและชำระเงินก่อนเริ่มงาน", alt: "เจ้าของบ้านยืนยันและชำระเงินก่อนผู้ช่วยงานเริ่มงาน" },
      { title: "จัดการงาน", body: "ใช้ Job Order สำหรับสถานที่ แชท โทร ข้อเสนอ และเช็คอิน", alt: "ผู้ช่วยงานใช้ Job Order สำหรับสถานที่ แชท โทร ข้อเสนอ และเช็คอิน" },
    ],
  },
  workRules: {
    title: "กฎการทำงาน",
    subtitle: "กฎที่ชัดเจนช่วยปกป้องเวลา งาน และรายได้ของคุณ",
    steps: [
      { title: "ตอบรับรวดเร็ว", body: "รับข้อเสนองานภายในเวลาที่กำหนด", alt: "ผู้ช่วยงานรับข้อเสนองานภายในเวลาที่กำหนด" },
      { title: "เช็คอินให้ถูกต้อง", body: "เริ่มต้นทุกงานด้วยการเช็คอินผ่าน QR", alt: "ผู้ช่วยงานเริ่มต้นงานด้วยการเช็คอินผ่าน QR" },
      { title: "ส่งข้อเสนอเพิ่มเติม", body: "ใช้ krib สำหรับเวลา วัสดุ หรือบริการเพิ่มเติม", alt: "ผู้ช่วยงานส่งข้อเสนอเพิ่มเติมสำหรับเวลา วัสดุ หรือบริการ" },
      { title: "ยกเลิกผ่านแอป", body: "แจ้งขอยกเลิกและรอการยืนยันจากเจ้าของบ้าน", alt: "ผู้ช่วยงานแจ้งขอยกเลิกผ่านแอปและรอการยืนยันจากเจ้าของบ้าน" },
      { title: "ทำตามขั้นตอนการรับประกัน", body: "ดำเนินการร้องเรียกผ่านกระบวนการของ krib", alt: "ผู้ช่วยงานดำเนินการร้องเรียกผ่านกระบวนการของ krib" },
    ],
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
