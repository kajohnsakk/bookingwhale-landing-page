import type { Line } from './types.ts';

type CostField = 'bookings' | 'minutes' | 'hourlyCost' | 'missed' | 'value';
type CostLabels = {
  month: string;
  reset: string;
  fields: Record<CostField, { label: string; unit: string }>;
  hints: Record<Exclude<CostField, 'bookings'>, string> & { bookings: (unit: string) => string };
  help: string;
  example: string;
  time: string;
  hours: string;
  labor: string;
  perMonth: string;
  missed: string;
  missedNote: Line;
  disclaimer: string;
  method: string;
  methodItems: string[];
  noScript: string;
};

export const costLabels: Record<'th' | 'en' | 'zh', CostLabels> = {
  th: {
    month: 'ข้อมูลใน 1 เดือน',
    reset: 'คืนค่าตัวอย่าง',
    fields: {
      bookings: { label: 'จำนวนการจองต่อเดือน', unit: 'รายการ' },
      minutes: { label: 'เวลาจัดการต่อการจอง', unit: 'นาที' },
      hourlyCost: { label: 'มูลค่าเวลาทำงานต่อชั่วโมง', unit: 'บาท' },
      missed: { label: 'การจองที่ไม่ได้รับรายได้ต่อเดือน', unit: 'รายการ' },
      value: { label: 'รายรับเฉลี่ยต่อการจอง', unit: 'บาท' },
    },
    hints: {
      bookings: unit => `นับ 1 รายการต่อ 1 ${unit}`,
      minutes: 'รวมตอบแชท เช็กเวลา และลงรายการ',
      hourlyCost: 'ใช้ต้นทุนพนักงาน หรือค่าเวลาของคุณ',
      missed: 'เฉพาะยกเลิกหรือไม่มา ที่ไม่ได้รับเงินและขายต่อไม่ได้',
      value: 'ใช้ยอดของรายการ ไม่ใช่ราคาทั้งแพ็กเกจ',
    },
    help: 'กรอกตัวเลขอะไรบ้าง?',
    example: 'ตัวอย่างสมมติ · แก้ตัวเลขให้ตรงกับร้านคุณ',
    time: 'เวลาจัดการจองต่อเดือน',
    hours: 'ชั่วโมง',
    labor: 'คิดเป็นมูลค่าเวลาทำงาน',
    perMonth: 'บาท/เดือน',
    missed: 'มูลค่าการจองที่ไม่ได้รับรายได้',
    missedNote: ['รายรับที่อาจพลาด ', { nowrap: 'ไม่ใช่กำไรสุทธิ' }],
    disclaimer: 'ระบบจองอาจช่วยลดงานจัดการ แต่ไม่ได้รับประกันว่าจะลดการยกเลิกหรือเรียกคืนรายรับได้ทั้งหมด ตัวเลขนี้ไม่ใช่ยอดประหยัด และยังไม่หักค่าระบบ',
    method: 'ดูวิธีคำนวณ',
    methodItems: [
      'ชั่วโมง = จำนวนการจอง × นาทีต่อรายการ ÷ 60',
      'มูลค่าเวลาทำงาน = ชั่วโมง × ค่าเวลาต่อชั่วโมง ไม่ใช่ค่าใช้จ่ายใหม่ที่เพิ่มขึ้น',
      'รายรับที่อาจพลาด = รายการที่ไม่ได้รับเงินและขายต่อไม่ได้ × รายรับเฉลี่ย ไม่รวมรายการที่รับเงินแล้วหรือมีลูกค้าทดแทน',
    ],
    noScript: 'เปิด JavaScript เพื่อคำนวณด้วยตัวเลขของคุณ ขณะนี้แสดงค่าตัวอย่าง',
  },
  en: {
    month: 'Your month in numbers',
    reset: 'Reset example',
    fields: {
      bookings: { label: 'Bookings per month', unit: 'bookings' },
      minutes: { label: 'Admin time per booking', unit: 'minutes' },
      hourlyCost: { label: 'Value of an hour of work', unit: 'THB' },
      missed: { label: 'Unpaid, unfilled bookings per month', unit: 'bookings' },
      value: { label: 'Average revenue per booking', unit: 'THB' },
    },
    hints: {
      bookings: unit => `Count each ${unit} as one booking.`,
      minutes: 'Include messages, checking times and recording details.',
      hourlyCost: 'Use staff cost or the value of your own time.',
      missed: 'Only cancellations or no-shows that were unpaid and not refilled.',
      value: 'Use the value of one booking, not an entire package.',
    },
    help: 'What should I enter?',
    example: 'Illustrative example · Adjust to match your business',
    time: 'Monthly booking admin',
    hours: 'hours',
    labor: 'Equivalent work-time value',
    perMonth: 'THB/month',
    missed: 'Potential revenue from unfilled bookings',
    missedNote: ['Potential revenue, ', { nowrap: 'not net profit.' }],
    disclaimer: 'Booking software may reduce admin work, but does not guarantee fewer cancellations or recovered revenue. These figures are not promised savings and exclude software fees.',
    method: 'How this is calculated',
    methodItems: [
      'Hours = bookings × minutes per booking ÷ 60',
      'Work-time value = hours × hourly cost. This is not an additional cash expense.',
      'Potential missed revenue = unpaid, unfilled bookings × average revenue. Excludes paid or replacement bookings.',
    ],
    noScript: 'Enable JavaScript to calculate your own numbers. Example figures are shown above.',
  },
  zh: {
    month: '每月数据',
    reset: '重置示例',
    fields: {
      bookings: { label: '每月预订数', unit: '笔' },
      minutes: { label: '每笔预订的处理时间', unit: '分钟' },
      hourlyCost: { label: '每小时工作时间价值', unit: '泰铢' },
      missed: { label: '每月未产生收入的预订', unit: '笔' },
      value: { label: '每笔预订的平均收入', unit: '泰铢' },
    },
    hints: {
      bookings: unit => `每${unit}计为 1 笔`,
      minutes: '包括回复消息、核对时间和登记预订',
      hourlyCost: '填写员工时间成本，或您自己的时间价值',
      missed: '仅计算因取消或未到店而未收款，且没有其他客人补上的预订',
      value: '填写单笔预订的收入，而非多次套票的总价',
    },
    help: '这些数字怎么填？',
    example: '示例数据 · 请按实际经营情况调整',
    time: '每月处理预订的时间',
    hours: '小时',
    labor: '折算工作时间价值',
    perMonth: '泰铢/月',
    missed: '未产生收入的预订金额',
    missedNote: '可能错失的收入，并非净利润',
    disclaimer: '预订系统可能减少管理工作，但不保证减少取消或挽回全部收入。这些数字并非节省金额，且未扣除系统费用。',
    method: '查看计算方式',
    methodItems: [
      '小时数 = 预订数 × 每笔处理分钟数 ÷ 60',
      '工作时间价值 = 小时数 × 每小时时间价值，并非新增支出',
      '可能错失的收入 = 未收款且没有其他客人补上的预订数 × 平均收入。不包括已收款或已有客人补上的预订。',
    ],
    noScript: '启用 JavaScript 后即可使用您的数据计算。目前显示的是示例数据。',
  },
};
