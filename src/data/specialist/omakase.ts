import type { SpecialistCopy, SpecialistPageData } from './types.ts';

const th: SpecialistCopy = {
  hero: {
    kicker: 'สำหรับร้านโอมากาเสะและร้านเคาน์เตอร์',
    title: ['ระบบจอง', { nowrap: 'ร้านโอมากาเสะ' }],
    accent: ['รับที่นั่งรายรอบพร้อมมัดจำ ผ่าน ', { nowrap: 'LINE OA ของร้าน' }],
    sub: ['ไม่ต้องรับจองทางแชท', 'ไม่ต้องตามเงินมัดจำ', 'เห็นที่นั่งทุกรอบในที่เดียว'],
    setupLabel: 'ตัวอย่างการตั้งค่า',
    setup: ['2 รอบ × 10 ที่', 'มัดจำ 1,500 บาท/คน', 'เตือนล่วงหน้า 1 วัน'],
    cta: 'ขอดูระบบสำหรับร้านคุณ',
    secondary: 'ดูตัวอย่างการใช้งาน',
  },
  heroStage: {
    srText: 'ตัวอย่าง ข้อมูลสมมติ: ลูกค้าเลือกรอบ 18:00 - 20:00 วันที่ 26 ต.ค. 2569 จำนวน 2 คน ใน LINE ของร้าน Hinoki Counter ชำระมัดจำ ฿3,000 ผ่านพร้อมเพย์ ระบบตรวจสลิป แล้วการจองของ Emma Wilson 2 คน ไม่ทานกุ้ง ขึ้นในรอบของร้าน รอบนี้จองแล้ว 6 จาก 10 ที่ ว่าง 4 ที่',
    steps: ['เลือกรอบ 18:00', 'มัดจำ ฿3,000', 'ร้านเห็นยอด 6/10 คน'],
    customer: {
      shop: 'Hinoki Counter',
      time: '18:00',
      date: 'จ. 26 ต.ค. · 18:00 - 20:00',
      guestsLabel: 'จำนวนคน',
      guests: 2,
      extraLabel: 'แพ้อาหาร',
      extraValue: 'ไม่ทานกุ้ง',
      confirm: 'ยืนยันการจอง',
      payTitle: 'ชำระเงิน',
      payLine: 'ค่ามัดจำ × 2',
      amount: '฿3,000',
      payButton: 'แจ้งชำระเงิน ฿3,000',
      paid: 'ชำระเงินสำเร็จ',
      confirmed: 'ยืนยันการจองแล้ว',
    },
    shop: {
      title: 'การจอง',
      day: 'จ. 26 ต.ค.',
      round: '18:00 - 20:00 · มื้อเย็น',
      capacity: 10,
      before: 4,
      after: 6,
      unit: 'คน',
      free: { before: 'ว่าง ', after: ' คน' },
      guests: [
        { initial: 'มิ', name: 'คุณมินะ', phone: '081-xxx-4512', count: '2 คน' },
        { initial: 'โท', name: 'คุณโทโมะ', phone: '089-xxx-2087', count: '2 คน' },
        { initial: 'E', name: 'Emma Wilson', phone: '092-xxx-3381', count: '2 คน' },
      ],
    },
    slip: { title: 'ตรวจสลิปแล้ว', detail: 'มัดจำ ฿3,000' },
    line: { app: 'LINE', now: 'ตอนนี้', sender: 'Hinoki Counter', message: 'ชำระเงินแล้ว การจองยืนยันแล้ว' },
  },
  prep: {
    title: 'เตรียม 3 อย่าง ก่อนเปิดรอบแรก',
    items: [
      ['LINE OA ของร้าน', 'ช่องทางที่ลูกค้าเปิดหน้าจอง และได้ข้อความเตือนก่อนถึงเวลาจอง'],
      ['รอบ คอร์ส และจำนวนที่นั่ง', 'เวลาเริ่มของแต่ละรอบ คอร์สที่เสิร์ฟ และที่นั่งที่เปิดรับ พร้อมช่วงวันที่เปิดให้จอง ซึ่งร้านขยายเองได้ เช่น ต้นเดือนขยายไปถึงสิ้นเดือนถัดไป'],
      ['กติกามัดจำ ยกเลิก และเลื่อน', ['มัดจำแบบไหนและเท่าไร ลูกค้ายกเลิกหรือเลื่อนเองได้ไหม ', { nowrap: 'และคืนมัดจำในกรณีใด' }]],
    ],
  },
  faq: {
    title: ['คำถามก่อนใช้ระบบจองร้าน', { nowrap: 'โอมากาเสะ' }],
    items: [
      ['ลูกค้าต้องโหลดแอปไหม?', 'ไม่ต้อง ลูกค้าเปิดหน้าจองจาก LINE OA ของร้าน เข้าสู่ระบบด้วยบัญชี LINE แล้วเลือกรอบ จำนวนคน ตอบคำถามที่ร้านตั้งไว้ และชำระมัดจำในหน้าจองของร้าน'],
      ['เก็บมัดจำแบบไหนได้บ้าง?', 'ตั้งได้ทั้งมัดจำคงที่ต่อการจอง มัดจำต่อคน เป็นเปอร์เซ็นต์ของยอด หรือให้ชำระเต็มจำนวน ลูกค้าแนบสลิปโอนในหน้าจองได้ ส่วนการตรวจสลิปอัตโนมัติและการรับชำระออนไลน์ใช้ได้ตามแพลน และการรับชำระออนไลน์ต้องให้ทีมงานเปิดให้ร้านก่อน มีค่าธรรมเนียมต่อรายการ'],
      ['ลูกค้ายกเลิกหรือเลื่อนเองได้ไหม?', 'ในแพลนที่มีฟีเจอร์นี้ ร้านเลือกเปิดหรือปิดให้ลูกค้ายกเลิกหรือเลื่อนเองได้ การคืนมัดจำเป็นไปตามกติกาของร้าน ร้านเป็นคนตัดสินและบันทึกการคืนเงินพร้อมหลักฐานไว้ในการจอง ระบบไม่ยึดหรือคืนมัดจำให้อัตโนมัติ'],
      ['ถ้าลูกค้าไม่มาตามเวลา ทำอะไรได้บ้าง?', 'เปลี่ยนสถานะการจองเป็น "ไม่มาตามเวลา" รายการนี้อยู่ในประวัติลูกค้า ทีมเปิดดูย้อนหลังได้ ลูกค้าที่จองผ่าน LINE ได้ข้อความเตือนก่อนถึงเวลาจองตามเวลาที่ร้านตั้ง ตั้งแต่ 5 นาทีถึง 14 วันก่อนเวลาจอง การแจ้งเตือนทาง LINE ใช้โควตาข้อความตามแพลน'],
      ['เก็บข้อมูลแพ้อาหารอย่างไร?', 'สร้างช่อง "ข้อมูลเพิ่มเติม" สำหรับข้อมูลแพ้อาหาร แล้วเลือกว่าจะถามทุกครั้งที่จอง หรือให้ลูกค้ากรอกในโปรไฟล์ครั้งเดียว ทีมเปิดดูได้ในรายละเอียดการจองก่อนเตรียมคอร์ส ข้อมูลเพิ่มเติมใช้ได้ตามแพลน'],
      ['ราคาเท่าไร?', 'ขึ้นกับแพลนและฟีเจอร์ที่ร้านใช้ เช่น การตรวจสลิปอัตโนมัติ การรับชำระออนไลน์ และการแจ้งเตือนทาง LINE ทักทีมงานเพื่อสอบถามราคา และดูระบบกับรอบและคอร์สของร้านคุณก่อนตัดสินใจ'],
    ],
  },
  closing: {
    title: 'ให้รอบจองเข้ากับเคาน์เตอร์ของคุณ',
    body: ['บอกจำนวนที่นั่ง รอบที่เปิด คอร์ส และกติกามัดจำของร้าน ทีมงานช่วยวางรอบและวิธีเก็บ', { nowrap: 'ข้อมูลแพ้อาหาร' }, { nowrap: 'ให้ก่อนเริ่มใช้' }],
    note: ['ดูตัวอย่างการตั้งรอบและมัดจำ ', { nowrap: 'พร้อมสอบถามราคา' }],
    photoAlt: 'มือเชฟโรยเครื่องปรุงบนซูชิ บนเคาน์เตอร์ไม้ในร้านโอมากาเสะ',
  },
  reading: [
    { href: '/blog/line-oa-booking-guide/', label: 'คู่มือเริ่มรับจองผ่าน LINE OA' },
    { href: '/blog/deposit-policy-booking-business/', label: 'แนวทางตั้งกติกามัดจำสำหรับธุรกิจรับจอง' },
  ],
};

const en: SpecialistCopy = {
  hero: {
    kicker: 'For omakase and counter restaurants',
    title: 'Omakase reservation system',
    accent: ['Seat bookings and deposits ', { nowrap: 'through your LINE OA' }],
    sub: ['No more bookings by chat', 'No chasing deposits', 'Every seating in one place'],
    setupLabel: 'Example setup',
    setup: ['2 seatings × 10 seats', '1,500 THB deposit per guest', 'Reminder 1 day before'],
    cta: 'See it set up for your counter',
    secondary: 'See how it works',
  },
  heroStage: {
    srText: 'Sample data: in Hinoki Counter’s LINE, a guest picks the 18:00 - 20:00 seating on Mon 26 Oct 2026 for 2 guests and pays a ฿3,000 deposit by PromptPay. The slip is checked, and Emma Wilson’s booking for 2 guests, no shrimp, appears in the restaurant’s seating. This seating now has 6 of 10 seats booked, 4 left.',
    steps: ['Pick 18:00', 'Pay ฿3,000 deposit', 'You see 6/10 booked'],
    customer: {
      shop: 'Hinoki Counter',
      time: '18:00',
      date: 'Mon 26 Oct · 18:00 - 20:00',
      guestsLabel: 'Guests',
      guests: 2,
      extraLabel: 'Food allergies',
      extraValue: 'No shrimp',
      confirm: 'Confirm booking',
      payTitle: 'Payment',
      payLine: 'Deposit × 2',
      amount: '฿3,000',
      payButton: 'Submit payment ฿3,000',
      paid: 'Payment received',
      confirmed: 'Booking confirmed',
    },
    shop: {
      title: 'Bookings',
      day: 'Mon 26 Oct',
      round: '18:00 - 20:00 · Dinner',
      capacity: 10,
      before: 4,
      after: 6,
      unit: 'guests',
      free: { before: '', after: ' left' },
      guests: [
        { initial: 'M', name: 'Mina', phone: '081-xxx-4512', count: '2 guests' },
        { initial: 'T', name: 'Tomo', phone: '089-xxx-2087', count: '2 guests' },
        { initial: 'E', name: 'Emma Wilson', phone: '092-xxx-3381', count: '2 guests' },
      ],
    },
    slip: { title: 'Slip checked', detail: 'Deposit ฿3,000' },
    line: { app: 'LINE', now: 'now', sender: 'Hinoki Counter', message: 'Payment received, booking confirmed' },
  },
  prep: {
    title: 'Three things to prepare before your first seating',
    items: [
      ['Your restaurant’s LINE OA', 'Where guests open the booking page and receive reminders before their booking time.'],
      ['Seatings, courses and seats', 'Start times, the courses you serve and the seats you offer, plus the booking date range. You extend it yourself, for example at the start of each month to the end of the next.'],
      ['Deposit, cancellation and change rules', 'Which deposit and how much, whether guests can cancel or change on their own, and when you refund a deposit.'],
    ],
  },
  faq: {
    title: ['Questions about omakase ', { nowrap: 'reservations' }],
    items: [
      ['Do guests need to download an app?', 'No. Guests open the booking page from your LINE OA, sign in with LINE, choose a seating and party size, answer your questions and pay the deposit on your restaurant’s booking page.'],
      ['What kinds of deposit can we take?', 'A fixed amount per booking, an amount per person, a percentage of the total, or full payment. Guests can attach a transfer slip on the booking page. Automatic slip checks and online payments depend on your plan, and online payments must be switched on by our team and carry a fee per transaction.'],
      ['Can guests cancel or change their booking themselves?', 'On plans with this feature, you choose whether guests can cancel or change on their own. Refunds follow your restaurant’s rules: you decide and record each refund with evidence on the booking. The system does not keep or return deposits automatically.'],
      ['What can we do when a guest doesn’t show up?', 'Mark the booking as a no-show. It stays in the customer’s history for your team to look back on. Guests who book through LINE get a reminder at the time you set, from 5 minutes to 14 days before the booking. LINE reminders use your plan’s message quota.'],
      ['How do we collect allergy details?', 'Create an additional information field for allergies and choose whether to ask on every booking or let guests fill it in once on their profile. Your team sees the answers in the booking details before preparing the course. Additional information depends on your plan.'],
      ['How much does it cost?', 'It depends on your plan and the features you use, such as automatic slip checks, online payments and LINE reminders. Message our team for pricing and see the system set up with your own seatings and courses before you decide.'],
    ],
  },
  closing: {
    title: 'Bookings that fit your counter',
    body: 'Share your seat count, seatings, courses and deposit rules. We’ll help you set up seatings and allergy questions before you start.',
    note: 'Explore a seating and deposit setup and ask about pricing.',
    photoAlt: 'A chef’s hand seasoning sushi on a wooden omakase counter',
  },
  reading: [
    { href: '/blog/line-oa-booking-guide/', label: 'LINE OA booking guide (Thai)' },
    { href: '/blog/deposit-policy-booking-business/', label: 'Deposit policy guide (Thai)' },
  ],
};

const photos = '/assets/business/omakase';

export const omakase: SpecialistPageData = {
  photos: {
    hero: { base: `${photos}/counter`, widths: [640, 960], width: 960, height: 412, position: '62% 78%' },
    proof: { base: `${photos}/chef`, widths: [640, 960], width: 960, height: 1200, position: '50% 34%', positionPhone: '50% 28%' },
    closing: { base: `${photos}/closing`, widths: [640, 960], width: 960, height: 605, position: '50% 50%' },
    examples: [
      { base: `${photos}/brush-sushi`, widths: [640, 960], width: 960, height: 502, position: '50% 50%' },
      { base: `${photos}/wagyu`, widths: [640, 960], width: 960, height: 502, position: '50% 50%' },
      { base: `${photos}/guest-photo`, widths: [640, 960], width: 960, height: 502, position: '50% 50%' },
    ],
  },
  copy: { th, en, zh: en },
};
