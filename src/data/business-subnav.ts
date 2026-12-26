type SubLink = { label: string; article: string };

export const businessSubnav: Record<string, SubLink[]> = {
  'food-beverage': [
    { label: 'จัดคิวร้านอาหาร', article: 'restaurant-queue-management' },
    { label: 'โอมากาเสะ', article: 'omakase-restaurant-booking-system' },
    { label: 'บอร์ดเกมคาเฟ่', article: 'board-game-cafe-booking-system' },
    { label: 'ห้องคาราโอเกะ', article: 'karaoke-booth-booking-system' },
  ],
  'fitness-sports': [
    { label: 'สนามแบดและสนามฟุตบอล', article: 'sports-field-court-booking-system' },
    { label: 'สตูดิโอโยคะ', article: 'yoga-studio-booking-system' },
    { label: 'สตูดิโอพิลาทิส', article: 'pilates-studio-booking-system' },
    { label: 'ค่ายมวยไทย', article: 'muay-thai-gym-booking-system' },
  ],
  services: [
    { label: 'ร้านตัดผม', article: 'barber-shop-booking-system' },
    { label: 'ร้านเสริมสวย', article: 'beauty-salon-queue-management' },
    { label: 'ร้านนวดและสปา', article: 'spa-thai-massage-booking-system' },
    { label: 'ร้านทำเล็บ', article: 'nail-salon-booking-system' },
  ],
};
