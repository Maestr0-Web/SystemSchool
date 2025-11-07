const dataSets = {
  '#school-highlights': [
    'منصة واحدة شاملة لكل أصحاب العلاقة',
    'تحديثات فورية للحضور والدرجات',
    'واجهة عربية متوافقة مع جميع الأجهزة',
    'تقارير مالية وأكاديمية متقدمة',
  ],
  '#hosting-features': [
    'خادم Linux أو Windows بذاكرة 4GB على الأقل',
    'قاعدة بيانات PostgreSQL الإصدار 13 أو أحدث',
    'دعم شهادات SSL لتأمين الاتصال',
    'نظام نسخ احتياطي يومي مع مراقبة للأداء',
  ],
  '#admin-roles': [
    'الطالب: الاطلاع على الجدول والواجبات والرسائل',
    'ولي الأمر: متابعة التقدم والدفع الإلكتروني',
    'المعلم: إدارة المحتوى وتقييم الطلاب',
    'الإدارة: ضبط الصلاحيات ومراقبة التقارير',
  ],
};

Object.entries(dataSets).forEach(([selector, items]) => {
  const list = document.querySelector(selector);
  if (!list) return;

  items.forEach((itemText) => {
    const elementTag = list.tagName === 'UL' || list.tagName === 'OL' ? 'li' : 'div';
    const item = document.createElement(elementTag);
    item.textContent = itemText;
    list.appendChild(item);
  });
});

const yearSpan = document.getElementById('current-year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}
