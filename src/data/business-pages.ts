import type icons from '../components/icons.json';
import { businessSlugs } from './business-slugs.mjs';

export type BusinessSlug = (typeof businessSlugs)[number]['slug'];
export type BusinessLayout = 'restaurant' | 'studio' | 'appointment' | 'specialist' | 'evening' | 'table' | 'meals';
export type SpecialistSlug = Extract<(typeof businessSlugs)[number], { tier: 'specialist' }>['slug'];
export type CoreSlug = Exclude<BusinessSlug, SpecialistSlug>;
export type BusinessCategory = 'dining' | 'nightlife' | 'cafe';
export type BusinessPageCopy = { name: string; title: string; description: string; related: string };
export type BusinessCardCopy = { title: string; unit: string; body: string; examples: string; alt: string };
export type BusinessCard = { photo: string; width: number; height: number; responsive: boolean; th: BusinessCardCopy; en: BusinessCardCopy };
export type BusinessReadingLink = { slug: BusinessSlug; th: string; en: string };
export type BusinessPageData = {
  slug: BusinessSlug;
  layout: BusinessLayout;
  tier: 'main' | 'specialist';
  listed: boolean;
  category?: BusinessCategory;
  article: string;
  nav: { icon: keyof typeof icons; label: string };
  card?: BusinessCard;
  nearby?: BusinessSlug[];
  readingLinks?: BusinessReadingLink[];
  th: BusinessPageCopy;
  en: BusinessPageCopy;
};

const pageContent: Record<BusinessSlug, Omit<BusinessPageData, 'slug' | 'layout' | 'tier' | 'listed'>> = {
  'food-beverage': {
    article: 'restaurant-queue-management',
    nav: { icon: 'utensils', label: 'ร้านอาหารและเครื่องดื่ม' },
    card: {
      photo: '/assets/business/food-beverage/cafe',
      width: 1200,
      height: 1603,
      responsive: true,
      th: {
        title: 'ร้านอาหารและคาเฟ่',
        unit: 'จองโต๊ะ',
        body: 'รู้จำนวนคนก่อนเปิดมื้อ วางรอบจองพร้อมเผื่อที่สำหรับ walk-in',
        examples: 'มื้อเย็น · คาเฟ่ · โต๊ะกลุ่ม',
        alt: 'พื้นที่นั่งภายในร้านอาหาร',
      },
      en: {
        title: 'Restaurants & cafés',
        unit: 'Table reservations',
        body: 'Know your guest count before service. Plan reservation slots with room for walk-ins.',
        examples: 'Dinner service · Cafés · Groups',
        alt: 'Restaurant dining area',
      },
    },
    readingLinks: [{ slug: 'omakase', th: 'ระบบจองสำหรับร้านโอมากาเสะ', en: 'Omakase reservations' }],
    th: {
      name: 'ระบบจองโต๊ะร้านอาหารผ่าน LINE OA',
      title: 'ระบบจองร้านอาหารและจองโต๊ะผ่าน LINE OA',
      description: 'ระบบจองร้านอาหารออนไลน์ ให้ลูกค้าเลือกวัน เวลา และจำนวนคนจาก LINE OA ร้านกำหนดจำนวนที่รับและเตรียมบริการด้วย Booking Whale',
      related: 'อ่านแนวทางจัดการการจองสำหรับร้านอาหาร',
    },
    en: {
      name: 'Restaurant table bookings through LINE OA',
      title: 'Restaurant booking system with LINE OA',
      description: 'Know the guest count before service. Let guests book from LINE OA, set capacity and prepare from your reservation list with Booking Whale.',
      related: 'Read our restaurant booking guide (Thai)',
    },
  },
  'fitness-sports': {
    article: 'line-oa-booking-guide',
    nav: { icon: 'dumbbell', label: 'ฟิตเนส & กีฬา' },
    card: {
      photo: '/assets/business/fitness',
      width: 960,
      height: 640,
      responsive: false,
      th: {
        title: 'ฟิตเนส & กีฬา',
        unit: 'จองคลาส',
        body: 'กำหนดจำนวนที่รับตามพื้นที่และอุปกรณ์ ดูรายชื่อก่อนเริ่มสอน',
        examples: 'คลาสกลุ่ม · ฝึกกีฬา · เทรนส่วนตัว',
        alt: 'ผู้เข้าร่วมคลาสโยคะกำลังฝึกด้วยกันในสตูดิโอ',
      },
      en: {
        title: 'Fitness & sports',
        unit: 'Class bookings',
        body: 'Set capacity around your space and equipment. See who is booked before class.',
        examples: 'Group classes · Sports coaching · Personal training',
        alt: 'Participants practising together in a group yoga class',
      },
    },
    th: {
      name: 'ระบบจองคลาสฟิตเนสและกีฬาผ่าน LINE OA',
      title: 'ระบบจองคลาสฟิตเนสและกีฬาผ่าน LINE OA',
      description: 'รู้จำนวนก่อนเริ่มคลาสฟิตเนส การฝึกกีฬา และเทรนส่วนตัว ให้ลูกค้าเลือกรอบจาก LINE OA พร้อมดูรายชื่อและสถานะด้วย Booking Whale',
      related: 'อ่านคู่มือเริ่มรับจองผ่าน LINE OA',
    },
    en: {
      name: 'Fitness & sports bookings through LINE OA',
      title: 'Class booking system for gyms & sports with LINE OA',
      description: 'Know who is coming before class. Take group fitness, sports coaching and personal training bookings from LINE OA and prepare from your booking list with Booking Whale.',
      related: 'Read our LINE OA booking guide (Thai)',
    },
  },
  services: {
    article: 'spa-thai-massage-booking-system',
    nav: { icon: 'calendar-check', label: 'บริการและนัดหมาย' },
    card: {
      photo: '/assets/business/wellness',
      width: 960,
      height: 640,
      responsive: false,
      th: {
        title: 'บริการและนัดหมาย',
        unit: 'นัดหมายบริการ',
        body: 'ให้ลูกค้าเลือกบริการและเวลานัด วางรอบให้มีเวลาเตรียมพร้อมก่อนรับคนถัดไป',
        examples: 'นวดและสปา · ดูแลผิว · นัดปรึกษา',
        alt: 'ผู้ให้บริการกำลังนวดเพื่อผ่อนคลายให้ลูกค้า',
      },
      en: {
        title: 'Services & appointments',
        unit: 'Service appointments',
        body: 'Let customers choose a service and time. Plan slots with time to prepare for the next client.',
        examples: 'Massage & spa · Skincare · Consultations',
        alt: 'A therapist giving a relaxing massage',
      },
    },
    th: {
      name: 'ระบบจองบริการและนัดหมายผ่าน LINE OA',
      title: 'ระบบนัดหมายลูกค้าออนไลน์ผ่าน LINE OA',
      description: 'ระบบนัดหมายออนไลน์สำหรับงานบริการ ให้ลูกค้าจองนวด ดูแลผิว หรือนัดปรึกษาจาก LINE OA พร้อมตรวจบริการ เวลา และประวัติการจองด้วย Booking Whale',
      related: 'อ่านแนวทางจัดการการจองสำหรับสปาและนวด',
    },
    en: {
      name: 'Service appointments through LINE OA',
      title: 'Appointment booking system with LINE OA',
      description: 'See the day ahead. Let customers choose a service and time from LINE OA, then prepare from your appointments and booking history with Booking Whale.',
      related: 'Read our spa and massage booking guide (Thai)',
    },
  },
  omakase: {
    category: 'dining',
    article: 'deposit-policy-booking-business',
    nav: { icon: 'utensils', label: 'โอมากาเสะ' },
    nearby: ['chefs-table', 'fine-dining', 'food-beverage'],
    th: {
      name: 'โอมากาเสะ',
      title: 'ระบบจองร้านโอมากาเสะผ่าน LINE OA พร้อมรับมัดจำ',
      description: 'ระบบจองร้านโอมากาเสะผ่าน LINE OA เปิดรอบกลางวันและเย็น จำกัดที่นั่งต่อรอบ รับมัดจำตอนจอง และเก็บข้อมูลแพ้อาหารในหน้าจองเดียว',
      related: 'แนวทางตั้งกติกามัดจำสำหรับธุรกิจรับจอง',
    },
    en: {
      name: 'Omakase',
      title: 'Omakase Reservation System with Deposits',
      description: 'An omakase reservation system on your LINE OA. Open lunch and dinner seatings, cap seats per round, take deposits at booking and collect allergy details.',
      related: 'Deposit policy guide (Thai)',
    },
  },
  'chefs-table': {
    category: 'dining',
    article: 'deposit-policy-booking-business',
    nav: { icon: 'utensils', label: 'เชฟเทเบิล' },
    nearby: ['omakase', 'fine-dining'],
    th: {
      name: 'เชฟเทเบิล',
      title: "ระบบจอง Chef's Table ผ่าน LINE OA รับชำระตอนจอง",
      description: "ระบบจอง Chef's Table ผ่าน LINE OA ของร้าน เปิดรับหนึ่งกลุ่มต่อรอบ ชำระเต็มจำนวนหรือมัดจำตอนจอง และเก็บข้อจำกัดอาหารของทั้งกลุ่มไว้ในรายละเอียดการจอง",
      related: 'แนวทางตั้งกติกามัดจำสำหรับธุรกิจรับจอง',
    },
    en: {
      name: "Chef's Table",
      title: "Chef's Table Booking System with Prepayment",
      description: "A chef's table booking system on your LINE OA. Take one party per seating, collect payment or a deposit at booking, and note the group's dietary needs.",
      related: 'Deposit policy guide (Thai)',
    },
  },
  'fine-dining': {
    category: 'dining',
    article: 'deposit-policy-booking-business',
    nav: { icon: 'utensils', label: 'ไฟน์ไดนิ่ง' },
    nearby: ['omakase', 'chefs-table', 'hotel-restaurant'],
    th: {
      name: 'ไฟน์ไดนิ่ง',
      title: 'ระบบจองร้าน Fine Dining แบ่งรอบ พร้อมรับมัดจำ',
      description: 'ระบบจองร้าน Fine Dining ผ่าน LINE OA กำหนดจำนวนแขกต่อรอบ รับมัดจำต่อคนตอนจอง และเก็บข้อมูลโอกาสพิเศษกับอาหารที่แพ้ไว้ในรายละเอียดการจอง',
      related: 'แนวทางตั้งกติกามัดจำสำหรับธุรกิจรับจอง',
    },
    en: {
      name: 'Fine Dining',
      title: 'Fine Dining Reservation System on LINE OA',
      description: 'A fine dining reservation system on your LINE OA. Stagger arrivals, cap guests per slot, take a deposit per guest and note occasions and allergies.',
      related: 'Deposit policy guide (Thai)',
    },
  },
  'hotel-restaurant': {
    category: 'dining',
    article: 'deposit-policy-booking-business',
    nav: { icon: 'utensils', label: 'ห้องอาหารโรงแรม' },
    nearby: ['fine-dining', 'chefs-table', 'omakase'],
    th: {
      name: 'ห้องอาหารโรงแรม',
      title: 'ระบบจองห้องอาหารโรงแรมผ่าน LINE OA ครบทุกมื้อ',
      description: 'ระบบจองห้องอาหารโรงแรมผ่าน LINE OA แยกรอบมื้อเช้า กลางวัน และเย็น กำหนดจำนวนที่รับต่อรอบ และถามเลขห้องแขกที่พักตอนจอง',
      related: 'แนวทางตั้งกติกามัดจำสำหรับธุรกิจรับจอง',
    },
    en: {
      name: 'Hotel Restaurants',
      title: 'Hotel Restaurant Reservation System for LINE',
      description: 'A hotel restaurant reservation system on your LINE OA. Set breakfast, lunch and dinner rounds, cap guests per round and ask hotel guests for their room.',
      related: 'Deposit policy guide (Thai)',
    },
  },
  'nightclub-pub': {
    category: 'nightlife',
    article: 'deposit-policy-booking-business',
    nav: { icon: 'utensils', label: 'ผับและร้านเหล้า' },
    nearby: ['fine-dining', 'hotel-restaurant'],
    th: {
      name: 'ผับและร้านเหล้า',
      title: 'ระบบจองโต๊ะร้านเหล้าและผับผ่าน LINE OA รับมัดจำ',
      description: 'ระบบจองโต๊ะร้านเหล้าและผับผ่าน LINE OA ให้ลูกค้าเลือกคืนและแบบโต๊ะเอง รับมัดจำตอนจอง และดูรายชื่อทุกโต๊ะก่อนเปิดร้าน',
      related: 'แนวทางตั้งกติกามัดจำสำหรับธุรกิจรับจอง',
    },
    en: {
      name: 'Nightclubs & Pubs',
      title: 'Nightclub Reservation System with Deposits',
      description: 'A nightclub reservation system on your LINE OA. Guests choose a night and table type, pay a deposit at booking, and you see every table before opening.',
      related: 'Deposit policy guide (Thai)',
    },
  },
};

export const businessPageList: BusinessPageData[] = businessSlugs.map(item => ({ ...item, ...pageContent[item.slug] }));
export const businessPages = Object.fromEntries(businessPageList.map(page => [page.slug, page])) as Record<BusinessSlug, BusinessPageData>;
export const otherBusinessPages = (slug: BusinessSlug): BusinessPageData[] => {
  const nearby = businessPages[slug].nearby ?? [];
  const others = businessPageList.filter(page => page.slug !== slug);
  return [
    ...nearby.flatMap(near => others.filter(page => page.slug === near)),
    ...others.filter(page => !nearby.includes(page.slug)),
  ];
};
