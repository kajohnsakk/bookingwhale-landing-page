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
  proof: {
    title: ['เห็นยอดแต่ละรอบ ', { nowrap: 'พร้อมข้อมูลแพ้อาหาร' }],
    body: 'ลูกค้าเลือกรอบ จำนวนคน และตอบคำถามแพ้อาหารในฟอร์มจอง คำตอบไปอยู่ในรายละเอียดการจองให้ทีมดูก่อนเตรียมคอร์ส',
    srText: 'ตัวอย่าง ข้อมูลสมมติ: ภาพเชฟกำลังเตรียมคอร์ส ข้างหน้าจอรายละเอียดการจองของ Emma Wilson วันจันทร์ที่ 26 ต.ค. 2569 เวลา 18:00 - 20:00 จำนวน 2 คน ในข้อมูลเพิ่มเติมระบุว่าแพ้อาหาร ไม่ทานกุ้ง',
    card: {
      heading: 'รายละเอียดการจอง',
      name: 'Emma Wilson',
      rows: [['วันเวลา', 'จ. 26 ต.ค. 2569 · 18:00 - 20:00'], ['จำนวนคน', '2 คน']],
      extraHeading: 'ข้อมูลเพิ่มเติม',
      extraLabel: 'แพ้อาหาร',
      extraValue: 'ไม่ทานกุ้ง',
    },
  },
  timeline: {
    title: 'ร้านที่นั่งน้อย ต้องรู้ก่อนเริ่มรอบ',
    body: 'ลูกค้าจองและชำระมัดจำเอง ร้านเห็นยอดแต่ละรอบก่อนเตรียมคอร์ส',
    listLabel: 'ขั้นตอนการใช้งาน',
    active: 2,
    stops: [
      {
        when: '7 วันก่อน',
        step: 'เลือกรอบ',
        title: 'ลูกค้าเลือกรอบเอง',
        line: ['เลือกวัน รอบ และจำนวนคนผ่าน LINE ', { nowrap: 'ของร้าน' }],
        more: {
          intro: 'ลูกค้าเลือกรอบ จำนวนคน และแจ้งข้อมูลแพ้อาหารในหน้าจองเดียว ชำระมัดจำตอนจอง ร้านเห็นยอดแต่ละรอบก่อนสั่งวัตถุดิบ',
          heading: 'รอบตายตัว ข้อมูลแพ้อาหารครบ',
          body: 'จัดรอบเป็นกลุ่มรอบ เช่น มื้อกลางวันและมื้อเย็น กำหนดที่รับต่อรอบและจองได้สูงสุดครั้งละกี่คน ถามข้อมูลแพ้อาหารทุกครั้งที่จอง หรือให้ลูกค้ากรอกในโปรไฟล์ครั้งเดียว',
        },
      },
      {
        when: 'ตอนจอง',
        step: 'ชำระมัดจำ',
        title: 'มัดจำเข้าตอนจอง',
        line: 'แต่ละการจองแสดงสถานะการชำระมัดจำ',
        more: {
          intro: 'แต่ละการจองแสดงสถานะมัดจำ',
          heading: 'เลิกไล่ทวงมัดจำในแชท',
          body: 'ลูกค้าแนบสลิปในหน้าจอง การตรวจสลิปอัตโนมัติและการรับชำระออนไลน์ (บัตร พร้อมเพย์ แอปธนาคาร) ใช้ได้ตามแพลน รับชำระออนไลน์ต้องให้ทีมงานเปิดให้ร้านก่อนและมีค่าธรรมเนียมต่อรายการ แต่ละการจองแสดงสถานะการชำระมัดจำ และการคืนเงินบันทึกพร้อมหลักฐาน',
        },
      },
      {
        when: '1 วันก่อน',
        step: 'เตือนทาง LINE',
        title: 'เตือนก่อนถึงเวลา',
        line: 'ลูกค้าที่จองผ่าน LINE ได้ข้อความเตือนตามเวลาที่ร้านตั้ง',
        more: {
          intro: 'ลูกค้าที่จองผ่าน LINE ได้ข้อความเตือนก่อนถึงเวลาจอง',
          heading: 'ที่ว่างหนึ่งที่ เห็นผลทั้งรอบ',
          body: 'ตั้งมัดจำต่อคน คงที่ เป็นเปอร์เซ็นต์ หรือเต็มจำนวน ให้ลูกค้าชำระตอนจอง ลูกค้าที่จองผ่าน LINE ได้ข้อความเตือนก่อนถึงเวลาจอง ถ้าลูกค้าไม่มา เปลี่ยนสถานะเป็น "ไม่มาตามเวลา" แล้วดูย้อนหลังได้ในประวัติลูกค้า',
        },
      },
      {
        when: '18:00',
        step: 'เตรียมคอร์ส',
        title: 'เปิดเคาน์เตอร์',
        line: ['รู้ว่าใครมา รอบไหน กี่ที่ ', { nowrap: 'แพ้อะไร' }],
      },
    ],
    phone: {
      date: 'อาทิตย์ 25 ต.ค.',
      time: '18:00',
      app: 'LINE',
      now: 'ตอนนี้',
      sender: 'Hinoki Counter',
      message: 'ใกล้ถึงเวลาจองของคุณ',
      srText: 'ภาพตัวอย่างหน้าจอล็อกของลูกค้า วันอาทิตย์ 25 ต.ค. เวลา 18:00 มีการแจ้งเตือน LINE จาก Hinoki Counter ว่าใกล้ถึงเวลาจองของคุณ',
    },
    planNote: 'บางฟีเจอร์ขึ้นกับแพลน ทีมงานช่วยยืนยันก่อนเริ่มใช้',
    mockNote: 'ภาพหน้าจอจำลอง ตัวอย่าง ข้อมูลสมมติ · ภาพถ่ายเป็นภาพประกอบ',
  },
  cost: {
    title: ['งานจองที่ทำเอง ', { nowrap: 'ใช้ต้นทุนเท่าไร?' }],
    body: ['ลองนับเวลาตอบแชทรับจอง ตามสลิปมัดจำ และที่นั่งที่ว่างเพราะลูกค้าไม่มา ซึ่งหาคนแทนไม่ทัน', { nowrap: 'ก่อนเริ่มรอบ' }],
    unit: 'ที่นั่งที่จอง',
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
  proof: {
    title: ['See every seating, ', { nowrap: 'allergies included' }],
    body: 'Guests choose a seating and party size and answer your allergy question on the booking form. The answers appear in the booking details for your team before preparing the course.',
    srText: 'Sample data: a chef preparing the course, next to the booking details for Emma Wilson on Monday 26 Oct 2026, 18:00 - 20:00, 2 guests. The additional information shows a food allergy: no shrimp.',
    card: {
      heading: 'Booking Details',
      name: 'Emma Wilson',
      rows: [['Date & time', 'Mon 26 Oct 2026 · 18:00 - 20:00'], ['Guests', '2 guests']],
      extraHeading: 'Additional Info',
      extraLabel: 'Food allergies',
      extraValue: 'No shrimp',
    },
  },
  timeline: {
    title: 'Small counters need the numbers before the seating starts',
    body: 'Guests book and pay the deposit themselves. You see every seating before you prepare the course.',
    listLabel: 'How it works',
    active: 2,
    stops: [
      {
        when: '7 days before',
        step: 'Choose a seating',
        title: 'Guests pick their seating',
        line: 'They choose the date, seating and party size through your LINE OA.',
        more: {
          intro: 'Guests choose a seating and party size, share allergy details on one booking page and pay the deposit as they book. You see each seating’s count before ordering ingredients.',
          heading: 'Fixed seatings, complete allergy details',
          body: 'Organise seatings into round groups such as lunch and dinner, set the seats per seating and the most guests one booking can include. Ask about allergies on every booking, or let guests fill them in once on their profile.',
        },
      },
      {
        when: 'At booking',
        step: 'Pay the deposit',
        title: 'Deposits arrive with the booking',
        line: 'Each booking shows its deposit payment status.',
        more: {
          intro: 'Each booking shows whether its deposit is awaited or paid.',
          heading: 'Stop chasing deposits in chat',
          body: 'Guests attach their transfer slip on the booking page. Automatic slip checks and online payments (card, PromptPay, banking apps) depend on your plan; online payments are switched on by our team and carry a fee per transaction. Each booking shows its deposit payment status, and refunds are recorded with evidence.',
        },
      },
      {
        when: '1 day before',
        step: 'LINE reminder',
        title: 'A reminder before they come',
        line: 'Guests who book through LINE get a reminder at the time you set.',
        more: {
          intro: 'Guests who book through LINE get a reminder before their booking time.',
          heading: 'One empty seat affects the whole seating',
          body: 'Set a per-person, fixed, percentage or full-payment deposit that guests pay as they book. Guests who book through LINE get a reminder before their booking time. If a guest doesn’t arrive, mark the booking as a no-show and see it later in their customer history.',
        },
      },
      {
        when: '18:00',
        step: 'Prepare the course',
        title: 'Open the counter',
        line: 'Who’s coming, which seating, how many, and any allergies.',
      },
    ],
    phone: {
      date: 'Sunday 25 October',
      time: '18:00',
      app: 'LINE',
      now: 'now',
      sender: 'Hinoki Counter',
      message: 'Your booking is coming up',
      srText: 'Sample lock screen of a guest’s phone on Sunday 25 October at 18:00, with a LINE notification from Hinoki Counter: Your booking is coming up.',
    },
    planNote: 'Some features depend on your plan. Our team will confirm what’s included before you start.',
    mockNote: 'Mock screens with sample data · Photos are illustrative',
  },
  cost: {
    title: ['What does manual booking ', { nowrap: 'cost you?' }],
    body: ['Consider time spent answering booking chats, chasing deposit slips, and seats left empty by no-shows that can’t be refilled ', { nowrap: 'before the seating.' }],
    unit: 'booked seat',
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
  avatar: '/assets/showcase/emma-wilson-128.webp',
  cost: { bookings: 240, minutes: 5, hourlyCost: 100, missed: 6, value: 4500 },
  copy: { th, en, zh: en },
};
