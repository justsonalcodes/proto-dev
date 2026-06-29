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
    cta: "Read helper quick guide (PDF)",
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
    detailsCta: "Details of Rules & Fees",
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
    cta: "Read full guide PDF",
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
    cta: "Read full rules PDF",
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
  appStore: {
    googleTop: "GET IT ON",
    googleBottom: "Google Play",
    appleTop: "Download on the",
    appleBottom: "App Store",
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
    cta: "หา Helper",
    links: [
      { href: "#why", label: "ทำไม krib" },
      { href: "#how", label: "วิธีการใช้งาน" },
      { href: "#rules", label: "กฎกติกา" },
      { href: "#warranty", label: "การรับประกัน" },
      { href: "#invite", label: "เชิญและรับรางวัล" },
    ],
  },
  navHelper: {
    roleLabel: "กลายเป็นผู้ช่วย",
    cta: "เข้าร่วมกับเรา",
    links: [
      { href: "#why", label: "ทำไมต้อง กริ๊บ" },
      { href: "#how", label: "เริ่มต้นอย่างไร" },
      { href: "#get-jobs", label: "หางาน" },
      { href: "#get-paid", label: "รับเงิน" },
      { href: "#rules", label: "กฏ" },
      { href: "#invite", label: "เชิญ & รับรางวัล" },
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
    title: "ทำไมต้อง กริ๊บ",
    cards: [
      {
        title: "ทักษะที่มองเห็นได้",
        body: "คุณเห็นข้อมูลจริงก่อนที่คุณจะจ้าง Helper ทั้งระดับทักษะ, ขอบเขตบริการ, Do & Don’t, ราคาชัดเจน และประวัติการทำงานก่อนตัดสินใจ ช่วยลดปัญหาหน้างานลงอย่างได้ผล",
      },
      {
        title: "เงินถูกจ่าย เมื่อคุณพอใจผลงาน",
        body: "การชำระเงินของคุณจะถูกเก็บไว้อย่างปลอดภัยจนกว่าจะได้รับการอนุมัติงานจากคุณ เมื่อกระบวนการทำงานและระยะรับประกันงาน สิ้นสุดลง",
      },
      {
        title: "มีรับประกันผลงาน และรับเคลมทุกกรณี",
        body: "การรับประกันและระบบการคืนเงินเมื่อการทำงานไม่เป็นไปตามแผน ที่ให้โอกาสเข้าแก้ไขงานก่อนแต่ ยังไม่สามารถแก้ไขได้ krib จะเข้าจัดการด้วยระบบ อัตโนมัติ ที่รวดเร็วและเป็นธรรม",
      },
    ],
  },
  whyHelper: {
    title: "ทำไมต้อง กริ๊บ",
    cards: [
      {
        title: "ลูกค้าเห็น ชื่อเสียงคุณที่สะสมไว้",
        body: "เราประเมินทักษะ แสดงราคา และสิ่งที่ไม่ได้ให้บริการ เราแสดงวุฒิบัตร รับรองทักษะของคุณ และประวัติการทำงาน เพื่อให้ลูกค้ารู้ว่าทำไมต้องเลือกคุณ",
      },
      {
        title: "คุณเป็นนายตัวเองจริงๆ",
        body: "เราจับคู่กับงานที่เหมาะกับทักษะ สถานที่ , ตั้งราคาเอง และเวลาว่างของคุณ โปรไฟล์ที่ชัดเจนนี้ ช่วยให้ลูกค้าเชื่อถือและจ้างคุณได้ง่ายขึ้น จบงานเร็ว",
      },
      {
        title: "เงินชัวร์ ",
        body: "เพราะทำงานด้วยเงื่อนไขชัดเจน เช็คอินด้วย QR มีหลักฐานการทำงาน , การรับประกัน และกระบวนการเลียร์ปัญหา รวดเร็วและเป็นธรรม  ลูกค้าจ่ายเงินก่อนจ้าง ",
      },
    ],
  },
  how: {
    title: "krib ทำงานอย่างไร",
    subtitle: "เรียนรู้ขั้นตอนการทำงานของเราเพื่อให้การทำงานของคุณปลอดภัยตั้งแต่ต้นจนจบ",
    steps: [
      { title: "เลือกอย่างมั่นใจ", alt: "ท่องดูผู้ช่วยงานและส่งข้อเสนออย่างมั่นใจ" },
      { title: "ชำระปลอดภัย เริ่มต้นชัดเจน", alt: "ยืนยันตัวตนและชำระเงินอย่างปลอดภัยผ่านแอป" },
      { title: "อนุมัติแล้วได้รับการคุ้มครอง", alt: "อนุมัติงานที่เสร็จแล้วและได้รับการคุ้มครอง" },
    ],
    cta: "อ่านคู่มือใช้งานด่วน ของ Owner (PDF)",
  },
  howHelper: {
    title: "เริ่มต้นกับ กริ๊บ",
    subtitle: "ตั้งแต่การสร้างโปรไฟล์จนถึงการได้รับเงิน นี่คือวิธีที่ krib ทำให้ทุกงานชัดเจนและปลอดภัย",
    steps: [
      { title: "ดาวน์โหลดแอป", alt: "ผู้ช่วยงานดาวน์โหลดแอป krib บนโทรศัพท์เพื่อเริ่มต้นใช้งาน" },
      { title: "สร้างโปรไฟล์ที่โดดเด่น", alt: "ผู้ช่วยงานสร้างโปรไฟล์การทำงานที่โชว์ทักษะของตน" },
      { title: "สมัครงานที่เหมาะกับคุณ", alt: "ผู้ช่วยงานท่องดูงานที่ตรงกับทักษะและส่งคำขอ" },
      { title: "รับเงินอย่างปลอดภัย", alt: "ผู้ช่วยงานเช็คอินด้วย QR ส่งหลักฐานการทำงาน และรับเงินอย่างปลอดภัย" },
    ],
    cta: "อ่านคู่มือช่วยเหลือฉบับย่อ (PDF)",
  },
  helperGetPaid: {
    title: "รับเงินและ </br> ชื่อเสียงถูกสะสม",
    subtitle: "ชื่อเสียงที่ดีจะถูกสะสม ลูกค้าจำได้ และ สร้างรายได้เพิ่มให้คุณ",
    cta: "อ่านคู่มือการชำระเงิน PDF",
    steps: [
      {
        title: "งานเสร็จ",
        body: "คุณถ่ายภาพหรือวิดีโอ เข้าระบบส่งงาน เพื่อแสดงว่างานเสร็จสมบูรณ์",
        alt: "ผู้ช่วยงานส่งภาพถ่ายและวิดีโอเป็นหลักฐานงานที่เสร็จสมบูรณ์",
      },
      {
        title: "เจ้าของตรวจรับงาน",
        body: "เจ้าของตรวจงานเสร็จ แล้ว ระยะเวลาการรับประกันจะเริ่มนับ",
        alt: "เจ้าของบ้านอนุมัติงานที่เสร็จแล้วและเริ่มการรับประกัน",
      },
      {
        title: "ระบบโอนเงินให้คุณ",
        body: "หลังจากสิ้นสุดระยะเวลาการรับประกันที่คุณตั้งไว้ เงินจะโอนเข้าวอลเล็ทของคุณ",
        alt: "ปล่อยเงินเข้ากระเป๋าเงินของผู้ช่วยงานหลังการรับประกันสิ้นสุด",
      },
      {
        title: "และชื่อเสียงค่อยๆ ถูกสะสม",
        body: "ผลงานที่ดีช่วยสะสมชื่อเสียงของคุณและช่วยให้รายได้ของคุณมากขึ้น ตามไปด้วย",
        alt: "ชื่อเสียงโปรไฟล์ผู้ช่วยงานดีขึ้นจากงานที่ดี",
      },
    ],
  },
  rules: {
    title: "กติกา & ค่าบริการ",
    subtitle: "กฎที่ชัดเจนก่อนที่คุณจะจ้าง และเราไม่มีค่าบริการที่เรียกเก็บจากคุณ",
    feeCards: [
      {
        chip: "> 48 ชม.",
        title: "คุณยกเลิกงาน มากกว่า 48 ชั่วโมง ก่อนวันงาน",
        body: "เก็บค่ายกเลิก 5% คืนเงิน 95% ไปยังวิธีการชำระเงินเดิมของคุณ",
      },
      {
        chip: "< 48 ชม.",
        title: "คุณยกเลิกภายใน 48 ชั่วโมง ก่อนวันงาน",
        body: "เราคืนเงิน 50% อีก 50% จะจ่ายให้กับ Helper สำหรับการเตรียมงานล่วงหน้า และเสียโอกาสรับงานอื่น",
      },
      {
        title: "Helper ไม่มาตามนัด",
        body: "รับเงินคืน 100% หากผู้ช่วยไม่มาภายในเวลาที่กำหนด",
      },
    ],
    infoCards: [
      {
        title: "เจ้าของบ้านไม่อยู่",
        body: "หากผู้ช่วยงานมาถึงและรอตามที่กำหนด งานอาจถูกปิดโดยเรียกค่าจ้างเต็มจำนวน",
      },
    ],
    getAppTitle: "เริ่มทดลองใช้ กริ๊บ ที่นี่ ",
    cta: "อ่านกฎกติกาฉบับเต็ม (PDF)",
    detailsCta: "รายละเอียดกฎกติกาและค่าธรรมเนียม",
  },
  getJobs: {
    title: "หางานด้วย กริ๊บ",
    subtitle: "ข้อเสนอจ้างงานที่ชัดเจน ตอบกลับรวดเร็ว สร้างโอกาสในการถูกจ้างงานที่ดีกว่า และมากกว่า",
    steps: [
      { title: "เตรียมพร้อมเสมอ", body: "ตั้งค่าทักษะ ราคา สถานที่ และความพร้อมของคุณ", alt: "ผู้ช่วยงานตั้งค่าทักษะ ราคา สถานที่ และเวลาว่างเพื่อรักษาความพร้อมรับงาน" },
      { title: "ตอบรับข้อเสนองาน อย่างรวดเร็ว", body: "รีบตอบกลับข้อเสนอจ้างงาน ภายใน 3 นาที", alt: "ผู้ช่วยงานตอบรับข้อเสนองานภายในสามนาที" },
      { title: "การชำระเงิน คอนเฟิร์ม", body: "เจ้าของงาน ยืนยันและชำระเงินก่อนเริ่มงาน", alt: "เจ้าของบ้านยืนยันและชำระเงินก่อนผู้ช่วยงานเริ่มงาน" },
      { title: "เริ่มทำงานตาม ออเดอร์", body: "ระบบสร้าง Job card แสดงสถานที่ , แชท โทรศัพท์ , ข้อมูลการจ้าง และเช็คอินเข้างาน ในที่เดียว เพื่อให้คุณทำงานง่ายขึ้น", alt: "ผู้ช่วยงานใช้ Job Order สำหรับสถานที่ แชท โทร ข้อเสนอ และเช็คอิน" },
    ],
    cta: "อ่านกฎฉบับเต็ม PDF",
  },
  workRules: {
    title: "กติกาการทำงาน",
    subtitle: "กติกาที่ชัดเจนจะช่วยปกป้อง เวลา ผลงาน และรายได้ของคุณ",
    steps: [
      { title: "ตอบรับงานอย่างรวดเร็ว", body: "ตอบรับข้อเสนอ การทำงานในเวลาที่กำหนด", alt: "ผู้ช่วยงานรับข้อเสนองานภายในเวลาที่กำหนด" },
      { title: "เช็คอินเข้างาน", body: "เริ่มต้นทุกงานด้วยการเช็คอินผ่าน QR", alt: "ผู้ช่วยงานเริ่มต้นงานด้วยการเช็คอินผ่าน QR" },
      { title: "ถ้ามี บริการเสริม", body: "krib มีระบบรองรับบริการเสริม หรือ อุปกรณ์เพิ่มเติม ให้ Owner พิจารณา ชำระเงินเพิ่มได้", alt: "ผู้ช่วยงานส่งข้อเสนอเพิ่มเติมสำหรับเวลา วัสดุ หรือบริการ" },
      { title: "ยกเลิกงาน ผ่านแอป", body: "ขอยกเลิกงานและรอการยืนยันจากOwner", alt: "ผู้ช่วยงานแจ้งขอยกเลิกผ่านแอปและรอการยืนยันจากเจ้าของบ้าน" },
      { title: "มีการรับประกันงาน", body: "จัดการขั้นตอนรับประกันงาน ผ่านกระบวนการอัตโนมัติของ krib", alt: "ผู้ช่วยงานดำเนินการร้องเรียกผ่านกระบวนการของ krib" },
    ],
    cta: "รายละเอียดการรับประกัน (PDF)",
  },
  warranty: {
    title: "การรับประกัน",
    subtitle:
      "หากทำงานไม่สำเร็จ หลังจากการเคลมประกันสองครั้ง krib ใช้ระบบอัตโนมัติเพื่อแก้ปัญหา จึงช่วยปิดจบปัญหาได้อย่างรวดเร็วและเป็นธรรม",
    steps: [
      { label: "อนุมัติงาน", alt: "อนุมัติงานที่เสร็จแล้วอย่างมั่นใจ" },
      { label: "ร้องเรียนได้สูงสุด 2 ครั้ง", alt: "ร้องขอการรับประกันได้สูงสุดสองครั้ง" },
      { label: "ช่วยเหลือการคืนเงินอย่างเป็นธรรม", alt: "ช่วยเหลือเรื่องการคืนเงินอย่างเป็นธรรมเมื่องานไม่เป็นไปตามที่ตกลง" },
    ],
    cta: "อ่านคู่มือการรับประกันฉบับเต็ม (PDF)",
  },
  invite: {
    title: "ชวนเพื่อน & รับรางวัล",
    ownerPrefix: "ชวนเพื่อนมาเป็น Owner:",
    ownerReward: "รับ 100 บาท",
    helperPrefix: "ชวนคนเก่งมาเป็น Helper:",
    helperReward: "รับ 300 บาท",
    subtitle: "แนะนำตั้งแต่การลงทะเบียนและรับรางวัล เมื่อเพื่อนทำยอดได้ตามที่กำหนด. ",
    referralCta: "อ่านคู่มือการชวน (PDF)",
    alt: "มาสคอต krib ฉลองรางวัลการชวน",
  },
  appStore: {
    googleTop: "ดาวน์โหลดได้ที่",
    googleBottom: "Google Play",
    appleTop: "ดาวน์โหลดบน",
    appleBottom: "App Store",
  },
  footer: {
    columns: [
      { title: "หน้าแรก", items: ["Owner เพื่อหาคนทำงาน", "Helper เพื่อรับงาน"] },
      {
        title: "กฎหมาย / นโยบาย",
        items: ["นโยบายความเป็นส่วนตัว", "ข้อกำหนดในการให้บริการ", "นโยบายคุกกี้", "การคืนเงิน/ข้อพิพาท"],
      },
      { title: "ดาวน์โหลด", items: ["แอนดรอยด์ / ไอโฟน", "แนวทางแบรนด์"] },
      { title: "ช่องทางของเรา", items: ["เฟซบุ๊ก", "ติ๊กต๊อก", "ไลน์ OA", "ยูทูบ"] },
      {
        title: "บริษัท",
        items: ["บริษัท กริ๊ปเวิร์ค จำกัด", "อีเมล: krib@kribwork.com", "หมายเลขประจำตัวผู้เสียภาษี : 0125567035020"],
      },
    ],
    copyright: "© 2026 กริ๊บ. สงวนสิทธิ์ทุกประการ.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, th };

export const localeLabels: Record<Locale, { code: Locale; label: string; flag: string }> = {
  en: { code: "en", label: "EN", flag: "🇺🇸" },
  th: { code: "th", label: "TH", flag: "🇹🇭" },
};
