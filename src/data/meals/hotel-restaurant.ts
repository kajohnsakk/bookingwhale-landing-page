import type { MealsCopy, MealsPageData } from './types';

const th: MealsCopy = {
  hero: {
    title: [{ nowrap: 'ระบบจอง' }, { nowrap: 'ห้องอาหารโรงแรม' }],
    sub: [{ nowrap: 'แต่ละมื้อรับคนแยกกัน' }, ' ', { nowrap: 'แขกที่พักกับลูกค้าภายนอก' }, ' ', { nowrap: 'จองจากหน้าเดียวผ่าน LINE' }, ' ', { nowrap: 'และครัวรู้จำนวนคนก่อนเปิดมื้อ' }],
    cta: 'ขอดูระบบสำหรับห้องอาหารคุณ',
    call: 'โทร',
    photoAlt: 'พนักงานสวมถุงมือขาวรินกาแฟบนโต๊ะอาหารของโรงแรม',
    srText: 'ตัวอย่าง ข้อมูลสมมติ: หน้าจองของห้องอาหาร The Lantern Room วันเสาร์ที่ 23 ม.ค. มื้อเช้า 07:00 ว่าง 28 คน มื้อกลางวัน 12:00 ว่าง 18 คน ลูกค้าเลือกมื้อเย็น 18:30 ที่ว่าง 35 คน สำหรับ 3 คน และใส่เลขห้อง 1208',
  },
  booking: {
    shop: 'The Lantern Room', date: 'ส. 23 ม.ค.',
    meals: [['มื้อเช้า', '07:00 - 09:00', 'ว่าง 28 คน'], ['มื้อกลางวัน', '12:00 - 14:00', 'ว่าง 18 คน'], ['มื้อเย็น', '18:30 - 20:30', 'ว่าง 35 คน']],
    guests: ['จำนวนคน', '3 คน'], room: 'เลขห้อง (ถ้าพักกับเรา)', confirm: 'ยืนยันการจอง',
  },
  clients: { title: 'ร้านอาหารที่รับจองผ่าน Booking Whale', places: { 'kaito-omakase': 'ทองหล่อ และนิฮอนมาชิ', 'kinji-omakase': 'พัทยา', 'ralph-house': 'ลาดพร้าว' } },
  meals: {
    title: [{ nowrap: 'ห้องเดียว สามมื้อ' }, ' ', { nowrap: 'รับคนไม่เท่ากัน' }],
    body: ['ตั้งเวลาและจำนวนที่รับของแต่ละมื้อแยกกัน ', { nowrap: 'วันไหนมีงานเลี้ยง' }, ' ', { nowrap: 'ก็ปิดรับเฉพาะมื้อนั้นได้' }],
    items: [
      { name: 'มื้อเช้า', time: '07:00', booked: 'จองแล้ว 52 จาก 80 คน', photoAlt: 'ครัวซองต์และขนมปังในตะกร้าบนโต๊ะมื้อเช้า' },
      { name: 'มื้อกลางวัน', time: '12:00', booked: 'จองแล้ว 22 จาก 40 คน', photoAlt: 'โต๊ะบุฟเฟ่ต์ผลไม้และสลัดในห้องอาหาร' },
      { name: 'มื้อเย็น', time: '18:30', booked: 'จองแล้ว 8 จาก 40 คน', photoAlt: 'พนักงานสวมถุงมือขาวยกฝาครอบอาหารสีเงิน' },
    ],
    channels: 'โทรมาหรือจองใน LINE ก็นับที่นั่งรวมกัน',
    channelsBody: 'พนักงานบันทึกสายที่โทรเข้ามาในรายการเดียวกับ LINE',
    link: 'คู่มือเปิดรับจองผ่าน LINE OA',
  },
  guests: {
    title: [{ nowrap: 'แขกที่พัก' }, ' ', { nowrap: 'หรือลูกค้าภายนอก' }, ' ', { nowrap: 'รู้ก่อนต้อนรับ' }],
    body: ['เพิ่มช่องเลขห้องแบบไม่บังคับในหน้าจอง ', { nowrap: 'แขกที่พักใส่เลขห้อง' }, ' ', { nowrap: 'ลูกค้าภายนอกข้ามได้' }, ' ', { nowrap: 'ทีมหน้าห้องเห็นคำตอบ' }, { nowrap: 'ในการจองทุกครั้ง' }],
    check: [{ nowrap: 'ลูกค้าเป็นคนกรอกเอง' }, ' ', { nowrap: 'พนักงานจึงควรทวนเลขห้อง' }, { nowrap: 'เมื่อมาถึง' }],
    srText: 'ตัวอย่างการจองมื้อเย็น 18:30 สองรายการ: Daniel Carter 3 คน เลขห้อง 1208 และคุณวรินทร์ 3 คน ไม่ได้กรอกเลขห้อง',
    label: 'เลขห้อง',
    staying: { name: 'Daniel Carter', detail: 'มื้อเย็น 18:30 · 3 คน' },
    visitor: { name: 'คุณวรินทร์', initial: 'ว', detail: 'มื้อเย็น 18:30 · 3 คน', empty: 'ไม่ได้กรอก' },
  },
  brunch: {
    title: [{ nowrap: 'บรันช์วันอาทิตย์' }, ' ', { nowrap: 'แบ่งเป็นสองรอบ' }],
    points: [
      ['รอบแรกใกล้เต็ม ลูกค้าเห็นรอบบ่าย', 'เว้นช่วงระหว่างรอบ ให้ทีมมีเวลาจัดโต๊ะใหม่'],
      ['เก็บมัดจำเฉพาะบรันช์', 'มื้ออื่นในสัปดาห์จองได้โดยไม่ต้องมัดจำ'],
      ['กลุ่มเกิน 8 คน ติดต่อก่อน', ['ตั้งจำนวนสูงสุดต่อการจอง ', { nowrap: 'และบอกช่องทางให้กลุ่มใหญ่' }]],
    ],
    photoAlt: 'ครัวซองต์และกาแฟบนโต๊ะบรันช์',
    srText: 'ตัวอย่างบรันช์วันอาทิตย์ที่ 24 ม.ค.: รอบ 10:30 ว่าง 5 คน และรอบ 13:00 ว่าง 30 คน',
    card: { title: 'บรันช์', date: 'อา. 24 ม.ค.', rounds: [['10:30 - 12:30', 'ว่าง 5 คน'], ['13:00 - 15:00', 'ว่าง 30 คน']] },
    link: 'วิธีตั้งกติกามัดจำ',
  },
  note: 'หน้าจอเป็นตัวอย่าง ข้อมูลสมมติ ภาพถ่ายเป็นภาพประกอบ · บางฟีเจอร์ขึ้นกับแพลน ทีมงานช่วยยืนยันก่อนเริ่มใช้',
  faq: {
    title: [{ nowrap: 'คำถามจาก' }, { nowrap: 'ห้องอาหารโรงแรม' }],
    items: [
      ['เชื่อมกับระบบห้องพักของโรงแรมไหม?', 'ไม่เชื่อม Booking Whale ดูแลเฉพาะการจองห้องอาหาร เลขห้องเป็นข้อมูลที่ลูกค้ากรอก ระบบไม่ตรวจกับรายชื่อผู้เข้าพักและไม่ลงบิลเข้าห้อง ค่าอาหารยังเก็บตามขั้นตอนเดิมของโรงแรม'],
      ['ลูกค้าที่โทรมาจองทำอย่างไร?', 'พนักงานเปิดหน้าสร้างการจอง เลือกวัน รอบ จำนวนคน และใส่ชื่อกับเบอร์ลูกค้า การจองนี้ใช้ที่นั่งรอบเดียวกับที่ลูกค้าจองผ่าน LINE จึงเห็นจำนวนที่เหลือตรงกัน'],
      ['ลูกค้าภายนอกจองได้ไหม?', 'จองได้ผ่าน LINE OA เหมือนแขกที่พัก ช่องเลขห้องตั้งเป็นไม่บังคับ ลูกค้าภายนอกจึงข้ามได้ ช่องข้อมูลเพิ่มเติมใช้ได้ตามแพลน'],
      ['ถามเรื่องอาหารที่แพ้หรือเก้าอี้เด็กได้ไหม?', 'เพิ่มคำถามอื่นในหน้าจองได้ เช่น อาหารที่แพ้ หรือจำนวนเก้าอี้เด็ก คำตอบแสดงในรายละเอียดการจอง ทีมงานจึงแจ้งครัวและจัดโต๊ะไว้ก่อนได้ ช่องข้อมูลเพิ่มเติมขึ้นกับแพลน'],
      ['เก็บมัดจำเฉพาะบรันช์วันอาทิตย์ได้หรือไม่?', 'ได้ ถ้าตั้งบรันช์เป็นแพ็กเกจแยก แล้วเลือกเก็บเฉพาะแพ็กเกจนั้น กติกามัดจำตั้งตามแพ็กเกจ วันในสัปดาห์ ช่วงวันที่ หรือจำนวนคนขั้นต่ำ แต่แยกตามรอบไม่ได้ ลูกค้าแนบสลิปในหน้าจอง ส่วนการตรวจสลิปอัตโนมัติขึ้นกับแพลน'],
      ['ปิดรับจองวันที่มีงานเลี้ยงได้ไหม?', 'ปิดทั้งวันหรือปรับเฉพาะรอบในวันนั้นได้ ตารางปกติไม่เปลี่ยน การจองที่มีอยู่แล้วไม่ถูกยกเลิก ทีมงานจึงควรติดต่อลูกค้ากลุ่มนั้นเอง'],
      ['มีข้อความเตือนก่อนถึงมื้อไหม?', 'ลูกค้าที่จองผ่าน LINE ได้รับข้อความเตือนก่อนถึงเวลา ฟีเจอร์นี้ใช้ได้ตามแพลน ส่วนลูกค้าที่โทรมาจอง ทีมงานใช้เบอร์โทรในรายการจองติดต่อเองได้'],
      ['คิดราคาอย่างไรถ้ามีหลายห้องอาหาร?', 'บอกจำนวนห้องอาหาร มื้อที่เปิด และฟีเจอร์ที่ต้องการกับทีมงาน เราจะแนะนำแพลนที่เหมาะและเสนอราคาก่อนเริ่มตั้งค่า'],
    ],
  },
  closing: {
    title: [{ nowrap: 'เปิดมื้อถัดไป' }, ' ', { nowrap: 'ด้วยรายชื่อที่ครบ' }],
    body: ['บอกมื้อที่เปิด จำนวนที่รับ และข้อมูลที่ต้องถามแขก ', { nowrap: 'ทีมงานช่วยตั้งค่าให้' }, { nowrap: 'ก่อนเริ่มใช้' }],
    photoAlt: 'ดอกไม้ ขนม และกาน้ำชาบนโต๊ะอาหารผ้าปูขาว',
  },
};

const en: MealsCopy = {
  hero: {
    title: 'Hotel restaurant reservation system',
    sub: 'Each meal has its own capacity. Hotel guests and visitors book from the same page on LINE, and the kitchen knows the headcount before each meal.',
    cta: 'See it set up for your restaurant',
    call: 'Call',
    photoAlt: 'A server in white gloves pouring coffee at a hotel dining table',
    srText: 'Sample data: the booking page of The Lantern Room for Saturday 23 Jan. Breakfast at 07:00 has 28 seats left and lunch at 12:00 has 18. The guest picks dinner at 18:30, with 35 seats left, for 3 guests and enters room number 1208.',
  },
  booking: {
    shop: 'The Lantern Room', date: 'Sat 23 Jan',
    meals: [['Breakfast', '07:00 - 09:00', '28 left'], ['Lunch', '12:00 - 14:00', '18 left'], ['Dinner', '18:30 - 20:30', '35 left']],
    guests: ['Guests', '3 guests'], room: 'Room number (if staying with us)', confirm: 'Confirm booking',
  },
  clients: { title: 'Taking bookings with Booking Whale', places: { 'kaito-omakase': 'Thonglor and Nihonmachi', 'kinji-omakase': 'Pattaya', 'ralph-house': 'Lat Phrao' } },
  meals: {
    title: 'One room, three meals, different headcounts',
    body: 'Set the time and capacity for each meal. When the room hosts a function, close only the meal it affects.',
    items: [
      { name: 'Breakfast', time: '07:00', booked: '52 of 80 booked', photoAlt: 'Croissants and a basket of bread on a breakfast table' },
      { name: 'Lunch', time: '12:00', booked: '22 of 40 booked', photoAlt: 'A buffet of fruit and salads in a restaurant' },
      { name: 'Dinner', time: '18:30', booked: '8 of 40 booked', photoAlt: 'A server in white gloves lifting a silver cloche' },
    ],
    channels: 'Phone and LINE bookings share the same seats.',
    channelsBody: 'Your team adds phone bookings to the same list as LINE.',
    link: 'LINE OA booking guide (Thai)',
  },
  guests: {
    title: 'Know who’s a hotel guest before they arrive',
    body: 'Add an optional room number field to the booking page. Hotel guests fill it in, visitors skip it, and your front team sees the answer on every booking.',
    check: 'Guests type it in themselves, so check the room number when they arrive.',
    srText: 'Two sample bookings for dinner at 18:30: Daniel Carter, 3 guests, room number 1208, and Khun Warin, 3 guests, with no room number.',
    label: 'Room number',
    staying: { name: 'Daniel Carter', detail: 'Dinner 18:30 · 3 guests' },
    visitor: { name: 'Khun Warin', initial: 'W', detail: 'Dinner 18:30 · 3 guests', empty: 'Left blank' },
  },
  brunch: {
    title: ['Sunday brunch ', { nowrap: 'in two rounds' }],
    points: [
      ['First round nearly full? Guests see the next one', 'Leave a gap between rounds so your team can reset the tables.'],
      ['A deposit for brunch only', 'Other meals in the week can be booked without one.'],
      ['Groups over 8 contact you first', 'Set a maximum per booking and tell larger groups how to reach you.'],
    ],
    photoAlt: 'Croissants and coffee on a brunch table',
    srText: 'Sample Sunday brunch on 24 Jan: the 10:30 round has 5 seats left and the 13:00 round has 30.',
    card: { title: 'Brunch', date: 'Sun 24 Jan', rounds: [['10:30 - 12:30', '5 left'], ['13:00 - 15:00', '30 left']] },
    link: 'Setting a deposit policy (Thai)',
  },
  note: 'Screens show sample data and photos are illustrative · Some features depend on your plan. Our team will confirm what’s included before you start.',
  faq: {
    title: ['Questions from ', { nowrap: 'hotel restaurants' }],
    items: [
      ['Does it connect to our hotel’s room system?', 'No. Booking Whale handles restaurant bookings only. The room number is typed in by the guest. It isn’t checked against your guest list, and meals aren’t charged to the room. You collect payment for food the way your hotel does today.'],
      ['What about guests who call to book?', 'Your team opens the new booking screen, chooses the date, round and party size, and enters the guest’s name and phone number. It uses seats from the same round as LINE bookings, so everyone sees the same number left.'],
      ['Can people who aren’t staying with us book?', 'Yes, through the LINE OA in the same way as hotel guests. Make the room number optional so visitors can skip it. Additional information fields depend on your plan.'],
      ['Can we ask about allergies or high chairs?', 'Yes. Add your own questions to the booking page, such as food allergies or how many high chairs a family needs. The answers appear in the booking details, so your team can tell the kitchen and set the table ahead of time. Additional fields depend on your plan.'],
      ['Can we take a deposit for Sunday brunch only?', 'Yes, if brunch is its own package and the rule covers only that package. Deposit rules can follow the package, day of the week, date range or a minimum party size, but not an individual round. Guests attach a slip on the booking page, and automatic slip checks depend on your plan.'],
      ['Can we close bookings when there is a function?', 'Close the whole day or adjust the rounds for that date, and your regular schedule stays the same. Existing bookings are not cancelled, so your team should contact those guests.'],
      ['Are guests reminded before their meal?', 'Guests who book through LINE get a reminder there before their booking. This depends on your plan. For guests who booked by phone, your team can call the number saved with the booking.'],
      ['How does pricing work for several restaurants?', 'Tell us how many restaurants you run, which meals they serve and the features you need. We’ll suggest a plan and give you a quote before setup begins.'],
    ],
  },
  closing: {
    title: 'Start the next meal with a complete list',
    body: 'Tell us which meals you serve, how many guests you take and what you need to ask. We’ll help set it up before you start.',
    photoAlt: 'Flowers, pastries and a teapot on a table with a white cloth',
  },
};

const zh: MealsCopy = {
  hero: {
    title: [{ nowrap: '酒店餐厅' }, { nowrap: '预订系统' }],
    sub: [{ nowrap: '每个餐段分别设置人数，' }, { nowrap: '住客和外来客人' }, { nowrap: '在 LINE 的同一页面预订，' }, { nowrap: '厨房开餐前就知道人数。' }],
    cta: '为您的餐厅申请演示',
    call: '致电',
    photoAlt: '戴白手套的服务员在酒店餐桌旁倒咖啡',
    srText: '示例数据：The Lantern Room 餐厅 1月23日（周六）的预订页面。早餐 07:00 剩余 28 位，午餐 12:00 剩余 18 位。客人选择剩余 35 位的 18:30 晚餐，共 3 位，并填写房号 1208。',
  },
  booking: {
    shop: 'The Lantern Room', date: '1月23日 周六',
    meals: [['早餐', '07:00 - 09:00', '剩余 28 位'], ['午餐', '12:00 - 14:00', '剩余 18 位'], ['晚餐', '18:30 - 20:30', '剩余 35 位']],
    guests: ['人数', '3 位'], room: '房号（如入住本酒店）', confirm: '确认预订',
  },
  clients: { title: '正在使用 Booking Whale 的餐厅', places: { 'kaito-omakase': '通罗与 Nihonmachi', 'kinji-omakase': '芭提雅', 'ralph-house': '拉抛' } },
  meals: {
    title: [{ nowrap: '一间餐厅，三个餐段，' }, { nowrap: '人数各不相同' }],
    body: [{ nowrap: '分别设置每个餐段的' }, { nowrap: '时间和人数上限。' }, { nowrap: '遇到宴会，' }, { nowrap: '可以只关闭那个餐段。' }],
    items: [
      { name: '早餐', time: '07:00', booked: '已订 52 / 80 位', photoAlt: '早餐桌上的可颂和一篮面包' },
      { name: '午餐', time: '12:00', booked: '已订 22 / 40 位', photoAlt: '餐厅里的水果和沙拉自助餐台' },
      { name: '晚餐', time: '18:30', booked: '已订 8 / 40 位', photoAlt: '戴白手套的服务员揭开银色餐盖' },
    ],
    channels: '电话和 LINE 预订共用同一批座位。',
    channelsBody: '员工把电话预订录入与 LINE 相同的列表。',
    link: 'LINE OA 预订指南（泰语）',
  },
  guests: {
    title: [{ nowrap: '是住客还是外来客人，' }, { nowrap: '迎客前就知道' }],
    body: '在预订页面加入选填的房号栏。住客填写房号，外来客人可以跳过，前厅在每笔预订中都能看到答案。',
    check: '房号由客人自行填写，到店时请再次核对。',
    srText: '两笔 18:30 晚餐的预订示例：Daniel Carter，3 位，房号 1208；Khun Warin，3 位，未填写房号。',
    label: '房号',
    staying: { name: 'Daniel Carter', detail: '晚餐 18:30 · 3 位' },
    visitor: { name: 'Khun Warin', initial: 'W', detail: '晚餐 18:30 · 3 位', empty: '未填写' },
  },
  brunch: {
    title: [{ nowrap: '周日早午餐' }, { nowrap: '分为两场' }],
    points: [
      ['第一场快满时，客人会看到下午场', '两场之间留出时间，方便团队重新布置餐桌。'],
      ['只对早午餐收订金', '一周中的其他餐段无需订金即可预订。'],
      ['超过 8 位请先联系餐厅', '设置每笔预订的人数上限，并告诉人数较多的客人如何联系。'],
    ],
    photoAlt: '早午餐桌上的可颂和咖啡',
    srText: '1月24日（周日）早午餐示例：10:30 场剩余 5 位，13:00 场剩余 30 位。',
    card: { title: '早午餐', date: '1月24日 周日', rounds: [['10:30 - 12:30', '剩余 5 位'], ['13:00 - 15:00', '剩余 30 位']] },
    link: '订金规则制定指南（泰语）',
  },
  note: '示例界面，数据为虚构；系统界面目前提供泰语和英语。照片仅供示意。部分功能视方案而定，开始使用前，我们的团队会与您确认。',
  faq: {
    title: [{ nowrap: '酒店餐厅' }, { nowrap: '常见问题' }],
    items: [
      ['会与酒店的客房系统对接吗？', '不会。Booking Whale 只处理餐厅预订。房号由客人自行填写，系统不会与住客名单核对，也不会把餐费记入房账。餐费仍按酒店现有流程收取。'],
      ['客人打电话预订怎么办？', '员工打开新建预订页面，选择日期、场次和人数，并填写客人的姓名和电话。该预订与 LINE 预订使用同一场次的座位，因此看到的剩余人数一致。'],
      ['非住店客人可以预订吗？', '可以，与住客一样通过 LINE OA 预订。把房号设为选填，外来客人就可以跳过。附加信息功能视方案而定。'],
      ['可以询问食物过敏或儿童椅吗？', '可以。您可以在预订页面加入其他问题，例如食物过敏或需要几张儿童椅。答案显示在预订详情中，团队可以提前告知厨房并布置餐桌。附加信息功能视方案而定。'],
      ['可以只对周日早午餐收订金吗？', '可以。把早午餐设为单独的预订项目，再让订金规则只适用于该项目。规则可按预订项目、星期、日期范围或最低人数设置，但不能按单个场次设置。客人在预订页面上传转账凭证，自动核对视方案而定。'],
      ['有宴会时可以关闭预订吗？', '可以关闭全天，或只调整当天的场次，平日时间表不变。已有的预订不会被取消，因此请团队主动联系这些客人。'],
      ['用餐前会提醒客人吗？', '通过 LINE 预订的客人会在用餐前收到 LINE 提醒，此功能视方案而定。电话预订的客人，员工可以用预订中保存的电话联系。'],
      ['有多家餐厅时如何收费？', '请告诉我们餐厅数量、供应的餐段和需要的功能，我们会推荐合适的方案，并在设置前提供报价。'],
    ],
  },
  closing: {
    title: [{ nowrap: '下一个餐段，' }, { nowrap: '从完整的名单开始' }],
    body: '告诉我们供应哪些餐段、接待多少人，以及需要向客人询问什么，我们会在开始使用前协助设置。',
    photoAlt: '铺着白桌布的餐桌上摆着鲜花、点心和茶壶',
  },
};

const photos = '/assets/business/hotel-restaurant';

export const hotelRestaurant: MealsPageData = {
  photos: {
    hero: { base: `${photos}/coffee-service`, widths: [800, 1280, 1920], width: 1920, height: 1517, position: '16% 50%', positionPhone: '30% 60%' },
    meals: [
      { base: `${photos}/breakfast`, widths: [640, 1200], width: 1200, height: 1669, position: '50% 60%' },
      { base: `${photos}/lunch`, widths: [640, 1200], width: 1200, height: 1670, position: '50% 70%' },
      { base: `${photos}/dinner`, widths: [640, 1200], width: 1200, height: 1600, position: '50% 36%' },
    ],
    brunch: { base: `${photos}/sunday-brunch`, widths: [800, 1600], width: 1600, height: 1152, position: '40% 60%' },
    closing: { base: `${photos}/closing`, widths: [640, 1120], width: 1120, height: 799, position: '40% 50%' },
  },
  room: '1208',
  avatar: '/assets/showcase/daniel-carter-128.webp',
  copy: { th, en, zh },
};
