export const reading = {
  'line-oa-booking-guide': { topic: 'เริ่มต้น', title: 'เริ่มรับจองผ่าน LINE OA' },
  'convert-walk-in-to-recurring-bookings': { topic: 'ลูกค้าประจำ', title: 'เปลี่ยนลูกค้าหน้าร้านเป็นลูกค้าจองประจำ' },
  'board-game-cafe-booking-system': { topic: 'คาเฟ่', title: 'ระบบจองโต๊ะบอร์ดเกมคาเฟ่' },
  'yoga-studio-booking-system': { topic: 'คลาส', title: 'ระบบจองคลาสโยคะ' },
  'pottery-art-workshop-booking-system': { topic: 'เวิร์กชอป', title: 'ระบบจองเวิร์กชอปเซรามิก' },
  'nail-salon-booking-system': { topic: 'ความงาม', title: 'ระบบจองคิวร้านทำเล็บ' },
  'band-rehearsal-room-booking-system': { topic: 'ห้องและสตูดิโอ', title: 'ระบบจองห้องซ้อมดนตรี' },
} as const;

export type ReadingSlug = keyof typeof reading;

export const homeReading: ReadingSlug[] = [
  'convert-walk-in-to-recurring-bookings',
  'line-oa-booking-guide',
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
