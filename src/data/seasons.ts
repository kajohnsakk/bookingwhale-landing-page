import type icons from '../components/icons.json';

type Locale = 'th' | 'en' | 'zh';

export interface SeasonCountdown {
  to?: string;
  at?: string;
  title: Record<Locale, string>;
  units: Record<Locale, [string, string, string, string]>;
}

export interface Season {
  id: string;
  start?: string;
  end?: string;
  from?: string;
  until?: string;
  greeting: string | Record<Locale, string>;
  year?: string;
  icon: keyof typeof icons;
  countdown?: SeasonCountdown;
}

export const seasons: Season[] = [
  {
    id: 'new-year',
    from: '2026-12-26T00:00:00+07:00',
    until: '2027-01-07T00:00:00+07:00',
    greeting: { th: 'สวัสดีปีใหม่', en: 'Happy New Year', zh: '新年快乐' },
    year: '2027',
    icon: 'sparkles',
    countdown: {
      at: '2027-01-01T00:00:00+07:00',
      title: { th: 'นับถอยหลังสู่ปีใหม่ 2027', en: 'Countdown to 2027', zh: '2027 新年倒计时' },
      units: { th: ['วัน', 'ชั่วโมง', 'นาที', 'วินาที'], en: ['days', 'hours', 'minutes', 'seconds'], zh: ['天', '小时', '分钟', '秒'] },
    },
  },
  {
    id: 'christmas',
    start: '11-19',
    end: '12-31',
    greeting: 'สุขสันต์วันคริสต์มาส',
    icon: 'snowflake',
    countdown: {
      to: '12-25',
      title: { th: 'นับถอยหลังสู่คริสต์มาส', en: 'Countdown to Christmas', zh: '圣诞节倒计时' },
      units: { th: ['วัน', 'ชั่วโมง', 'นาที', 'วินาที'], en: ['days', 'hours', 'minutes', 'seconds'], zh: ['天', '小时', '分钟', '秒'] },
    },
  },
];
