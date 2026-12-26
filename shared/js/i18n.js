// MODULE M0 · Foundation (languages)  ·  Owner: Yasmina
// =====================================================================
//  Arabic / English. Load this file in <head>, on every page.
//
//  In HTML:  <h1 data-i18n>Products</h1>            the English text is the key
//            <input data-i18n-placeholder="Search">
//            <img data-i18n-alt="Fresh flowers">    <nav data-i18n-label="Main menu">
//  In JS:    t("Products")      t("Page {page} of {last}", { page: 1, last: 3 })
//  New text? Add one line to AR below: "English": "العربية".
// =====================================================================

const AR = {
  // Header
  "Home": "الرئيسية",
  "Shop": "المتجر",
  "Log in": "تسجيل الدخول",
  "Log out": "تسجيل الخروج",
  "Products": "المنتجات",
  "My orders": "طلباتي",
  "Cart": "السلة",
  "Main menu": "القائمة الرئيسية",
  "Hi,": "مرحبًا،",
  "Logging out…": "جارٍ تسجيل الخروج…",

  // Home page
  "Rosette": "روزيت",
  "Buckets of fresh flowers outside a flower shop": "دلاء زهور طازجة أمام متجر زهور",
  "Fresh flowers, wrapped gifts": "زهور نضرة، وهدايا مغلّفة",
  "Choose a bouquet, a plant or a gift box, and add a greeting card.": "اختر باقة أو نبتة أو علبة هدية، وأضف بطاقة تهنئة.",
  "Shop now": "تسوّق الآن",
  "Rosette, flowers and gifts": "روزيت، زهور وهدايا",
  "Admin log in": "دخول المدير",

  // Home page: categories
  "Bouquets": "باقات",
  "Plants": "نباتات",
  "Gift boxes": "علب هدايا",
  "Greeting cards": "بطاقات تهنئة",

  // Home page: how to order
  "Pink roses in a metal bucket": "ورود وردية في دلو معدني",
  "How to order": "كيف تطلب؟",
  "Choose": "اختر",
  "Add flowers and gifts to your cart.": "أضف الزهور والهدايا إلى سلتك.",
  "Order": "اطلب",
  "Enter your address and place the order.": "اكتب عنوانك وأكّد الطلب.",
  "Follow": "تابع",
  "See the status of your order in My orders.": "شاهد حالة طلبك في صفحة طلباتي.",

  // Shop: catalogue
  "Flowers and gifts · Rosette": "زهور وهدايا · روزيت",
  "Flowers and gifts": "زهور وهدايا",
  "Search": "بحث",
  "Bouquet, plant, card": "باقة، نبتة، بطاقة",
  "Category": "التصنيف",
  "All categories": "كل التصنيفات",
  "Sort by": "ترتيب حسب",
  "Newest": "الأحدث",
  "Price: low to high": "السعر: من الأقل إلى الأعلى",
  "Price: high to low": "السعر: من الأعلى إلى الأقل",
  "Name": "الاسم",
  "Pages": "الصفحات",

  // Shop: messages
  "Loading…": "جارٍ التحميل…",
  "No products found. Try another word or category.": "لا توجد منتجات. جرّب كلمة أو تصنيفًا آخر.",
  "The products did not load.": "لم يتم تحميل المنتجات.",

  // Stock
  "Out of stock": "نفد من المخزون",

  // Pagination
  "Previous": "السابق",
  "Next": "التالي",
  "Page {page} of {last}": "صفحة {page} من {last}",

  // Shop: price range
  "Price from": "السعر من",
  "Price to": "السعر إلى",

  // Shop: product page
  "Product · Rosette": "المنتج · روزيت",
  "Back to all products": "العودة إلى كل المنتجات",

  // Shop: product details
  "In stock: {stock}": "المتوفر: {stock}",
  "The product did not load.": "لم يتم تحميل المنتج.",

  // Shop: wrong product
  "Product not found": "المنتج غير موجود",

  // Admin: log in
  "Admin log in · Rosette": "دخول المدير · روزيت",
  "Rosette admin": "إدارة روزيت",
  "Email": "البريد الإلكتروني",
  "Password": "كلمة المرور",
  "Go to the shop": "الذهاب إلى المتجر",
  "This account is not an admin.": "هذا الحساب ليس حساب مدير.",
  "Please wait…": "لحظة من فضلك…",

  // Admin: dashboard
  "Dashboard · Rosette": "لوحة الإدارة · روزيت",
  "Dashboard": "لوحة الإدارة",
  "Categories": "التصنيفات",
  "Orders": "الطلبات",
  "Customers": "العملاء",
  "Shop numbers": "أرقام المتجر",
  "Orders by status": "الطلبات حسب الحالة",
  "Low stock (under 5)": "مخزون منخفض (أقل من 5)",
  "Recent orders": "أحدث الطلبات",

  // Admin: numbers
  "Revenue": "الإيرادات",
  "The dashboard did not load.": "لم يتم تحميل لوحة الإدارة.",

  // Order status
  "Pending": "قيد الانتظار",
  "Paid": "مدفوع",
  "Shipped": "تم الشحن",
  "Delivered": "تم التسليم",
  "Cancelled": "ملغى",

  // Admin: low stock
  "All products have enough stock.": "مخزون كل المنتجات كافٍ.",
  "{stock} left": "بقي {stock}",

  // Admin: recent orders
  "No orders yet.": "لا توجد طلبات بعد.",
  "Order number": "رقم الطلب",
  "Customer": "العميل",
  "Date": "التاريخ",
  "Status": "الحالة",
  "Total": "الإجمالي",

  // Admin: demo account
  "Demo account": "حساب تجريبي",
  "Fill it in": "املأ الحقول",
  // Admin: products
  "Admin · Products": "الإدارة · المنتجات",
  "+ New product": "+ منتج جديد",
  "Image": "الصورة",
  "Price": "السعر",
  "Stock": "المخزون",
  "Actions": "الإجراءات",
  "Edit": "تعديل",
  "Delete": "حذف",
  "Delete {name}?": "حذف {name}؟",
  "None": "بدون",
  "No products found.": "لا توجد منتجات.",

  // Category names
  "Bouquet": "باقة",
  "Gift Boxes": "علب هدايا",
  "Greeting Cards": "بطاقات تهنئة",
  "Wall frames": "إطارات حائط",
  "Chocolate": "شوكولاتة",

  // Product names (must match exactly, capitals too)
  "Rose Bouquet": "باقة ورد",
  "Lilies bouquet": "باقة زنابق",
  "Thanksgiving card": "بطاقة شكر",
  "Birthday card": "بطاقة عيد ميلاد",
  "Cactus": "صبار",
  "Gift box for your lover": "علبة هدية لمن تحب",
  "Birthday box": "علبة عيد ميلاد",
  "Self Portrait": "بورتريه شخصي",
  "Antique Quadro": "لوحة عتيقة",
  "Paintings": "لوحات",
  "Chocolate with dried fruit": "شوكولاتة بالفواكه المجففة",

    "Admin · Orders": "الإدارة · الطلبات",
  "All statuses": "كل الحالات",
  "Items": "العناصر",
  "Unknown": "غير معروف",
  "No orders found.": "لا توجد طلبات.",
  "Admin · Categories": "الإدارة · التصنيفات",
  "New category name": "اسم التصنيف الجديد",
  "Category name": "اسم التصنيف",
  "Add": "إضافة",
  "Admin · Product": "الإدارة · المنتج",
  "← Back to products": "→ العودة إلى المنتجات",
  "New product": "منتج جديد",
  "Edit product": "تعديل المنتج",
  "Description": "الوصف",
  "Image URL": "رابط الصورة",
  "Save": "حفظ",


    "New name:": "الاسم الجديد:",
  "No categories yet.": "لا توجد تصنيفات بعد.",
  "Saving…": "جارٍ الحفظ…",
  "Done!": "تم!",


    "New category": "تصنيف جديد",
  "Add category": "إضافة تصنيف",
  "Cancel": "إلغاء",
  "Delete category": "حذف التصنيف",
  "Keep it": "الإبقاء عليه",
  "Its {count} products will stay, without a category.": "ستبقى منتجاته ({count}) بدون تصنيف.",

};

/** "ar" or "en". The choice is remembered in this browser. */
const LANG = localStorage.getItem("lang") === "ar" ? "ar" : "en";
document.documentElement.lang = LANG;
document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";

/** Translate one text. No Arabic text found → keep the English one. */
function t(text, values = {}) {
  const found = LANG === "ar" ? AR[text] ?? text : text;
  return found.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

/** 12.5 → "12.50 LYD" or "12.50 د.ل" */
const priceText = (n) => (LANG === "ar" ? `${Number(n).toFixed(2)} د.ل` : `${Number(n).toFixed(2)} LYD`);

/** "2026-12-05T10:00:00Z" → "5 December 2026" or "5 ديسمبر 2026" */
const dateText = (iso) =>
  new Date(iso).toLocaleDateString(LANG === "ar" ? "ar-LY" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

/** Translate everything on the page that has a data-i18n attribute. */
function translatePage() {
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.textContent.trim()); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
}

/** <button type="button" class="lang-button" data-lang-toggle></button> */
function setupLanguageButton() {
  const other = LANG === "ar" ? "en" : "ar";
  document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
    button.textContent = other === "ar" ? "العربية" : "English";
    button.lang = other;
    button.addEventListener("click", () => {
      localStorage.setItem("lang", other);
      location.reload();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  translatePage();
  setupLanguageButton();
});
