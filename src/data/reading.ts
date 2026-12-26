export const reading = {
  'line-oa-booking-guide': { topic: 'เริ่มต้น', title: 'เริ่มรับจองผ่าน LINE OA', summary: 'เตรียมบริการ เวลา และหน้าจองให้พร้อม', icon: 'calendar-check', label: 'เสาร์ 19:00', note: 'จองโต๊ะ · 2 คน', badge: 'จองแล้ว' },
  'convert-walk-in-to-recurring-bookings': { topic: 'ลูกค้าประจำ', title: 'เปลี่ยนลูกค้าหน้าร้านเป็นลูกค้าจองประจำ', summary: 'ชวนลูกค้าจองครั้งถัดไปก่อนออกจากร้าน', icon: 'calendar-clock', label: 'นัดครั้งถัดไป', note: 'เสาร์ 14:00', badge: 'จองแล้ว' },
  'board-game-cafe-booking-system': { topic: 'คาเฟ่', title: 'ระบบจองโต๊ะบอร์ดเกมคาเฟ่', summary: 'จัดโต๊ะตามจำนวนผู้เล่นและรอบเล่น', icon: 'users', label: 'โต๊ะ 4 คน', note: '14:00–17:00', badge: '3 ชั่วโมง' },
  'yoga-studio-booking-system': { topic: 'คลาส', title: 'ระบบจองคลาสโยคะ', summary: 'เปิดตารางคลาสและกำหนดจำนวนที่รับ', icon: 'clock', label: 'คลาส 18:00', note: 'รับได้ 12 คน', badge: 'ว่าง 3 ที่' },
  'pottery-art-workshop-booking-system': { topic: 'เวิร์กชอป', title: 'ระบบจองเวิร์กชอปเซรามิก', summary: 'จัดรอบให้ตรงกับแป้นหมุนและที่นั่ง', icon: 'clock', label: 'รอบ 13:00', note: 'รับได้ 8 คน', badge: 'ว่าง 4 ที่' },
  'nail-salon-booking-system': { topic: 'ความงาม', title: 'ระบบจองคิวร้านทำเล็บ', summary: 'ให้ลูกค้าเลือกบริการและเวลาที่สะดวก', icon: 'palette', label: 'ทาสีเจล', note: 'พฤหัส 11:00', badge: '60 นาที' },
  'band-rehearsal-room-booking-system': { topic: 'ห้องและสตูดิโอ', title: 'ระบบจองห้องซ้อมดนตรี', summary: 'วางตารางห้องเป็นรายชั่วโมง', icon: 'clock', label: 'ห้องซ้อม A', note: '19:00–21:00', badge: '2 ชั่วโมง' },
} as const;

export type ReadingSlug = keyof typeof reading;

export const homeReading: ReadingSlug[] = [
  'line-oa-booking-guide',
  'convert-walk-in-to-recurring-bookings',
  'board-game-cafe-booking-system',
  'yoga-studio-booking-system',
  'nail-salon-booking-system',
  'band-rehearsal-room-booking-system',
];

export const businessReading: Record<'food-beverage' | 'fitness-sports' | 'services', ReadingSlug[]> = {
  'food-beverage': ['board-game-cafe-booking-system', 'convert-walk-in-to-recurring-bookings'],
  'fitness-sports': ['yoga-studio-booking-system', 'pottery-art-workshop-booking-system'],
  services: ['nail-salon-booking-system', 'band-rehearsal-room-booking-system'],
};
