export function formatBangkokDateTime(dateInput?: string | Date | null): string {
  if (!dateInput) return '-';

  let dateObj: Date;

  if (typeof dateInput === 'string') {
    // ตรวจสอบว่ามีตัวระบุ Timezone (+07:00 หรือ Z) หรือไม่ ถ้าไม่มีให้เติม +07:00
    const hasTimezone = /([+-]\d{2}:\d{2}|Z)$/.test(dateInput);
    dateObj = new Date(hasTimezone ? dateInput : `${dateInput}+07:00`);
  } else {
    dateObj = dateInput;
  }

  // ป้องกันกรณีส่งค่าวันที่ที่รูปแบบผิดพลาดมา
  if (isNaN(dateObj.getTime())) return '-';

  // จัดรูปแบบเป็น DD/MM/YYYY HH:mm:ss (24 ชั่วโมง เวลาประเทศไทย)
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
    .format(dateObj)
    .replace(',', ''); // ลบเครื่องหมายจุลภาค (,) ออกให้ดูสะอาดตา เช่น 27/11/2026 22:25:00
}
