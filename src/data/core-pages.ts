export type CoreLocale = 'th' | 'en' | 'zh';
type Pair = [string, string];

export const coreShared = {
  th: { call: 'โทร', selected: 'เลือกแล้ว', note: 'หน้าจอเป็นตัวอย่าง ข้อมูลสมมติ ภาพถ่ายเป็นภาพประกอบ · บางฟีเจอร์ขึ้นกับแพ็กเกจ ทีมงานช่วยยืนยันก่อนเริ่มใช้', other: 'ดูรูปแบบสำหรับธุรกิจอื่น', reading: 'อ่านต่อ', guide: 'คู่มือเริ่มรับจองผ่าน LINE OA' },
  en: { call: 'Call', selected: 'Selected', note: 'Sample screens with fictional data. Photos are illustrative. Some features depend on your plan, and our team confirms them before you start.', other: 'Explore other business types', reading: 'Further reading', guide: 'LINE OA booking guide (Thai)' },
  zh: { call: '致电', selected: '已选择', note: '界面为示例，数据均为虚构，照片仅供参考。部分功能取决于套餐，团队会在开通前与您确认。', other: '查看其他行业方案', reading: '延伸阅读', guide: 'LINE OA 预约入门指南（泰语）' },
} as const;

export type DiningCopy = {
  title: string; accent: string; lead: string; cta: string; heroAlt: string;
  card: { shop: string; date: string; guests: string; count: string; times: Pair[]; confirm: string; sr: string };
  walkin: { title: string; body: string; alt: string; card: string; rows: [string, number, string][]; legend: [string, string, string]; points: Pair[]; sr: string };
  tonight: { title: string; body: string; date: string; sittings: { time: string; count: string; unit: string; parties: Pair[]; more?: string }[]; sr: string };
  styles: { title: string; items: { name: string; body: string; example: string }[]; link: string };
  cost: { title: string; body: string; unit: string };
  faq: string; closing: { title: string; body: string; alt: string }; article: string;
};

export const diningCopy: Record<CoreLocale, DiningCopy> = {
  th: {
    title: 'ระบบจองร้านอาหาร', accent: 'รู้ยอดก่อนเปิดมื้อ',
    lead: 'ลูกค้าเลือกวัน เวลา และจำนวนคนผ่าน LINE OA ร้านเห็นยอดจองล่วงหน้า และยังเหลือโต๊ะให้ลูกค้าหน้าร้าน',
    cta: 'ขอดูระบบสำหรับร้านคุณ', heroAlt: 'โต๊ะในร้านอาหารจัดจานและแก้วพร้อมรับลูกค้า',
    card: { shop: 'Olive & Oak', date: 'ศ. 22 ม.ค.', guests: 'จำนวนคน', count: '4 คน', times: [['18:00', 'เต็มแล้ว'], ['19:00', 'ว่าง 6 คน'], ['20:30', 'ว่าง 8 คน']], confirm: 'ยืนยันการจอง', sr: 'ตัวอย่างหน้าจอง ลูกค้าเลือกมื้อเย็นวันศุกร์ที่ 22 มกราคม เวลา 19:00 สำหรับ 4 คน' },
    walkin: {
      title: 'เปิดจองบางส่วน เหลือที่ให้ walk-in', body: 'ร้านกำหนดเองว่าแต่ละรอบรับจองล่วงหน้ากี่คน ที่นั่งส่วนที่เหลือไว้รับลูกค้าที่แวะเข้ามา',
      alt: 'พื้นที่นั่งในร้านอาหารบรรยากาศอบอุ่น', card: 'ที่นั่งต่อรอบ 40 ที่',
      rows: [['18:00', 60, '24 ที่'], ['19:00', 45, '18 ที่'], ['20:30', 35, '14 ที่']], legend: ['เปิดให้จอง', 'เก็บไว้ให้ walk-in', 'ตัวอย่างการแบ่งที่นั่ง'],
      points: [['แต่ละรอบไม่ต้องเท่ากัน', 'รอบที่ลูกค้าเดินเข้าร้านเยอะ เปิดให้จองน้อยลงได้'], ['ปิดรับเมื่อครบ', 'รอบที่ครบจำนวนแล้วขึ้นว่าเต็ม ลูกค้าเลือกเวลาอื่นต่อได้ทันที'], ['วันพิเศษตั้งแยก', 'วันหยุดหรือวันที่รับงานเลี้ยง กำหนดเวลาและจำนวนเฉพาะวันนั้น']],
      sr: 'ตัวอย่างร้าน 40 ที่นั่ง เปิดให้จองรอบ 18:00 จำนวน 24 ที่ รอบ 19:00 จำนวน 18 ที่ และรอบ 20:30 จำนวน 14 ที่',
    },
    tonight: {
      title: 'ก่อนเปิดร้าน เห็นครบว่าใครมาบ้าง', body: 'เวลา จำนวนคน และสถานะอยู่ในรายการเดียว ใช้จัดโต๊ะและคุยแผนกับทีม', date: 'ศุกร์ 22 มกราคม',
      sittings: [{ time: '18:00', count: '24', unit: 'คน', parties: [['จองผ่าน LINE', '4 คน'], ['โทรจอง', '2 คน'], ['ฉลองวันเกิด', '6 คน']], more: 'อีก 4 โต๊ะ' }, { time: '19:00', count: '12', unit: 'คน', parties: [['ขอโต๊ะริมหน้าต่าง', '2 คน'], ['เลี้ยงทีมงาน', '6 คน'], ['จองผ่าน LINE', '4 คน']] }, { time: '20:30', count: '6', unit: 'คน', parties: [['จองผ่าน LINE', '4 คน'], ['โทรจอง', '2 คน']] }],
      sr: 'ตัวอย่างยอดจองวันศุกร์ที่ 22 มกราคม รอบ 18:00 จำนวน 24 คน รอบ 19:00 จำนวน 12 คน และรอบ 20:30 จำนวน 6 คน',
    },
    styles: { title: 'วางรอบตามวิธีที่ร้านเสิร์ฟ', items: [{ name: 'ร้านอาหารมื้อเย็น', body: 'เปิดหลายรอบต่อคืน ลูกค้าเลือกเวลาและจำนวนคนเอง ร้านเตรียมที่นั่งได้ตรงรอบ', example: 'รอบ 18:00 และ 19:30' }, { name: 'คาเฟ่', body: 'รับจองเฉพาะบางส่วน คนที่นัดเพื่อนไว้มีที่นั่ง คนที่แวะเข้ามาก็ยังมีโต๊ะ', example: 'จองได้ 8 จาก 20 ที่' }, { name: 'ร้านที่เสิร์ฟเป็นรอบ', body: 'ทั้งร้านเริ่มพร้อมกัน ครัวใช้ยอดจองเตรียมวัตถุดิบและทีมบริการ', example: 'รอบ 19:00 รับ 12 คน' }], link: 'ดูรูปแบบสำหรับร้านโอมากาเสะ' },
    cost: { title: 'รับจองเองทุกเดือน ใช้เวลาเท่าไร', body: 'ลองนับเวลาตอบแชทรับจอง และโต๊ะที่ลูกค้าไม่มาแล้วขายต่อไม่ได้', unit: 'โต๊ะที่จอง' },
    faq: 'คำถามจากร้านอาหาร', closing: { title: 'ให้การจองเข้ากับร้านคุณ', body: 'บอกช่วงเวลาที่เปิด จำนวนคนที่รับไหว และวิธีรับ walk-in ทีมงานช่วยวางรอบให้เข้ากับแต่ละมื้อ', alt: 'โต๊ะริมหน้าต่างในร้านอาหารช่วงบ่าย' }, article: 'แนวทางจัดการการจองร้านอาหาร',
  },
  en: {
    title: 'Restaurant booking system', accent: 'Know the count before service',
    lead: 'Guests choose a date, time and party size through LINE OA. You see bookings ahead and still keep tables for walk-ins.',
    cta: 'Request a restaurant demo', heroAlt: 'Restaurant dining tables set with plates and glasses',
    card: { shop: 'Olive & Oak', date: 'Fri 22 Jan', guests: 'Party size', count: '4 guests', times: [['18:00', 'Full'], ['19:00', '6 seats left'], ['20:30', '8 seats left']], confirm: 'Confirm booking', sr: 'Sample booking page: a guest chooses dinner on Friday 22 January at 19:00 for 4 people.' },
    walkin: {
      title: 'Open some seats. Keep the rest for walk-ins.', body: 'You decide how many guests can book each sitting. The remaining seats stay free for people who drop in.',
      alt: 'Dining area in a warmly lit restaurant', card: '40 seats per sitting',
      rows: [['18:00', 60, '24 seats'], ['19:00', 45, '18 seats'], ['20:30', 35, '14 seats']], legend: ['Open for booking', 'Kept for walk-ins', 'Example seat allocation'],
      points: [['Sittings can differ', 'Open fewer seats for booking when more guests usually walk in.'], ['Closed when full', 'A sitting that reaches its limit shows as full, and guests pick another time.'], ['Special days set apart', 'Give holidays and private events their own times and limits.']],
      sr: 'Sample 40-seat restaurant: 24 seats open for booking at 18:00, 18 seats at 19:00 and 14 seats at 20:30.',
    },
    tonight: {
      title: 'See who is coming before you open', body: 'Times, party sizes and booking status sit in one list, ready for seating and the team briefing.', date: 'Friday 22 January',
      sittings: [{ time: '18:00', count: '24', unit: 'guests', parties: [['Booked on LINE', '4 guests'], ['Phone booking', '2 guests'], ['Birthday', '6 guests']], more: '4 more tables' }, { time: '19:00', count: '12', unit: 'guests', parties: [['Window table', '2 guests'], ['Team dinner', '6 guests'], ['Booked on LINE', '4 guests']] }, { time: '20:30', count: '6', unit: 'guests', parties: [['Booked on LINE', '4 guests'], ['Phone booking', '2 guests']] }],
      sr: 'Sample count for Friday 22 January: 24 guests at 18:00, 12 guests at 19:00 and 6 guests at 20:30.',
    },
    styles: { title: 'Sittings that follow how you serve', items: [{ name: 'Dinner restaurants', body: 'Run several sittings a night. Guests choose a time and party size, and you set tables for each round.', example: 'Sittings at 18:00 and 19:30' }, { name: 'Cafés', body: 'Take bookings for part of the room. Friends who planned ahead have a table, and so do people dropping in.', example: '8 of 20 seats bookable' }, { name: 'Set-time dining', body: 'Everyone starts together, so the kitchen plans ingredients and staff from the booked count.', example: '19:00 sitting for 12 guests' }], link: 'See the omakase setup' },
    cost: { title: 'How long do manual reservations take each month?', body: 'Count the time spent answering chats, and the tables left empty after a no-show.', unit: 'table booking' },
    faq: 'Questions from restaurants', closing: { title: 'Bookings that fit your restaurant', body: 'Share your opening hours, guest capacity and how you handle walk-ins. We’ll help you plan sittings for every service.', alt: 'Window tables in a restaurant in the afternoon' }, article: 'Restaurant booking guide (Thai)',
  },
  zh: {
    title: '餐厅预约系统', accent: '开餐前掌握预订人数',
    lead: '顾客通过 LINE OA 选择日期、时间和人数。餐厅提前看到预订，也能为到店顾客保留座位。',
    cta: '预约餐厅方案演示', heroAlt: '摆好餐盘和酒杯的餐厅餐桌',
    card: { shop: 'Olive & Oak', date: '1月22日 周五', guests: '人数', count: '4 位', times: [['18:00', '已满'], ['19:00', '余 6 位'], ['20:30', '余 8 位']], confirm: '确认预约', sr: '示例预约页面：顾客选择 1 月 22 日周五 19:00 晚餐，共 4 位。' },
    walkin: {
      title: '开放部分预订，为到店顾客留位', body: '每个时段接受多少位预订由餐厅决定，其余座位留给直接到店的顾客。',
      alt: '灯光温暖的餐厅用餐区', card: '每时段 40 个座位',
      rows: [['18:00', 60, '24 位'], ['19:00', 45, '18 位'], ['20:30', 35, '14 位']], legend: ['开放预订', '留给到店顾客', '座位分配示例'],
      points: [['各时段可不同', '到店顾客较多的时段，可以减少预订名额。'], ['满额自动关闭', '达到人数上限的时段显示已满，顾客可改选其他时间。'], ['特殊日期单独设置', '节假日或包场日可设定当天的时间与人数。']],
      sr: '示例 40 座餐厅：18:00 开放 24 位，19:00 开放 18 位，20:30 开放 14 位。',
    },
    tonight: {
      title: '营业前，清楚知道谁会来', body: '时间、人数和状态集中在一份列表，方便安排座位并与团队沟通。', date: '1月22日 周五',
      sittings: [{ time: '18:00', count: '24', unit: '位', parties: [['LINE 预订', '4 位'], ['电话预订', '2 位'], ['庆祝生日', '6 位']], more: '另外 4 桌' }, { time: '19:00', count: '12', unit: '位', parties: [['靠窗座位', '2 位'], ['团队聚餐', '6 位'], ['LINE 预订', '4 位']] }, { time: '20:30', count: '6', unit: '位', parties: [['LINE 预订', '4 位'], ['电话预订', '2 位']] }],
      sr: '1 月 22 日周五示例人数：18:00 共 24 位，19:00 共 12 位，20:30 共 6 位。',
    },
    styles: { title: '按餐厅的服务方式安排时段', items: [{ name: '晚餐餐厅', body: '每晚开放多个时段，顾客自选时间和人数，餐厅按时段准备座位。', example: '18:00 与 19:30 两个时段' }, { name: '咖啡馆', body: '只开放部分座位预订，提前约好的朋友有座，临时到店的顾客也有位置。', example: '20 个座位开放 8 个' }, { name: '定时开餐的餐厅', body: '全场同时开始，厨房按预订人数准备食材与服务人员。', example: '19:00 时段接待 12 位' }], link: '查看 Omakase 餐厅方案' },
    cost: { title: '每月人工接受预订要花多少时间？', body: '算一算回复聊天的时间，以及顾客未到店而空置的餐桌。', unit: '桌预订' },
    faq: '餐厅常见问题', closing: { title: '让预约配合您的餐厅', body: '告诉我们营业时间、可接待人数及到店顾客的安排，团队会协助规划每个用餐时段。', alt: '午后餐厅的靠窗座位' }, article: '餐厅预约管理指南（泰语）',
  },
};

export type StudioCopy = {
  title: string; accent: string; lead: string; cta: string;
  classes: { name: string; time: string; booked: string; alt: string }[];
  week: { title: string; body: string; days: string[]; labels: [string, string, string, string]; pick: { title: string; time: string; left: string; button: string }; sr: string };
  roster: { title: string; body: string; card: string; count: string; people: Pair[]; more: string; points: Pair[]; sr: string };
  cost: { title: string; body: string; unit: string };
  faq: string; closing: { title: string; body: string; alt: string };
};

export const studioCopy: Record<CoreLocale, StudioCopy> = {
  th: {
    title: 'ระบบจองคลาสฟิตเนส', accent: 'และรอบฝึกกีฬา',
    lead: 'ผู้เรียนเลือกคลาสและเวลาผ่าน LINE OA ผู้สอนเห็นรายชื่อก่อนเริ่มทุกรอบ ใช้ได้ทั้งคลาสกลุ่มและเทรนตัวต่อตัว',
    cta: 'ขอดูระบบสำหรับธุรกิจคุณ',
    classes: [{ name: 'คลาสกลุ่ม', time: 'รอบ 18:00 · 60 นาที', booked: 'รับ 10 คน', alt: 'ผู้เข้าร่วมคลาสโยคะกำลังฝึกด้วยกันในสตูดิโอ' }, { name: 'มวยกลุ่มเล็ก', time: 'รอบ 09:00 · 60 นาที', booked: 'รับ 6 คน', alt: 'โค้ชสอนท่ามวยให้ผู้ฝึกในยิม' }, { name: 'เทรนส่วนตัว', time: 'รอบ 14:00 · 60 นาที', booked: 'รับ 1 คน', alt: 'เทรนเนอร์ดูแลลูกค้าระหว่างออกกำลังกาย' }],
    week: { title: 'ตารางทั้งสัปดาห์ ผู้เรียนเลือกเองได้', body: 'เปิดรอบตามเวลาที่ผู้สอน พื้นที่ และอุปกรณ์พร้อม รอบที่เต็มแล้วขึ้นว่าเต็ม', days: ['จ. 18', 'อ. 19', 'พ. 20', 'พฤ. 21', 'ศ. 22'], labels: ['คลาสกลุ่ม', 'มวยกลุ่มเล็ก', 'เทรนส่วนตัว', 'เต็ม'], pick: { title: 'คลาสกลุ่ม', time: 'พุธ 20 ม.ค. · 18:00', left: 'ว่าง 2 ที่', button: 'จองคลาสนี้' }, sr: 'ตัวอย่างตารางวันที่ 18 ถึง 22 มกราคม มีคลาสกลุ่ม มวยกลุ่มเล็ก และเทรนส่วนตัว ผู้เรียนเลือกคลาสกลุ่มวันพุธ 18:00 ที่ยังว่าง 2 ที่' },
    roster: { title: 'ก่อนเริ่มสอน รู้แล้วว่าใครมา', body: 'เปิดรายชื่อของแต่ละรอบ แล้วจัดพื้นที่และอุปกรณ์ตามจำนวนจริง', card: 'คลาสกลุ่ม · พ. 18:00', count: '8/10', people: [['จองผ่าน LINE', 'ยืนยันแล้ว'], ['ใช้แพ็กเกจ', 'ยืนยันแล้ว'], ['สมาชิกประจำ', 'ยืนยันแล้ว'], ['เรียนครั้งแรก', 'รอชำระเงิน']], more: 'อีก 4 คน', points: [['รับพอดีกับพื้นที่', 'กำหนดจำนวนแยกแต่ละคลาส ไม่รับเกินที่ดูแลไหว'], ['เห็นสถานะทุกคน', 'รู้ว่าใครยืนยันแล้ว ใครยังรอชำระเงิน'], ['เลื่อนรอบเองได้', 'ถ้าร้านเปิดไว้ ผู้เรียนย้ายไปรอบอื่นที่ยังว่างได้เอง']], sr: 'ตัวอย่างรายชื่อคลาสกลุ่มวันพุธ 18:00 จองแล้ว 8 จาก 10 คน' },
    cost: { title: 'จัดการรอบเองทุกเดือน ใช้เวลาเท่าไร', body: 'ลองนับเวลาตอบแชท และที่ว่างในคลาสหรือรอบฝึกที่ขายต่อไม่ได้', unit: 'ที่นั่งหรือเซสชัน' },
    faq: 'คำถามจากฟิตเนสและสตูดิโอ', closing: { title: 'ส่งตารางคลาส แล้วดูระบบจริง', body: 'บอกคลาส เวลา และจำนวนที่รับต่อรอบ ทีมงานช่วยดูรูปแบบการจองพร้อมคุยเรื่องราคา', alt: 'ห้องสตูดิโอที่มีเครื่องฝึกพิลาทิส' },
  },
  en: {
    title: 'Class booking system', accent: 'for fitness and sports',
    lead: 'Learners choose a class and time through LINE OA. Instructors see the list before every session, for groups and one-to-one training.',
    cta: 'Explore training bookings',
    classes: [{ name: 'Group class', time: '18:00 · 60 minutes', booked: '10 places', alt: 'Participants practising together in a group yoga class' }, { name: 'Small-group boxing', time: '09:00 · 60 minutes', booked: '6 places', alt: 'A boxing coach guiding a trainee at the gym' }, { name: 'Personal training', time: '14:00 · 60 minutes', booked: '1 place', alt: 'A trainer supporting a customer during a workout' }],
    week: { title: 'The whole week, open for learners to choose', body: 'Open sessions when instructors, space and equipment are ready. Full sessions show as full.', days: ['Mon 18', 'Tue 19', 'Wed 20', 'Thu 21', 'Fri 22'], labels: ['Group class', 'Boxing', 'Personal', 'Full'], pick: { title: 'Group class', time: 'Wed 20 Jan · 18:00', left: '2 places left', button: 'Book this class' }, sr: 'Sample timetable for 18 to 22 January with group classes, small-group boxing and personal training. A learner picks the Wednesday 18:00 group class with 2 places left.' },
    roster: { title: 'Know who is coming before you teach', body: 'Open the list for each session, then prepare space and equipment for the real number.', card: 'Group class · Wed 18:00', count: '8/10', people: [['Booked on LINE', 'Confirmed'], ['Class package', 'Confirmed'], ['Regular member', 'Confirmed'], ['First class', 'Awaiting payment']], more: '4 more', points: [['Places that match your space', 'Set a limit for each class so you never take more than you can teach.'], ['Status for everyone', 'See who is confirmed and who still needs to pay.'], ['Learners can move sessions', 'If you allow it, they switch to another open session themselves.']], sr: 'Sample list for the Wednesday 18:00 group class with 8 of 10 places booked.' },
    cost: { title: 'How long does managing sessions take each month?', body: 'Count the time spent on messages, and the places in classes or sessions left unfilled.', unit: 'place or session' },
    faq: 'Questions from gyms and studios', closing: { title: 'Send your timetable. See it working.', body: 'Share your classes, times and places per session. We’ll walk through the booking setup and pricing.', alt: 'A studio with Pilates equipment' },
  },
  zh: {
    title: '健身课程预约系统', accent: '运动训练同样适用',
    lead: '学员通过 LINE OA 选择课程和时间，教练在每节课前查看名单，团体课和一对一训练都适用。',
    cta: '了解课程预约方案',
    classes: [{ name: '团体课', time: '18:00 · 60 分钟', booked: '10 个名额', alt: '学员在工作室一起练习瑜伽' }, { name: '小班拳击', time: '09:00 · 60 分钟', booked: '6 个名额', alt: '拳击教练在健身房指导学员' }, { name: '私教训练', time: '14:00 · 60 分钟', booked: '1 个名额', alt: '教练指导学员锻炼' }],
    week: { title: '整周课表，由学员自行选择', body: '按教练、场地和器材的安排开放时段，名额用完即显示已满。', days: ['周一 18', '周二 19', '周三 20', '周四 21', '周五 22'], labels: ['团体课', '小班拳击', '私教', '已满'], pick: { title: '团体课', time: '1月20日 周三 · 18:00', left: '剩余 2 个名额', button: '预约此课程' }, sr: '1 月 18 日至 22 日示例课表，包括团体课、小班拳击和私教。学员选择周三 18:00 的团体课，剩余 2 个名额。' },
    roster: { title: '开课前就知道谁会来', body: '打开每节课的名单，按实际人数准备场地和器材。', card: '团体课 · 周三 18:00', count: '8/10', people: [['LINE 预约', '已确认'], ['使用套餐', '已确认'], ['老会员', '已确认'], ['首次上课', '待付款']], more: '另外 4 位', points: [['名额配合场地', '每门课单独设定人数，不超过可照顾的范围。'], ['状态一目了然', '清楚看到谁已确认，谁还未付款。'], ['学员可自行改期', '开启此功能后，学员可自行改到其他有空位的时段。']], sr: '周三 18:00 团体课示例名单，10 个名额已预约 8 位。' },
    cost: { title: '每月人工安排课程要花多少时间？', body: '算一算回复消息的时间，以及课程或训练中未能售出的名额。', unit: '个名额或课时' },
    faq: '健身房与工作室常见问题', closing: { title: '发来课表，查看实际系统', body: '告诉我们课程、时间和每节课名额，团队会介绍预约设置与价格。', alt: '配有普拉提器械的工作室' },
  },
};

export type ServiceCopy = {
  title: string; accent: string; lead: string; cta: string; heroAlt: string;
  menu: { shop: string; title: string; items: [string, string, string][]; button: string; sr: string };
  day: { title: string; body: string; room: [string, string]; service: string[]; prep: string; free: string; points: Pair[]; sr: string };
  kinds: { title: string; items: { name: string; body: string; example: string; alt: string }[] };
  history: { title: string; body: string; name: string; detail: string; next: [string, string, string]; label: string; past: Pair[]; done: string; sr: string };
  cost: { title: string; body: string; unit: string };
  faq: string; closing: { title: string; body: string; alt: string }; article: string;
};

export const serviceCopy: Record<CoreLocale, ServiceCopy> = {
  th: {
    title: 'ระบบนัดหมายลูกค้า', accent: 'เลือกบริการและเวลาในครั้งเดียว',
    lead: 'ลูกค้าจองผ่าน LINE OA ร้านเห็นว่าแต่ละนัดจองอะไรไว้ แล้วเตรียมห้องและอุปกรณ์ได้ก่อนลูกค้ามา',
    cta: 'ขอดูระบบสำหรับบริการคุณ', heroAlt: 'ผู้ให้บริการกำลังนวดผ่อนคลายให้ลูกค้า',
    menu: { shop: 'Sabai House', title: 'เลือกบริการ', items: [['นวดอโรมา', '60 นาที', '฿900'], ['นวดไทย', '90 นาที', '฿1,100'], ['ทรีตเมนต์ผิวหน้า', '45 นาที', '฿1,200']], button: 'เลือกวันและเวลา', sr: 'ตัวอย่างหน้าเลือกบริการ มีนวดอโรมา 60 นาที นวดไทย 90 นาที และทรีตเมนต์ผิวหน้า 45 นาที ลูกค้าเลือกนวดอโรมา' },
    day: { title: 'เผื่อเวลาเตรียมห้อง ก่อนนัดถัดไป', body: 'แต่ละบริการใช้เวลาไม่เท่ากัน วางรอบให้รวมเวลาเปลี่ยนผ้าและจัดอุปกรณ์ไว้แล้ว ลูกค้าเห็นเฉพาะเวลาที่ร้านพร้อม', room: ['ห้อง 1', 'ห้อง 2'], service: ['นวดอโรมา', 'นวดไทย', 'นวดอโรมา', 'ทรีตเมนต์ผิวหน้า', 'นวดไทย'], prep: 'เตรียมห้อง', free: 'ว่าง', points: [['ตามเวลาที่ใช้จริง', 'นวด 60 นาที เตรียมห้องอีก 15 นาที'], ['ไม่นัดชนกัน', 'รอบที่ครบจำนวนแล้วปิดรับจองอัตโนมัติ'], ['วันหยุดของร้าน', 'ปิดรับเฉพาะวันหรือเฉพาะช่วงได้']], sr: 'ตัวอย่างตารางสองห้องตั้งแต่ 10:00 ถึง 15:00 แต่ละนัดมีช่วงเตรียมห้อง 15 นาทีก่อนนัดถัดไป' },
    kinds: { title: 'ใช้ได้กับงานที่รับเป็นนัด', items: [{ name: 'ร้านดูแลผิว', body: 'แยกทรีตเมนต์ตามระยะเวลา ทีมรู้ว่าต้องเตรียมอุปกรณ์อะไรก่อนลูกค้ามาถึง', example: 'ทรีตเมนต์ 45 นาที เปิดรอบตามห้องที่พร้อม', alt: 'ผู้ให้บริการกำลังทำทรีตเมนต์ดูแลผิวหน้า' }, { name: 'งานปรึกษา', body: 'เปิดนัดเฉพาะช่วงที่สะดวก เหลือเวลาเตรียมข้อมูลระหว่างนัด', example: 'นัด 13:00 และ 15:00 ครั้งละ 1 คน', alt: 'ผู้หญิงสองคนพูดคุยและดูเอกสารระหว่างการนัดปรึกษา' }] },
    history: { title: 'ลูกค้าเก่ากลับมา ดูประวัติได้ก่อนเริ่มงาน', body: 'เปิดรายการจองแล้วเห็นว่าเคยมาเมื่อไร ใช้บริการอะไร ไม่ต้องย้อนหาในแชท', name: 'ลูกค้าประจำ', detail: 'มาแล้ว 3 ครั้ง', next: ['นัดครั้งนี้', 'นวดอโรมา 60 นาที', 'ศ. 22 ม.ค. · 10:00'], label: 'ครั้งก่อน', past: [['นวดไทย 90 นาที', '11 ธ.ค.'], ['นวดอโรมา 60 นาที', '13 พ.ย.'], ['นวดอโรมา 60 นาที', '9 ต.ค.']], done: 'เสร็จสิ้น', sr: 'ตัวอย่างประวัติลูกค้าประจำ นัดนวดอโรมาวันศุกร์ที่ 22 มกราคม 10:00 และเคยใช้บริการแล้ว 3 ครั้ง' },
    cost: { title: 'นัดหมายเองทุกเดือน ใช้เวลาเท่าไร', body: 'ลองนับเวลาจัดการนัด และช่วงบริการที่ว่างโดยไม่มีลูกค้าทดแทน', unit: 'นัดหมาย' },
    faq: 'คำถามจากธุรกิจบริการ', closing: { title: 'เริ่มจากบริการที่ลูกค้าจองบ่อย', body: 'บอกระยะเวลาและจำนวนที่รับต่อวัน ทีมงานช่วยวางตารางนัดพร้อมคุยเรื่องราคา', alt: 'ห้องนวดพร้อมเตียงและผ้าขนหนูที่จัดเตรียมไว้' }, article: 'แนวทางจัดการการจองสำหรับสปาและนวด',
  },
  en: {
    title: 'Appointment booking system', accent: 'Service and time in one step',
    lead: 'Customers book through LINE OA. You see what each appointment needs and prepare the room and equipment before they arrive.',
    cta: 'Request an appointment demo', heroAlt: 'A therapist giving a client a relaxing massage',
    menu: { shop: 'Sabai House', title: 'Choose a service', items: [['Aroma massage', '60 minutes', '฿900'], ['Thai massage', '90 minutes', '฿1,100'], ['Facial treatment', '45 minutes', '฿1,200']], button: 'Choose date and time', sr: 'Sample service page with a 60-minute aroma massage, a 90-minute Thai massage and a 45-minute facial. The customer selects the aroma massage.' },
    day: { title: 'Time to prepare before the next client', body: 'Services take different lengths of time. Plan slots that already include changing towels and setting up, so customers only see times you can serve.', room: ['Room 1', 'Room 2'], service: ['Aroma massage', 'Thai massage', 'Aroma massage', 'Facial treatment', 'Thai massage'], prep: 'Room prep', free: 'Free', points: [['Based on real working time', 'A 60-minute massage plus 15 minutes to prepare the room.'], ['No double booking', 'A slot that reaches its limit closes automatically.'], ['Your days off', 'Close a full day or only part of it.']], sr: 'Sample schedule for two rooms from 10:00 to 15:00, with 15 minutes of room preparation before each next appointment.' },
    kinds: { title: 'For work that runs on appointments', items: [{ name: 'Skincare', body: 'List treatments by duration so the team knows which equipment to prepare before the customer arrives.', example: '45-minute treatments, opened around available rooms', alt: 'An aesthetician providing a facial treatment' }, { name: 'Consultations', body: 'Open appointments only at the hours that suit you, with time to prepare between them.', example: '13:00 and 15:00, one person each', alt: 'Two women discussing documents during a consultation' }] },
    history: { title: 'Returning clients, with their history at hand', body: 'Open the booking to see when they last came and which service they had, without searching old chats.', name: 'Returning client', detail: '3 visits', next: ['This visit', 'Aroma massage, 60 minutes', 'Fri 22 Jan · 10:00'], label: 'Previous visits', past: [['Thai massage, 90 minutes', '11 Dec'], ['Aroma massage, 60 minutes', '13 Nov'], ['Aroma massage, 60 minutes', '9 Oct']], done: 'Completed', sr: 'Sample history of a returning client: an aroma massage on Friday 22 January at 10:00 and three previous visits.' },
    cost: { title: 'How long do manual appointments take each month?', body: 'Count the time spent arranging appointments, and slots left empty with no replacement.', unit: 'appointment' },
    faq: 'Questions from service businesses', closing: { title: 'Start with the service people book most', body: 'Share its duration and how many you take a day. We’ll help plan the schedule and talk through pricing.', alt: 'A massage room with a prepared treatment bed and towels' }, article: 'Spa and massage booking guide (Thai)',
  },
  zh: {
    title: '客户预约系统', accent: '一次选好服务与时间',
    lead: '客户通过 LINE OA 预约，商家清楚每个预约的内容，在客户到来前准备好房间和用品。',
    cta: '预约服务方案演示', heroAlt: '治疗师为顾客提供放松按摩',
    menu: { shop: 'Sabai House', title: '选择服务', items: [['芳香按摩', '60 分钟', '฿900'], ['泰式按摩', '90 分钟', '฿1,100'], ['面部护理', '45 分钟', '฿1,200']], button: '选择日期和时间', sr: '示例服务页面：60 分钟芳香按摩、90 分钟泰式按摩和 45 分钟面部护理，客户选择芳香按摩。' },
    day: { title: '下一位客户到来前，留出准备时间', body: '每项服务时长不同。安排时段时预先计入更换毛巾和整理用品的时间，客户只会看到可预约的时间。', room: ['房间 1', '房间 2'], service: ['芳香按摩', '泰式按摩', '芳香按摩', '面部护理', '泰式按摩'], prep: '整理房间', free: '空闲', points: [['按实际用时安排', '60 分钟按摩，加 15 分钟整理房间。'], ['避免重复预约', '名额已满的时段会自动关闭。'], ['休息日设置', '可关闭整天或部分时段。']], sr: '两个房间 10:00 至 15:00 的示例日程，每个预约之间留有 15 分钟整理房间。' },
    kinds: { title: '适合以预约方式接待的服务', items: [{ name: '皮肤护理', body: '按时长区分护理项目，团队在客户到店前就知道要准备哪些设备。', example: '45 分钟护理，按可用房间开放时段', alt: '美容师正在进行面部护理' }, { name: '咨询服务', body: '只在方便的时段开放预约，两次咨询之间留有准备时间。', example: '13:00 与 15:00，每次 1 位', alt: '两位女士在咨询时查看文件' }] },
    history: { title: '老客户再次光临，提前查看记录', body: '打开预约即可看到上次到店时间和服务内容，无需翻找聊天记录。', name: '老客户', detail: '已到店 3 次', next: ['本次预约', '芳香按摩 60 分钟', '1月22日 周五 · 10:00'], label: '以往记录', past: [['泰式按摩 90 分钟', '12月11日'], ['芳香按摩 60 分钟', '11月13日'], ['芳香按摩 60 分钟', '10月9日']], done: '已完成', sr: '示例客户记录：老客户预约 1 月 22 日周五 10:00 芳香按摩，此前已到店 3 次。' },
    cost: { title: '每月人工安排预约要花多少时间？', body: '算一算处理预约的时间，以及无人补上的空闲时段。', unit: '个预约' },
    faq: '服务行业常见问题', closing: { title: '从客户最常预约的服务开始', body: '告诉我们服务时长和每日接待量，团队会协助规划日程并介绍价格。', alt: '备好按摩床和毛巾的按摩室' }, article: '水疗与按摩预约管理指南（泰语）',
  },
};

export const phrases = (value: string, locale: CoreLocale) => locale === 'th' ? value.split(' ').flatMap((part, index) => index ? [' ', { nowrap: part }] : [{ nowrap: part }]) : value;
export const spotsLeft: Record<CoreLocale, (count: number) => string> = { th: count => `ว่าง ${count} ที่`, en: count => `${count} left`, zh: count => `余 ${count} 位` };
