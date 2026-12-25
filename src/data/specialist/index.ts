import type { BusinessSlug } from '../business-pages';
import { omakase } from './omakase.ts';
import { chefsTable } from './chefs-table.ts';
import { fineDining } from './fine-dining.ts';
import { hotelRestaurant } from './hotel-restaurant.ts';
import { nightclubPub } from './nightclub-pub.ts';
import type { SpecialistPageData } from './types';

export const specialistPages: Partial<Record<BusinessSlug, SpecialistPageData>> = { omakase, 'chefs-table': chefsTable, 'fine-dining': fineDining, 'hotel-restaurant': hotelRestaurant, 'nightclub-pub': nightclubPub };

export const specialistUi: Record<'th' | 'en' | 'zh', { pause: string; resume: string; replay: string; photoLabel: string; sampleLabel: string; readMore: string; seeSetup: string; otherBusinesses: string; furtherReading: string }> = {
  th: {
    pause: 'หยุดชั่วคราว',
    resume: 'เล่นต่อ',
    replay: 'เล่นอีกครั้ง',
    photoLabel: 'ภาพประกอบ',
    sampleLabel: 'ตัวอย่าง ข้อมูลสมมติ',
    readMore: 'อ่านรายละเอียด',
    seeSetup: 'ดูการตั้งค่าแบบนี้',
    otherBusinesses: 'ดูรูปแบบสำหรับธุรกิจอื่น',
    furtherReading: 'อ่านเพิ่มเติม',
  },
  en: {
    pause: 'Pause',
    resume: 'Resume',
    replay: 'Play again',
    photoLabel: 'Illustrative photo',
    sampleLabel: 'Sample data',
    readMore: 'Read more',
    seeSetup: 'See this setup',
    otherBusinesses: 'Explore other business types',
    furtherReading: 'Further reading',
  },
  zh: {
    pause: '暂停',
    resume: '继续播放',
    replay: '重新播放',
    photoLabel: '示意图片',
    sampleLabel: '示例数据',
    readMore: '查看详情',
    seeSetup: '查看此设置',
    otherBusinesses: '查看其他行业',
    furtherReading: '延伸阅读',
  },
};
