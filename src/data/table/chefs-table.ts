import type { TableCopy, TablePageData } from './types';

const th: TableCopy = {
  hero: {
    title: ['ระบบจอง ', { nowrap: 'Chef’s Table' }],
    sub: ['หนึ่งกลุ่มจอง โต๊ะหน้าครัวก็เป็นของกลุ่มนั้นทั้งรอบ ', { nowrap: 'ร้านได้รับเงินก่อนสั่งวัตถุดิบ' }, ' ', { nowrap: 'และรู้ว่าใครทานอะไรไม่ได้' }],
    cta: 'ขอดูระบบสำหรับร้านคุณ',
    call: 'โทร',
    photoAlt: 'ที่นั่งเรียงยาวหน้าครัวเปิด จัดจานและแก้วไว้พร้อม',
    srText: 'ตัวอย่าง ข้อมูลสมมติ: หน้าจองของร้าน Ember Pass บนมือถือ รอบ 19:00 คืนวันศุกร์ที่ 15 ม.ค. เต็มแล้ว ลูกค้าเลือกคืนวันเสาร์ที่ 16 ม.ค. สำหรับ 6 คน เมนูชิม 8 คอร์ส รวม 21,000 บาท ร้านตรวจสลิปแล้ว และวันที่ 14 ม.ค. ลูกค้าได้รับข้อความเตือนผ่าน LINE',
  },
  booking: {
    shop: 'Ember Pass', table: 'โต๊ะหน้าครัว · รอบ 19:00', choose: 'เลือกคืน', month: 'มกราคม',
    nights: [{ day: 'ศ.', date: '15', status: 'เต็ม', state: 'full' }, { day: 'ส.', date: '16', status: 'ว่าง', state: 'selected' }, { day: 'ศ.', date: '22', status: 'ว่าง' }, { day: 'ส.', date: '23', status: 'ว่าง' }],
    guests: 'จำนวนคน', menu: 'เมนูชิม 8 คอร์ส', sum: '3,500 × 6 คน', confirm: 'จองและชำระ',
  },
  notice: { date: '14 ม.ค.', message: 'ใกล้ถึงเวลาจองของคุณ' },
  paid: { status: 'ตรวจสลิปแล้ว', booking: 'Daniel Carter · 6 คน · ส. 16 ม.ค.' },
  clients: { title: 'ร้านที่รับจองผ่าน Booking Whale', places: { 'kaito-omakase': 'ทองหล่อ และนิฮอนมาชิ', 'kinji-omakase': 'พัทยา', 'ralph-house': 'ลาดพร้าว' } },
  kitchen: {
    title: [{ nowrap: 'ครัวเตรียมได้พอดี' }, ' ', { nowrap: 'เพราะรู้ก่อนแขกมาถึง' }],
    dietary: {
      title: 'รู้ว่าใครทานอะไรไม่ได้',
      body: ['ผู้จองกรอกแทนทั้งกลุ่ม', { nowrap: 'ตั้งแต่ตอนจอง' }, ' ', { nowrap: 'ครัวจึงปรับจานได้' }, { nowrap: 'ก่อนลงมือทำ' }],
      photoAlt: 'เชฟในชุดดำกำลังเตรียมอาหารหน้าเคาน์เตอร์',
      srText: 'ตัวอย่างการจองของ Daniel Carter ฉลองวันเกิด 6 คน แพ้ถั่ว 1 คน',
      card: { occasion: 'ฉลองวันเกิด · 6 คน', need: 'แพ้ถั่ว 1 คน' },
    },
    month: {
      title: 'เปิดเดือนใหม่ เมื่อเมนูพร้อม',
      body: ['กำหนดวันสุดท้ายที่จองได้ ', { nowrap: 'ลูกค้าเห็นเฉพาะคืน' }, { nowrap: 'ที่ร้านเปิดรับ' }],
      photoAlt: 'เชฟกำลังจัดอาหารลงจานทีละจาน',
      srText: 'ตัวอย่าง: เปิดจองเดือนกุมภาพันธ์แล้ว จองได้ถึงวันเสาร์ที่ 27 ก.พ.',
      card: { status: 'เปิดจองแล้ว', month: 'กุมภาพันธ์', until: 'จองได้ถึงเสาร์ 27 ก.พ.' },
    },
  },
  payment: {
    title: [{ nowrap: 'รับเงินก่อน' }, ' ', { nowrap: 'ค่อยสั่งของ' }],
    body: ['วัตถุดิบของโต๊ะหน้าครัว', { nowrap: 'สั่งตามจำนวนแขก' }, ' ', { nowrap: 'เมื่อกลุ่มชำระแล้ว' }, ' ', { nowrap: 'ร้านจึงรู้ว่าต้องซื้อเท่าไร' }],
    points: [['ชำระครั้งเดียวทั้งกลุ่ม', 'ผู้จองแนบสลิปในหน้าจอง เพื่อนไม่ต้องโอนแยก'], ['เก็บเต็มหรือบางส่วนก็ได้', 'คิดต่อคน ต่อกลุ่ม หรือเป็นเปอร์เซ็นต์']],
    link: 'วิธีตั้งกติกามัดจำ',
    srText: 'ตัวอย่างหน้าชำระเงินบนมือถือ ยอดของทั้งกลุ่ม 21,000 บาท วันเสาร์ที่ 16 ม.ค. เวลา 19:00 สำหรับ 6 คน มีคิวอาร์สำหรับแอปธนาคารและปุ่มแนบสลิป',
    phone: { label: 'ยอดของทั้งกลุ่ม', booking: 'ส. 16 ม.ค. · 19:00 · 6 คน', scan: 'สแกนด้วยแอปธนาคาร', attach: 'แนบสลิป' },
  },
  menus: {
    title: [{ nowrap: 'สองเมนู' }, ' ', { nowrap: 'บนโต๊ะเดียวกัน' }],
    items: [['8 คอร์ส', '฿3,500 ต่อคน', 'กลุ่มแรกที่จองเป็นคนเลือกเมนูของรอบนั้น'], ['12 คอร์ส', '฿4,800 ต่อคน', 'เมื่อมีกลุ่มจองเมนูหนึ่งแล้ว อีกเมนูจองรอบเดียวกันไม่ได้']],
    photoAlt: 'เชฟและทีมครัวก้มดูอาหารที่กำลังเตรียมด้วยกัน',
    link: 'คู่มือเปิดรับจองผ่าน LINE OA',
  },
  note: 'หน้าจอเป็นตัวอย่าง ข้อมูลสมมติ ภาพถ่ายเป็นภาพประกอบ · บางฟีเจอร์ขึ้นกับแพลน ทีมงานช่วยยืนยันก่อนเริ่มใช้',
  faq: {
    title: [{ nowrap: 'คำถามจากร้าน' }, ' ', { nowrap: 'Chef’s Table' }],
    items: [
      ['ลูกค้าจองทั้งกลุ่มอย่างไร?', 'ผู้จองหนึ่งคนเปิดหน้าจองจาก LINE OA ของร้าน เข้าสู่ระบบด้วย LINE เลือกเมนูชิม วัน และรอบ แล้วใส่จำนวนคนของทั้งกลุ่ม การจองนั้นใช้โต๊ะทั้งรอบ เพื่อนในกลุ่มไม่ต้องจองแยก'],
      ['เก็บเงินล่วงหน้าแบบไหนได้?', 'เก็บเต็มจำนวน เก็บเป็นเปอร์เซ็นต์ มัดจำต่อคน หรือมัดจำคงที่ต่อกลุ่ม ผู้จองแนบสลิปโอนได้ในหน้าจอง ถ้าต้องการตรวจสลิปอัตโนมัติหรือรับชำระออนไลน์ ให้ดูแพลนที่รองรับ การรับชำระออนไลน์มีค่าธรรมเนียมต่อรายการ และทีมงานต้องเปิดให้ร้านก่อน'],
      ['ลูกค้าขอเลื่อนวันได้ไหม?', 'ร้านเลือกได้ว่าจะให้ลูกค้าเลื่อนเองหรือให้ติดต่อร้านก่อน ฟีเจอร์นี้ขึ้นกับแพลน เมื่อเลื่อนแล้ว รอบเดิมจะเปิดให้กลุ่มอื่นจอง และการจองย้ายไปอยู่ในรอบใหม่'],
      ['เก็บข้อจำกัดอาหารของแต่ละคนได้ไหม?', 'ผู้จองกรอกข้อจำกัดอาหารของทั้งกลุ่มในช่องเดียวตอนจอง เช่น "แพ้ถั่ว 1 คน ไม่ทานเนื้อวัว 2 คน" ระบบไม่มีช่องแยกสำหรับแขกแต่ละคน ถ้าต้องการรายละเอียดเพิ่ม ร้านติดต่อผู้จองจากเบอร์ในการจองได้'],
      ['ถ้าทั้งกลุ่มไม่มาตามเวลา ต้องทำอย่างไร?', 'พนักงานเปลี่ยนสถานะเป็น "ไม่มาตามเวลา" ถ้าไม่มีใครอัปเดต ระบบจะเปลี่ยนให้หลังจบเวลาจอง ประวัตินี้อยู่กับลูกค้าที่จอง ส่วนเงินที่รับไว้ ร้านเป็นคนตัดสินตามกติกาที่แจ้งลูกค้า ระบบไม่หักหรือคืนเงินเอง'],
      ['คืนที่เชฟไม่อยู่ ปิดรับจองได้ไหม?', 'ปิดรับจองเฉพาะคืนนั้นได้ ตารางประจำสัปดาห์ไม่เปลี่ยน และลูกค้ายังเลือกคืนอื่นได้เอง ถ้าครัวต้องใช้เวลาเตรียม ตั้งจำนวนวันขั้นต่ำที่ต้องจองล่วงหน้าไว้ได้ด้วย'],
      ['ระบบเตือนลูกค้าก่อนถึงวันจองไหม?', 'ลูกค้าได้รับข้อความเตือนผ่าน LINE ร้านตั้งให้ส่งล่วงหน้าเป็นชั่วโมงหรือเป็นวันได้ เลือกให้ตรงกับวันที่ครัวเริ่มเตรียมของ ถ้าจำนวนคนเปลี่ยน ผู้จองจะได้แจ้งร้านทัน'],
      ['ค่าใช้จ่ายคิดอย่างไร?', 'ราคาขึ้นกับแพลนและฟีเจอร์ที่เลือกใช้ บอกจำนวนคืนที่เปิด จำนวนเมนูชิม และวิธีเก็บเงินของร้านกับทีมงาน เพื่อขอราคาและดูตัวอย่างการตั้งค่าก่อนตัดสินใจ'],
    ],
  },
  closing: {
    title: [{ nowrap: 'เปิดโต๊ะหน้าครัว' }, ' ', { nowrap: 'ให้จองผ่าน LINE' }],
    body: ['บอกขนาดโต๊ะ เมนูชิม ', { nowrap: 'และคืนที่ครัวเปิดรับ' }, ' ', { nowrap: 'ทีมงานช่วยตั้งค่าให้ก่อนเริ่มใช้' }],
    photoAlt: 'ครัวเปิดของร้านอาหาร มีเชฟกำลังทำอาหารหลังเคาน์เตอร์',
  },
};

const en: TableCopy = {
  hero: {
    title: ['Chef’s table ', { nowrap: 'booking system' }],
    sub: 'One party books, and the kitchen table is theirs for the whole seating. You’re paid before you buy ingredients, and you know what anyone can’t eat.',
    cta: 'See it set up for your table',
    call: 'Call',
    photoAlt: 'A long row of counter seats facing an open kitchen, set with plates and glasses',
    srText: 'Sample data: the Ember Pass booking page on a phone, 19:00 seating. Friday 15 Jan is full. The guest picks Saturday 16 Jan for 6 guests, with the 8-course tasting menu at ฿21,000 in total. The slip has been checked, and on 14 Jan the guest gets a reminder on LINE.',
  },
  booking: {
    shop: 'Ember Pass', table: 'Kitchen table · 19:00 seating', choose: 'Choose a night', month: 'January',
    nights: [{ day: 'Fri', date: '15', status: 'Full', state: 'full' }, { day: 'Sat', date: '16', status: 'Open', state: 'selected' }, { day: 'Fri', date: '22', status: 'Open' }, { day: 'Sat', date: '23', status: 'Open' }],
    guests: 'Guests', menu: '8-course tasting', sum: '3,500 × 6 guests', confirm: 'Book and pay',
  },
  notice: { date: '14 Jan', message: 'Your booking is coming up' },
  paid: { status: 'Slip checked', booking: 'Daniel Carter · 6 guests · Sat 16 Jan' },
  clients: { title: 'Taking bookings with Booking Whale', places: { 'kaito-omakase': 'Thonglor and Nihonmachi', 'kinji-omakase': 'Pattaya', 'ralph-house': 'Lat Phrao' } },
  kitchen: {
    title: ['Prep exactly what you need, ', { nowrap: 'before guests arrive' }],
    dietary: {
      title: 'Know what each group can’t eat',
      body: 'The person booking fills it in for everyone, so the kitchen can change a plate before cooking starts.',
      photoAlt: 'A chef in black preparing food at the counter',
      srText: 'Sample booking: Daniel Carter, birthday, 6 guests, 1 nut allergy.',
      card: { occasion: 'Birthday · 6 guests', need: '1 nut allergy' },
    },
    month: {
      title: 'Open a new month when the menu is ready',
      body: 'Set the last date guests can book. They see only the nights you’ve opened.',
      photoAlt: 'A chef plating dishes one by one',
      srText: 'Sample: February is open for booking, up to Saturday 27 Feb.',
      card: { status: 'Now open', month: 'February', until: 'Book up to Sat 27 Feb' },
    },
  },
  payment: {
    title: [{ nowrap: 'Get paid first,' }, ' ', { nowrap: 'then buy' }],
    body: 'You buy for the kitchen table by headcount. Once the party has paid, you know how much to order.',
    points: [['One payment for the group', 'The person booking attaches the slip, so friends don’t transfer separately.'], ['In full or in part', 'Charge per guest, per party or as a percentage.']],
    link: 'Setting a deposit policy (Thai)',
    srText: 'Sample payment page on a phone: ฿21,000 for the whole party, Saturday 16 Jan at 19:00, 6 guests, with a QR code for banking apps and a button to attach the slip.',
    phone: { label: 'Total for the party', booking: 'Sat 16 Jan · 19:00 · 6 guests', scan: 'Scan with your banking app', attach: 'Attach slip' },
  },
  menus: {
    title: [{ nowrap: 'Two menus,' }, ' ', { nowrap: 'one table' }],
    items: [['8 courses', '฿3,500 per guest', 'The first party to book chooses the menu for that seating.'], ['12 courses', '฿4,800 per guest', 'Once a party books one menu, the other can’t be booked for the same seating.']],
    photoAlt: 'A chef and kitchen team looking over a dish together',
    link: 'LINE OA booking guide (Thai)',
  },
  note: 'Screens show sample data and photos are illustrative · Some features depend on your plan. Our team will confirm what’s included before you start.',
  faq: {
    title: ['Questions about chef’s table ', { nowrap: 'bookings' }],
    items: [
      ['How does a group book?', 'One person opens the booking page from your LINE OA, signs in with LINE, chooses a tasting menu, date and seating, and enters the number of guests. That booking takes the table for the seating, so friends don’t book separately.'],
      ['How can we take payment in advance?', 'In full, as a percentage, per guest or as a fixed amount per party. Guests attach a transfer slip on the booking page. If you want automatic slip checks or online payments, choose a plan that includes them. Online payments carry a transaction fee and our team needs to switch them on for you.'],
      ['Can a party move its date?', 'You choose whether guests move the booking themselves or contact you first. This depends on your plan. After a move, the original seating opens again for other parties and the booking appears under the new one.'],
      ['Can we collect dietary needs for each guest?', 'The person booking enters the whole group’s needs in one field, for example “1 nut allergy, 2 no beef”. There isn’t a separate field for each guest. If you need more detail, contact them using the phone number on the booking.'],
      ['What if the whole party doesn’t arrive?', 'Your team changes the status to no-show. If nobody updates it, the system does so after the booking ends. It stays in that customer’s history. What happens to the payment is your decision under the rules you gave the guest. The system does not deduct or refund it by itself.'],
      ['Can we close a night when the chef is away?', 'Yes. Close that night alone and your weekly schedule stays as it is. Guests can still choose another night themselves. If your kitchen needs time to prepare, you can also set how many days ahead guests have to book.'],
      ['Are guests reminded before the night?', 'Guests get a reminder on LINE. You choose how many hours or days ahead it goes out, so you can match it to the day your kitchen starts its prep. If the headcount has changed, there is still time to tell you.'],
      ['How is pricing worked out?', 'It depends on your plan and the features you choose. Tell our team how many nights you open, how many tasting menus you serve and how you take payment, then ask for a quote and an example setup before you decide.'],
    ],
  },
  closing: {
    title: ['Open your kitchen table ', { nowrap: 'to LINE bookings' }],
    body: 'Tell us your table size, tasting menus and the nights your kitchen opens. We’ll help set it up before you start.',
    photoAlt: 'An open restaurant kitchen with chefs cooking behind the counter',
  },
};

const zh: TableCopy = {
  hero: {
    title: '主厨餐桌预订系统',
    sub: [{ nowrap: '一组客人订下，' }, { nowrap: '厨房前的餐桌整场归他们。' }, { nowrap: '餐厅先收款再采购，' }, { nowrap: '也提前知道客人的忌口。' }],
    cta: '为您的餐厅申请演示',
    call: '致电',
    photoAlt: '面向开放式厨房的一排长吧台座位，餐盘和杯子已摆好',
    srText: '示例数据：手机上的 Ember Pass 预订页面，19:00 场。1月15日（周五）已订满，客人选择 1月16日（周六），6 位，8 道品鉴菜单，合计 ฿21,000。转账凭证已核对，1月14日客人在 LINE 上收到提醒。',
  },
  booking: {
    shop: 'Ember Pass', table: '厨房前餐桌 · 19:00 场', choose: '选择日期', month: '1月',
    nights: [{ day: '周五', date: '15', status: '已满', state: 'full' }, { day: '周六', date: '16', status: '可订', state: 'selected' }, { day: '周五', date: '22', status: '可订' }, { day: '周六', date: '23', status: '可订' }],
    guests: '人数', menu: '8 道品鉴菜单', sum: '3,500 × 6 位', confirm: '预订并付款',
  },
  notice: { date: '1月14日', message: '您的预订时间快到了' },
  paid: { status: '凭证已核对', booking: 'Daniel Carter · 6 位 · 1月16日 周六' },
  clients: { title: '正在使用 Booking Whale 的餐厅', places: { 'kaito-omakase': '通罗与 Nihonmachi', 'kinji-omakase': '芭提雅', 'ralph-house': '拉抛' } },
  kitchen: {
    title: [{ nowrap: '客人到店前就知道，' }, { nowrap: '备料刚刚好' }],
    dietary: {
      title: '提前知道客人的忌口',
      body: '预订人在预订时替整组填写，厨房动手前就能调整菜品。',
      photoAlt: '身穿黑色制服的主厨在吧台前准备料理',
      srText: '预订示例：Daniel Carter，庆祝生日，6 位，其中 1 位坚果过敏。',
      card: { occasion: '庆祝生日 · 6 位', need: '1 位坚果过敏' },
    },
    month: {
      title: '菜单准备好，再开放新月份',
      body: '设定可预订的最后日期，客人只会看到餐厅开放的日期。',
      photoAlt: '主厨正在逐盘摆放菜品',
      srText: '示例：2月已开放预订，最晚可订到 2月27日（周六）。',
      card: { status: '已开放预订', month: '2月', until: '可订至 2月27日 周六' },
    },
  },
  payment: {
    title: [{ nowrap: '先收款，' }, { nowrap: '再采购' }],
    body: '厨房前餐桌按人数采购食材。整组付款后，餐厅就知道该买多少。',
    points: [['整组一次付款', '由预订人上传凭证，朋友无需分别转账。'], ['可收全款或部分款项', '按人数、按组或按百分比收取。']],
    link: '订金规则制定指南（泰语）',
    srText: '手机付款页面示例：整组合计 ฿21,000，1月16日（周六）19:00，6 位，附有供银行应用扫描的二维码和上传凭证按钮。',
    phone: { label: '整组合计', booking: '1月16日 周六 · 19:00 · 6 位', scan: '用银行应用扫码', attach: '上传凭证' },
  },
  menus: {
    title: [{ nowrap: '两套菜单，' }, { nowrap: '同一张餐桌' }],
    items: [['8 道', '每位 ฿3,500', '由最先预订的一组决定该场次的菜单。'], ['12 道', '每位 ฿4,800', '一组客人订了其中一套后，另一套就不能再订同一场次。']],
    photoAlt: '主厨和厨房团队一起查看正在准备的菜品',
    link: 'LINE OA 预订指南（泰语）',
  },
  note: '示例界面，数据为虚构；系统界面目前提供泰语和英语。照片仅供示意。部分功能视方案而定，开始使用前，我们的团队会与您确认。',
  faq: {
    title: [{ nowrap: '关于主厨餐桌预订的' }, { nowrap: '常见问题' }],
    items: [
      ['整组客人如何预订？', '由一位客人从餐厅的 LINE OA 打开预订页面，用 LINE 登录，选择品鉴菜单、日期和场次，再填写整组人数。这笔预订会占用整场的餐桌，同行的朋友无需另外预订。'],
      ['可以怎样提前收款？', '可以收取全款、按百分比收取、按人数收取，或每组收取固定金额。客人在预订页面上传转账凭证。如需自动核对凭证或在线支付，请选择包含这些功能的方案；在线支付按笔收取手续费，并需由我们的团队开通。'],
      ['客人可以改期吗？', '您可以选择让客人自行改期，或请客人先联系餐厅，此功能视方案而定。改期后，原场次会重新开放给其他客人，预订则移到新的场次。'],
      ['可以分别记录每位客人的忌口吗？', '预订人在一个填写栏中写明整组客人的忌口，例如“1 位坚果过敏，2 位不吃牛肉”。系统没有为每位客人单独设置填写栏。如需更多细节，可通过预订中的电话联系预订人。'],
      ['整组客人都没有来，怎么办？', '员工将状态改为“未到店”；如果没有人更新，系统会在预订时间结束后自动更改。记录会保留在该客人的历史中。已收款项如何处理，由您按事先告知客人的规则决定，系统不会自行扣款或退款。'],
      ['主厨不在的夜晚，可以暂停预订吗？', '可以只关闭当晚的预订，每周的固定时间表不变，客人仍可自行选择其他日期。如果厨房需要时间准备，也可以设置至少提前几天预订。'],
      ['系统会在用餐前提醒客人吗？', '客人会在 LINE 上收到提醒。您可以设置提前几小时或几天发送，配合厨房开始备料的日子。如果人数有变，预订人还来得及告知餐厅。'],
      ['费用如何计算？', '费用取决于方案和所选功能。请告诉我们每月开放几晚、有几套品鉴菜单以及收款方式，先了解报价和设置示例，再做决定。'],
    ],
  },
  closing: {
    title: [{ nowrap: '让厨房前餐桌' }, { nowrap: '开放 LINE 预订' }],
    body: '告诉我们餐桌大小、品鉴菜单和厨房开放的日期，我们会在开始使用前协助设置。',
    photoAlt: '餐厅的开放式厨房，厨师在吧台后烹饪',
  },
};

const photos = '/assets/business/chefs-table';

export const chefsTable: TablePageData = {
  photos: {
    counter: { base: `${photos}/calendar-prep`, widths: [640, 1120, 1516], width: 1516, height: 1300, position: '50% 46%', positionPhone: '36% 50%' },
    menu: { base: `${photos}/menu-pairing`, widths: [640, 960], width: 960, height: 502, position: '40% 50%' },
    chef: { base: `${photos}/kitchen-table`, widths: [640, 1120], width: 1120, height: 960, position: '62% 50%' },
    plate: { base: `${photos}/tasting`, widths: [640, 1120], width: 1120, height: 960, position: '30% 50%' },
    team: { base: `${photos}/closing`, widths: [640, 960], width: 960, height: 605, position: '50% 40%' },
    hall: { base: `${photos}/chef-pass`, widths: [960, 1920], width: 1920, height: 1280, position: '50% 62%' },
  },
  amount: '฿21,000',
  guest: { name: 'Daniel Carter', avatar: '/assets/showcase/daniel-carter-128.webp' },
  copy: { th, en, zh },
};
