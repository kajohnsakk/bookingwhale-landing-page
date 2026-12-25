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
  examples: {
    title: 'เคาน์เตอร์ของคุณใกล้กับแบบไหน',
    body: ['ร้านโอมากาเสะแต่ละร้านเปิดรอบต่างกัน เลือกตัวอย่างที่ใกล้กับร้านคุณ ตัวเลขทั้งหมดเป็นตัวอย่าง ', { nowrap: 'ปรับได้ตามร้าน' }],
    items: [
      {
        tile: ['10 ที่', 'สองรอบเย็น'],
        tileJoin: ' · ',
        srText: 'ตัวอย่างหน้าจอ เชฟใช้แปรงทาซอสบนซูชิที่วางบนแผ่นหิน บนเคาน์เตอร์ไม้ มีลูกค้านั่งอยู่ด้านหลัง ลูกค้าเห็นรอบ 18:00 - 20:00 และ 20:30 - 22:30 ร้านเห็นรอบละ 6 จาก 10 คน รอบ 20:30 มีคุณแพร 2 คน และ Daniel C. 4 คน',
        scene: { kind: 'rounds', screenTitle: 'ช่วงเวลาว่าง' },
      },
      {
        tile: ['กลางวัน', '+ เย็น'],
        tileJoin: ' ',
        srText: 'ตัวอย่างหน้าจอ ซูชิเนื้อวากิวหนึ่งคำบนจานหินทรงกลม วางบนโต๊ะไม้ ลูกค้าเห็นมื้อกลางวัน 12:00 - 13:30 และมื้อเย็น 18:00 - 20:00 ร้านเห็นรอบ 12:00 - 13:30 จองแล้ว 4 จาก 10 คน และรอบ 18:00 - 20:00 จองแล้ว 6 จาก 10 คน คอร์สกลางวัน 90 นาที และคอร์สเย็น 120 นาที เป็นสองแพ็กเกจแบบรอบเวลา',
        scene: { kind: 'groups', screenTitle: 'ช่วงเวลาว่าง' },
      },
      {
        tile: ['สูงสุดครั้งละ', '4 ที่'],
        tileJoin: ' ',
        srText: 'ตัวอย่างหน้าจอ ลูกค้าที่เคาน์เตอร์ไม้ถ่ายรูปอาหารด้วยโทรศัพท์ ข้างแก้วน้ำ มีเชฟทำอาหารอยู่ด้านหลัง ลูกค้าเพิ่มจำนวนคนได้ถึง 4 แล้วขึ้นข้อความ จองได้สูงสุดครั้งละ 4 ที่ ร้านตั้งค่าเวลาให้บริการ สูงสุด 4 คน และข้อความแจ้งลูกค้า จองได้สูงสุดครั้งละ 4 ที่ วันอังคารที่ 27 ต.ค. รอบ 18:00 มีคุณมายด์ 4 คน และ Ken T. 2 คน',
        scene: { kind: 'limit', screenTitle: 'จำนวนคน' },
      },
    ],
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
  examples: {
    title: 'Which counter looks like yours?',
    body: 'Every omakase counter runs its seatings differently. Pick the example closest to yours. All numbers are examples you can adjust.',
    items: [
      {
        tile: ['10 seats', '2 dinners'],
        tileJoin: ' · ',
        srText: 'Sample screens. Photo: a chef brushing sauce onto sushi on a stone plate at a wooden counter, with guests seated behind. Guests see the 18:00 - 20:00 and 20:30 - 22:30 seatings. The restaurant sees 6 of 10 guests booked in each. The 20:30 seating has Prae, 2 guests, and Daniel C., 4 guests.',
        scene: { kind: 'rounds', screenTitle: 'Available times' },
      },
      {
        tile: ['Lunch', '+ dinner'],
        tileJoin: ' ',
        srText: 'Sample screens. Photo: a piece of wagyu sushi on a round stone plate on a wooden table. Guests see Lunch 12:00 - 13:30 and Dinner 18:00 - 20:00. The restaurant sees 4 of 10 guests booked at 12:00 - 13:30 and 6 of 10 at 18:00 - 20:00. The lunch course, 90 minutes, and the dinner course, 120 minutes, are two time-slot packages.',
        scene: { kind: 'groups', screenTitle: 'Available times' },
      },
      {
        tile: ['Max 4', 'per booking'],
        tileJoin: ' ',
        srText: 'Sample screens. Photo: a guest at a wooden counter photographing the food with a phone, next to a glass, with a chef cooking behind. The guest can raise the party size to 4, then sees the message Up to 4 seats per booking. In package hours the restaurant sets Max 4 guests and the message to customer Up to 4 seats per booking. On Tuesday 27 Oct, the 18:00 seating has Mai, 4 guests, and Ken T., 2 guests.',
        scene: { kind: 'limit', screenTitle: 'Guests' },
      },
    ],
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
