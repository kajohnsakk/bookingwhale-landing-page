import { localePath, locales, type Locale } from '../i18n';

export const seoCopy = {
  en: {
    title: 'Online Booking System in Thailand with LINE OA | Booking Whale',
    description: 'Let customers book tables, classes and services through LINE OA. Manage availability, bookings and customer history in one place. Get started with Booking Whale.',
    about: 'Booking Whale is an online booking system for businesses in Thailand. Customers pick a date and time and book through your LINE OA. You see bookings, customer details and payments in one place.',
    imageAlt: 'Booking Whale: online booking through LINE OA and a dashboard for your business',
    language: 'en',
    ogLocale: 'en_US',
  },
  th: {
    title: 'ระบบจองคิวออนไลน์ผ่าน LINE OA สำหรับธุรกิจ | Booking Whale',
    description: 'ระบบจองคิวออนไลน์สำหรับร้านอาหาร ร้านตัดผม ร้านเสริมสวย ร้านนวด และคลาส ลูกค้าจองเองผ่าน LINE OA ร้านดูรอบว่าง การจอง และประวัติลูกค้าในที่เดียว',
    about: 'Booking Whale คือระบบจองคิวออนไลน์สำหรับธุรกิจในไทย ลูกค้าเลือกวันเวลาและจองเองผ่าน LINE OA ของร้าน ร้านดูการจอง ข้อมูลลูกค้า และการชำระเงินได้ในที่เดียว',
    imageAlt: 'Booking Whale ระบบจองผ่าน LINE OA และหน้าจัดการการจองสำหรับธุรกิจ',
    language: 'th',
    ogLocale: 'th_TH',
  },
  zh: {
    title: 'LINE OA 预约系统，在线接受预订 | Booking Whale',
    description: '通过 LINE OA 接受餐桌、课程及服务预订，让客户自主选择日期和时间。在同一平台管理可预约时段、预订记录及客户历史。开始使用 Booking Whale。',
    about: 'Booking Whale 是面向泰国商家的在线预订系统。客户通过商家的 LINE OA 自行选择日期和时间并完成预订，商家可在同一平台查看预订、客户资料和付款情况。',
    imageAlt: 'Booking Whale：通过 LINE OA 在线预订，在商家后台集中管理预订',
    language: 'zh-Hans',
    ogLocale: 'zh_CN',
  },
} satisfies Record<Locale, { title: string; description: string; about: string; imageAlt: string; language: string; ogLocale: string }>;

export function buildSeo(site: URL, locale: Locale, overrides: { title?: string; description?: string } = {}) {
  const copy = { ...seoCopy[locale], title: overrides.title ?? seoCopy[locale].title, description: overrides.description ?? seoCopy[locale].description };
  const home = new URL('/', site).href;
  const canonical = new URL(localePath(locale), site).href;
  const image = new URL(`/assets/social/bookingwhale-${locale}.png`, site).href;
  const organizationId = `${home}#organization`;
  const websiteId = `${home}#website`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Booking Whale',
        alternateName: 'BookingWhale',
        url: home,
        description: copy.about,
        logo: new URL('/assets/bookingwhale-logo.png', site).href,
        email: 'info@bookingwhale.co',
        telephone: '+66-97-016-6045',
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'Booking Whale',
        alternateName: 'BookingWhale',
        url: home,
        publisher: { '@id': organizationId },
        inLanguage: locales.map(item => seoCopy[item].language),
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: copy.title,
        description: copy.description,
        inLanguage: copy.language,
        isPartOf: { '@id': websiteId },
        about: { '@id': organizationId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: image,
          width: 1200,
          height: 630,
          caption: copy.imageAlt,
        },
      },
    ],
  };
  return {
    ...copy,
    canonical,
    home,
    image,
    alternates: locales.map(item => ({ language: seoCopy[item].language, url: new URL(localePath(item), site).href })),
    otherOgLocales: locales.filter(item => item !== locale).map(item => seoCopy[item].ogLocale),
    schema: JSON.stringify(schema).replace(/</g, '\\u003c'),
  };
}
