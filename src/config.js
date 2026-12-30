// src/config.js
// كل البيانات الثابتة للمكتبة في مكان واحد، عشان أي تعديل يبقى في سطر واحد.

export const STORE = {
    name: "الحرافيش",
    fullName: "مكتبة الحرافيش للكتب المستعملة",
    // رقم واتساب بالصيغة الدولية من غير + ومن غير الصفر الأول
    whatsapp: "201034345458",
    phoneDisplay: "01034345458",
    email: "alhrafyshllktb@gmail.com",
    facebook: "https://www.facebook.com/share/1ACxYSibvC/",
    facebookHandle: "harafesh.books",
    instapay: "nehru_gamal@instapay",
    vodafoneCash: "01034345458",
    market: "سوق ديانا",
    marketDay: "السبت",
    address: "شارع التحرير، وسط البلد، القاهرة",
    shippingFrom: 40,
    newBooksSchedule: "من الأحد للخميس الساعة 9 مساءً",
};

export const CATEGORIES = ["ادب", "تاريخ وسياسة", "فلسفة وعلم نفس", "شعر ومسرح"];

export const BOOK_TYPES = ["عربي", "مترجم"];

// الترتيب من 0 لـ 5: الأكبر يظهر الأول، و0 للكتب المباعة
export const DEFAULT_ORDER = 3;
export const SOLD_ORDER = 0;

export function whatsappLink(text) {
    const base = `https://wa.me/${STORE.whatsapp}`;
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
