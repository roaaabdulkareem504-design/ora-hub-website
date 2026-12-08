// ===================== إعدادات التواصل =====================
// عدّل القيم التالية قبل نشر الموقع. رقم واتساب بصيغة دولية بدون + أو مسافات.
const CONTACT = {
  whatsapp: "9677XXXXXXXX",
  email: "orahub.services@gmail.com",
  facebook: "https://www.facebook.com/share/1B5GHEccuP/",
  instagram: "https://www.instagram.com/orahub.services?cnvx=MTZnc3NlNG5uejRvdg=="
};

const galleries = {
  programming: { title: { ar: "برمجة تطبيقات", en: "Mobile App Programming" }, images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], projects: [
    { title: 'تطبيق إدارة الأعمال', description: 'نموذج تجريبي لمشروع تطبيق إدارة الأعمال من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'programming-1.svg', images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تطبيق خدمات ذكي', description: 'نموذج تجريبي لمشروع تطبيق خدمات ذكي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'programming-2.svg', images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تطبيق متجر إلكتروني', description: 'نموذج تجريبي لمشروع تطبيق متجر إلكتروني من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'programming-3.svg', images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تطبيق تعليمي', description: 'نموذج تجريبي لمشروع تطبيق تعليمي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'programming-1.svg', images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تطبيق إدارة المهام', description: 'نموذج تجريبي لمشروع تطبيق إدارة المهام من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'programming-2.svg', images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تطبيقات', description: 'نموذج تجريبي لمشروع تطبيقات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'programming-3.svg', images: ['programming-1.svg', 'programming-2.svg', 'programming-3.svg', 'programming-4.svg', 'programming-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  websites: { title: { ar: "تطوير مواقع", en: "Website Development" }, images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], projects: [
    { title: 'موقع شركة', description: 'نموذج تجريبي لمشروع موقع شركة من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'websites-1.svg', images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'متجر إلكتروني', description: 'نموذج تجريبي لمشروع متجر إلكتروني من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'websites-2.svg', images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'منصة تعليمية', description: 'نموذج تجريبي لمشروع منصة تعليمية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'websites-3.svg', images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'موقع تعريفي', description: 'نموذج تجريبي لمشروع موقع تعريفي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'websites-1.svg', images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'منصة خدمات', description: 'نموذج تجريبي لمشروع منصة خدمات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'websites-2.svg', images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'مواقع', description: 'نموذج تجريبي لمشروع مواقع من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'websites-3.svg', images: ['websites-1.svg', 'websites-2.svg', 'websites-3.svg', 'websites-4.svg', 'websites-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  finance: { title: { ar: "قوائم مالية ودراسات جدوى", en: "Financial Statements & Feasibility Studies" }, images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], projects: [
    { title: 'دراسة جدوى مشروع', description: 'نموذج تجريبي لمشروع دراسة جدوى مشروع من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'finance-1.svg', images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'قوائم مالية لشركة', description: 'نموذج تجريبي لمشروع قوائم مالية لشركة من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'finance-2.svg', images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تحليل التكاليف والإيرادات', description: 'نموذج تجريبي لمشروع تحليل التكاليف والإيرادات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'finance-3.svg', images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'خطة مالية تأسيسية', description: 'نموذج تجريبي لمشروع خطة مالية تأسيسية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'finance-1.svg', images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تقرير جدوى استثمارية', description: 'نموذج تجريبي لمشروع تقرير جدوى استثمارية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'finance-2.svg', images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'مالية', description: 'نموذج تجريبي لمشروع مالية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'finance-3.svg', images: ['finance-1.svg', 'finance-2.svg', 'finance-3.svg', 'finance-4.svg', 'finance-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  graphic: { title: { ar: "التصميم الجرافيكي", en: "Graphic Design" }, images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], projects: [
    { title: 'هوية بصرية', description: 'نموذج تجريبي لمشروع هوية بصرية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'graphic-1.svg', images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تصميم منشورات', description: 'نموذج تجريبي لمشروع تصميم منشورات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'graphic-2.svg', images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تصميم شعار', description: 'نموذج تجريبي لمشروع تصميم شعار من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'graphic-3.svg', images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تصميم إعلان', description: 'نموذج تجريبي لمشروع تصميم إعلان من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'graphic-1.svg', images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'ملف تعريفي', description: 'نموذج تجريبي لمشروع ملف تعريفي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'graphic-2.svg', images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تصميم', description: 'نموذج تجريبي لمشروع تصميم من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'graphic-3.svg', images: ['graphic-1.svg', 'graphic-2.svg', 'graphic-3.svg', 'graphic-4.svg', 'graphic-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  engineering: { title: { ar: "التصميم الهندسي", en: "Engineering Design" }, images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], projects: [
    { title: 'مخطط معماري', description: 'نموذج تجريبي لمشروع مخطط معماري من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'engineering-1.svg', images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تصميم داخلي', description: 'نموذج تجريبي لمشروع تصميم داخلي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'engineering-2.svg', images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'مخطط تنفيذي', description: 'نموذج تجريبي لمشروع مخطط تنفيذي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'engineering-3.svg', images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تصميم واجهة', description: 'نموذج تجريبي لمشروع تصميم واجهة من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'engineering-1.svg', images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'نموذج ثلاثي الأبعاد', description: 'نموذج تجريبي لمشروع نموذج ثلاثي الأبعاد من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'engineering-2.svg', images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'هندسي', description: 'نموذج تجريبي لمشروع هندسي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'engineering-3.svg', images: ['engineering-1.svg', 'engineering-2.svg', 'engineering-3.svg', 'engineering-4.svg', 'engineering-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  content: { title: { ar: "كتابة وصناعة المحتوى", en: "Content Writing" }, images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], projects: [
    { title: 'محتوى تسويقي', description: 'نموذج تجريبي لمشروع محتوى تسويقي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'content-1.svg', images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'كتابة مقالات', description: 'نموذج تجريبي لمشروع كتابة مقالات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'content-2.svg', images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'خطة محتوى', description: 'نموذج تجريبي لمشروع خطة محتوى من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'content-3.svg', images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'وصف منتجات', description: 'نموذج تجريبي لمشروع وصف منتجات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'content-1.svg', images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'محتوى منصات التواصل', description: 'نموذج تجريبي لمشروع محتوى منصات التواصل من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'content-2.svg', images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'محتوى', description: 'نموذج تجريبي لمشروع محتوى من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'content-3.svg', images: ['content-1.svg', 'content-2.svg', 'content-3.svg', 'content-4.svg', 'content-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  cv: { title: { ar: "تصميم سيرة ذاتية", en: "CV Design" }, images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], projects: [
    { title: 'سيرة ذاتية احترافية', description: 'نموذج تجريبي لمشروع سيرة ذاتية احترافية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'cv-1.svg', images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'سيرة ذاتية إبداعية', description: 'نموذج تجريبي لمشروع سيرة ذاتية إبداعية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'cv-2.svg', images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'سيرة ذاتية أكاديمية', description: 'نموذج تجريبي لمشروع سيرة ذاتية أكاديمية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'cv-3.svg', images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'ملف مهني', description: 'نموذج تجريبي لمشروع ملف مهني من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'cv-1.svg', images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'سيرة ذاتية مختصرة', description: 'نموذج تجريبي لمشروع سيرة ذاتية مختصرة من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'cv-2.svg', images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'سيرة ذاتية', description: 'نموذج تجريبي لمشروع سيرة ذاتية من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'cv-3.svg', images: ['cv-1.svg', 'cv-2.svg', 'cv-3.svg', 'cv-4.svg', 'cv-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  forms: { title: { ar: "نماذج تعبئة المنتجات", en: "Product Entry Forms" }, images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], projects: [
    { title: 'نموذج إدخال منتجات', description: 'نموذج تجريبي لمشروع نموذج إدخال منتجات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'forms-1.svg', images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'نموذج بيانات مخزون', description: 'نموذج تجريبي لمشروع نموذج بيانات مخزون من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'forms-2.svg', images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'نموذج طلبات', description: 'نموذج تجريبي لمشروع نموذج طلبات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'forms-3.svg', images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'نموذج بيانات عميل', description: 'نموذج تجريبي لمشروع نموذج بيانات عميل من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'forms-1.svg', images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'نموذج متابعة المنتجات', description: 'نموذج تجريبي لمشروع نموذج متابعة المنتجات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'forms-2.svg', images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'نماذج', description: 'نموذج تجريبي لمشروع نماذج من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'forms-3.svg', images: ['forms-1.svg', 'forms-2.svg', 'forms-3.svg', 'forms-4.svg', 'forms-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
  research: { title: { ar: "البحث العلمي", en: "Scientific Research" }, images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], projects: [
    { title: 'بحث علمي', description: 'نموذج تجريبي لمشروع بحث علمي من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'research-1.svg', images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'خطة بحث', description: 'نموذج تجريبي لمشروع خطة بحث من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'research-2.svg', images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'مراجعة أدبيات', description: 'نموذج تجريبي لمشروع مراجعة أدبيات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'research-3.svg', images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'تحليل بيانات', description: 'نموذج تجريبي لمشروع تحليل بيانات من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'research-1.svg', images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'عرض نتائج بحث', description: 'نموذج تجريبي لمشروع عرض نتائج بحث من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'research-2.svg', images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
    { title: 'بحث', description: 'نموذج تجريبي لمشروع بحث من أعمال ORA HUB. استبدل هذا الوصف بنبذة المشروع الحقيقية.', cover: 'research-3.svg', images: ['research-1.svg', 'research-2.svg', 'research-3.svg', 'research-4.svg', 'research-5.svg'], features: ['تصميم احترافي يناسب هدف المشروع', 'تنظيم واضح وسهل الاستخدام', 'الاهتمام بالتفاصيل وجودة التنفيذ', 'قابل للتطوير حسب احتياجات العميل'] },
  ] },
};

const translations = {
  en: {
    navServices:"Services",navWork:"Our Work",navReviews:"Testimonials",navContact:"Contact",startProject:"Start a project",
    heroEyebrow:"One hub for all your ideas",heroTitle:'We turn ideas into <span class="gradient-text">digital achievements</span> that make a difference.',
    heroText:"At ORA HUB, technology, creativity and expertise come together to deliver integrated solutions that help your business launch, grow and stand out.",
    discoverServices:"Explore services",viewWork:"View our work",heroProofTitle:"From idea to execution",heroProofText:"Thoughtful solutions, refined details and meaningful results.",creativeStudio:"Creative & tech studio",trustLabel:"Where expertise meets",
    servicesEyebrow:"What we do",servicesTitle:'Complete services, <span class="gradient-text">one vision.</span>',servicesIntro:"From the first idea to the final detail, our diverse expertise works together to help you reach your goals.",
    serviceApp:"Mobile App Programming",serviceAppD:"Custom mobile applications designed around your users, goals and business needs.",
    serviceWeb:"Website Development",serviceWebD:"Modern, responsive websites that present your business professionally across devices.",
    serviceFinance:"Financial Statements & Feasibility Studies",serviceFinanceD:"Financial statements and feasibility studies to support company formation, planning and informed decisions.",
    serviceCV:"CV Design",serviceCVD:"Professional, well-structured CV designs that present your experience and skills clearly.",
    serviceForms:"Product Entry Forms",serviceFormsD:"Organised forms and templates that make product data entry and management easier.",
service2:"Graphic Design",service2d:"Visual identities and creative designs that communicate your message and give your brand a distinct personality.",service3:"Engineering Design",service3d:"Drawings, plans and design solutions built around accuracy, clarity and attention to detail.",service4:"Content Writing",service4d:"Clear, engaging content carefully crafted for your audience and goals.",service5:"Scientific Research",service5d:"Structured research support, from gathering and analysing information to presenting the results.",requestService:"Request this service",
    whyLabel:"WHY ORA HUB?",whyTitle:'Because small details make a <span class="gradient-text">big difference.</span>',why1:"Understanding your needs first",why2:"Quality and attention to detail",why3:"Clear communication and follow-up",why4:"Solutions aligned with your goals",
    workEyebrow:"Selected work",workTitle:'Ideas become <span class="gradient-text">visible results.</span>',workIntro:"Explore our areas of expertise. Select a card to see more images and projects.",portfolioCategory1:"Mobile applications",portfolioCategory2:"Web experiences",portfolioCategory3:"Business planning",portfolioCategory4:"Identity & creativity",portfolioCategory5:"Precision & planning",portfolioCategory6:"Words that connect",portfolioCategory7:"Professional profile",portfolioCategory8:"Product management",portfolioCategory9:"Knowledge & analysis",seeGallery:"Explore gallery ↗",portfolioNote:"These are illustrative placeholders. Replace them with your real work images in assets/portfolio.",
    reviewsEyebrow:"Client stories",reviewsTitle:'Trust starts with a <span class="gradient-text">good experience.</span>',reviewsIntro:"Our real success is reflected in the satisfaction of the people we work with.",review1:"An organised experience and clear attention to detail, from the initial idea through delivery.",review2:"The design reflected the project identity, and communication throughout was smooth.",review3:"Clear, organised and high-quality deliverables. Definitely an experience worth repeating.",reviewer1:"Client name",reviewer2:"Client name",reviewer3:"Client name",reviewRole1:"Client — Web development",reviewRole2:"Client — Graphic design",reviewRole3:"Client — Research services",reviewsNote:"Note: These are sample testimonials. Replace them with genuine client feedback before publishing.",
    contactEyebrow:"Let's make it happen",contactTitle:'Have an idea?<br><span class="gradient-text">Let’s build it together.</span>',contactText:"Tell us what you have in mind, and let's take the first step towards a project that reflects your ambition.",whatsappLabel:"WhatsApp",contactDirect:"Message us directly",emailLabel:"Email",followPage:"Visit our page",followAccount:"Follow our account",formLabel:"START A CONVERSATION",formTitle:"Tell us about your project",formText:"Fill in the details and we'll prepare a message for WhatsApp.",nameLabel:"Name",phoneLabel:"Phone number",serviceLabel:"Service needed",chooseService:"Choose a service",otherService:"Other service",messageLabel:"Project details",sendWhatsApp:"Send via WhatsApp",formHint:"WhatsApp will open with a prepared message for you to review and send.",
    footerText:"At the intersection of technology and creativity, we create real value.",backTop:"Back to top ↑",rights:"All rights reserved.",galleryLabel:"PORTFOLIO GALLERY",galleryHelp:"Replace these sample images with images of your own projects."
  }
};

let currentLang = "ar";
const $ = (s) => document.querySelector(s);
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (lang === "en" && translations.en[key]) el.innerHTML = translations.en[key];
    else if (lang === "ar") {
      // Arabic defaults are stored in data-ar at first switch, preserving original markup.
      if (el.dataset.arHtml) el.innerHTML = el.dataset.arHtml;
    }
  });
  document.querySelectorAll("[data-placeholder-ar]").forEach(el => el.placeholder = lang === "ar" ? el.dataset.placeholderAr : el.dataset.placeholderEn);
  $("#languageToggle").textContent = lang === "ar" ? "EN" : "ع";
  $("#menuToggle").setAttribute("aria-label", lang === "ar" ? "فتح القائمة" : "Open menu");
  $("#modalTitle").textContent = "";
  document.title = lang === "ar" ? "ORA HUB | نصنع أفكارك، ونحوّلها إلى واقع" : "ORA HUB | Turning ideas into impact";
}
document.querySelectorAll("[data-i18n]").forEach(el => el.dataset.arHtml = el.innerHTML);
$("#languageToggle").addEventListener("click", () => setLanguage(currentLang === "ar" ? "en" : "ar"));

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("#themeIcon").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
  localStorage.setItem("oraTheme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("oraTheme") === "dark") { document.body.classList.add("dark"); $("#themeIcon").textContent = "☀"; }

const menuToggle = $("#menuToggle"), mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => { const open = mainNav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(open)); });
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { mainNav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); }));

const modal = $("#galleryModal"), modalGallery = $("#modalGallery");
const detailsModal = $("#projectDetailsModal");
let activeGalleryKey = null;

// فتح بطاقة الخدمة وعرض خمسة كروت أفقية
 document.querySelectorAll(".portfolio-card").forEach(card => card.addEventListener("click", () => {
  const key = card.dataset.gallery;
  const gallery = galleries[key];
  if (!gallery) return;
  activeGalleryKey = key;
  $("#modalTitle").textContent = gallery.title[currentLang] || gallery.title.ar;
  modalGallery.innerHTML = "";
  gallery.projects.forEach((project, index) => {
    const item = document.createElement("article");
    item.className = "project-item";
    const image = document.createElement("img");
    image.src = `assets/portfolio/${project.cover}`;
    image.alt = project.title;
    const info = document.createElement("div");
    info.className = "project-item-info";
    const title = document.createElement("h4"); title.textContent = project.title;
    const desc = document.createElement("p"); desc.textContent = project.description;
    const button = document.createElement("button"); button.type = "button"; button.className = "project-details-btn"; button.textContent = "عرض تفاصيل أكثر ↗";
    info.append(title, desc, button); item.append(image, info);
    item.addEventListener("click", () => openProjectDetails(key, index));
    modalGallery.appendChild(item);
  });
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
}));

function openProjectDetails(key, index) {
  const gallery = galleries[key]; const project = gallery.projects[index];
  $("#detailCategory").textContent = gallery.title[currentLang] || gallery.title.ar;
  $("#detailTitle").textContent = project.title;
  $("#detailDescription").textContent = project.description;
  const mainImage = $("#mainProjectImage");
  mainImage.src = `assets/portfolio/${project.images[0]}`; mainImage.alt = project.title;
  const thumbs = $("#detailThumbnails"); thumbs.innerHTML = "";
  project.images.slice(0,5).forEach((file, i) => {
    const img = document.createElement("img"); img.src = `assets/portfolio/${file}`; img.alt = `${project.title} - صورة ${i+1}`;
    if (i === 0) img.classList.add("active-thumb");
    img.addEventListener("click", () => {
      mainImage.src = img.src;
      thumbs.querySelectorAll("img").forEach(x => x.classList.remove("active-thumb"));
      img.classList.add("active-thumb");
    });
    thumbs.appendChild(img);
  });
  const features = $("#detailFeatures"); features.innerHTML = "";
  project.features.forEach(feature => { const li = document.createElement("li"); li.textContent = feature; features.appendChild(li); });
  detailsModal.classList.add("open"); detailsModal.setAttribute("aria-hidden", "false");
}

function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
function closeDetails() { detailsModal.classList.remove("open"); detailsModal.setAttribute("aria-hidden", "true"); }
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
detailsModal.querySelectorAll("[data-detail-close]").forEach(el => el.addEventListener("click", closeDetails));
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDetails(); closeModal(); } });
$("#fullscreenImage").addEventListener("click", () => { const img = $("#mainProjectImage"); if (img.requestFullscreen) img.requestFullscreen(); });

$("#year").textContent = new Date().getFullYear();
$("#emailText").textContent = CONTACT.email;
$("#emailLink").href =  "https://mail.google.com/mail/?view=cm&fs=1&to=" + CONTACT.email;
$("#whatsappLink").href = `https://wa.me/${CONTACT.whatsapp}`;
$("#facebookLink").href = CONTACT.facebook;
$("#instagramLink").href = CONTACT.instagram;
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#name").value.trim(), phone = $("#phone").value.trim(), service = $("#service").selectedOptions[0].textContent, message = $("#message").value.trim();
  const isEnglish = currentLang === "en";
  const body = isEnglish
    ? `Hello ORA HUB,\nName: ${name}\nPhone: ${phone || "Not provided"}\nService: ${service}\nProject details: ${message}`
    : `مرحباً ORA HUB،\nالاسم: ${name}\nرقم الهاتف: ${phone || "لم يذكر"}\nالخدمة: ${service}\nتفاصيل المشروع: ${message}`;
  if (CONTACT.whatsapp.includes("X")) { alert(isEnglish ? "Please set your WhatsApp number in script.js first." : "يرجى إضافة رقم واتساب الصحيح في ملف script.js أولاً."); return; }
  window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
});
