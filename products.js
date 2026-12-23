/* ============================================================
   منتجات موقع كيورا
   ============================================================

   عشان تضيف منتج جديد:
   1) انسخ المثال اللي تحت من أول { لحد },
   2) الصقه تحت آخر منتج في القسم بتاعه
   3) غيّر الكلام اللي بين علامات التنصيص " " بس

   ---------------- المثال (انسخ من هنا) ----------------

  {
    name: "جهاز قياس ضغط",
    brand: "Beurer",
    model: "BM 28",
    category: "أجهزة ضغط",
    sizes: [],
    image: "beurer-bm-28.webp",
    active: true
  },

   ---------------- (لحد هنا) ---------------------------

   معنى كل سطر:
   name      اسم المنتج بالعربي
   brand     الماركة. لو مفيش اكتب ""
   model     الموديل. لو مفيش اكتب ""
   category  القسم. لو كتبت اسم قسم جديد هيظهر في الفلتر لوحده.
             اكتب اسم القسم بنفس الحروف في كل منتجاته.
   sizes     المقاسات، مثال: ["S", "M", "L"]
             لو المنتج مالوش مقاسات سيبها []
   image     اسم ملف الصورة اللي في فولدر images. لو مفيش صورة اكتب ""
             وهتظهر رسمة بسيطة مكانها.
   active    true  = يظهر في الموقع
             false = مخفي

   خلي بالك:
   - متمسحش علامات التنصيص " " ولا الفاصلة , اللي في آخر كل سطر
   - لو الموقع كتب "المنتجات مش ظاهرة"، يبقى فيه علامة ناقصة في آخر تعديل
   ============================================================ */

const PRODUCTS = [

  /* ---------- أجهزة ضغط ---------- */
  {
    name: "جهاز قياس ضغط",
    brand: "Granzia",
    model: "Altezza-Pro LD-526",
    category: "أجهزة ضغط",
    sizes: [],
    image: "granzia-altezza-pro-ld-526.webp",
    active: true
  },
  {
    name: "جهاز قياس ضغط",
    brand: "Beurer",
    model: "BM 28",
    category: "أجهزة ضغط",
    sizes: [],
    image: "beurer-bm-28.webp",
    active: true
  },
  {
    // مخفي: مستني تأكيد
    name: "جهاز قياس ضغط",
    brand: "Beurer",
    model: "BM 23",
    category: "أجهزة ضغط",
    sizes: [],
    image: "beurer-bm-23.webp",
    active: false
  },

  /* ---------- أجهزة بخار (نيبولايزر) ---------- */
  {
    name: "جهاز بخار",
    brand: "Granzia",
    model: "Pionizer",
    category: "أجهزة بخار (نيبولايزر)",
    sizes: [],
    image: "granzia-pionizer.webp",
    active: true
  },
  {
    name: "جهاز بخار",
    brand: "Rossmax",
    model: "NL100",
    category: "أجهزة بخار (نيبولايزر)",
    sizes: [],
    image: "rossmax-nl100.webp",
    active: true
  },
  {
    name: "جهاز بخار",
    brand: "Beurer",
    model: "IH 18",
    category: "أجهزة بخار (نيبولايزر)",
    sizes: [],
    image: "beurer-ih-18.webp",
    active: true
  },

  /* ---------- سكر وأكسجين ---------- */
  {
    name: "جهاز قياس سكر",
    brand: "Gluco Dr.",
    model: "auto AGM-4000",
    category: "سكر وأكسجين",
    sizes: [],
    image: "gluco-dr-auto-agm-4000.webp",
    active: true
  },
  {
    name: "جهاز قياس نسبة الأكسجين والنبض",
    brand: "Beurer",
    model: "PO 30",
    category: "سكر وأكسجين",
    sizes: [],
    image: "beurer-po-30.webp",
    active: true
  },
  {
    // مخفي: مستني تأكيد
    name: "جهاز قياس نسبة الأكسجين والنبض",
    brand: "Granzia",
    model: "Pulsox-309",
    category: "سكر وأكسجين",
    sizes: [],
    image: "granzia-pulsox-309.webp",
    active: false
  },

  /* ---------- ترمومترات ---------- */
  {
    // الموديل لسه محتاج تأكيد من العلبة
    name: "ترمومتر ديجيتال",
    brand: "Beurer",
    model: "",
    category: "ترمومترات",
    sizes: [],
    image: "beurer-digital-thermometer.webp",
    active: true
  },
  {
    name: "ترمومتر عن بعد",
    brand: "Beurer",
    model: "FT 90",
    category: "ترمومترات",
    sizes: [],
    image: "beurer-ft-90.webp",
    active: true
  },

  /* ---------- سرنجات ومحاليل ---------- */
  {
    name: "سرنجات الدولية",
    brand: "El Dawlia",
    model: "",
    category: "سرنجات ومحاليل",
    sizes: ["3 مل", "5 مل", "10 مل"],
    image: "eldawlia-syringe.webp",
    active: true
  },
  {
    name: "سرنجات أنسولين مستوردة",
    brand: "",
    model: "",
    category: "سرنجات ومحاليل",
    sizes: ["1 مل"],
    image: "insulin-syringe.webp",
    active: true
  },
  {
    name: "كانيولات",
    brand: "",
    model: "",
    category: "سرنجات ومحاليل",
    sizes: ["14G", "16G", "18G", "20G", "22G"],
    image: "cannula.webp",
    active: true
  },
  {
    name: "أجهزة محاليل",
    brand: "ماسكو",
    model: "",
    category: "سرنجات ومحاليل",
    sizes: [],
    image: "infusion-set.webp",
    active: true
  },

  /* ---------- جوانتيات وحماية ---------- */
  {
    name: "جوانتي لاتكس",
    brand: "Super Uccma",
    model: "",
    category: "جوانتيات وحماية",
    sizes: ["S", "M", "L", "XL"],
    image: "latex-gloves.webp",
    active: true
  },
  {
    // الخامة محتاجة تأكيد: نيتريل ولا لاتكس؟
    name: "جوانتي أسود",
    brand: "",
    model: "",
    category: "جوانتيات وحماية",
    sizes: ["S", "M", "L", "XL"],
    image: "black-gloves.webp",
    active: true
  },
  {
    name: "كمامات طبية",
    brand: "Evony",
    model: "",
    category: "جوانتيات وحماية",
    sizes: [],
    image: "medical-mask.webp",
    active: true
  },
  {
    // المعروض في السوق باسم Grace مكتوب عليه KN95 مش N95. راجع العلبة.
    name: "كمامات KN95",
    brand: "Grace",
    model: "",
    category: "جوانتيات وحماية",
    sizes: [],
    image: "kn95-mask.webp",
    active: true
  },
  {
    // مخفي: مستني تأكيد
    name: "جوانتيات نيتريل",
    brand: "",
    model: "",
    category: "جوانتيات وحماية",
    sizes: [],
    image: "",
    active: false
  },

  /* ---------- جروح وتضميد ---------- */
  {
    name: "شاش عادي",
    brand: "",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "gauze.webp",
    active: true
  },
  {
    name: "شاش فازلين",
    brand: "Derma-Tulle",
    model: "",
    category: "جروح وتضميد",
    sizes: ["10×10 سم"],
    image: "derma-tulle.webp",
    active: true
  },
  {
    name: "شاش فازلين",
    brand: "Top Tulle",
    model: "Extra",
    category: "جروح وتضميد",
    sizes: ["10×20 سم"],
    image: "",
    active: true
  },
  {
    // المقاسات محتاجة تأكيد
    name: "غيار طبي لاصق",
    brand: "Pharmapore",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "pharmapore.webp",
    active: true
  },
  {
    // المقاسات محتاجة تأكيد
    name: "غيار طبي لاصق",
    brand: "Tri M Strip",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "tri-m-strip.webp",
    active: true
  },
  {
    name: "غيار سيرجيكال باد",
    brand: "KM Medical",
    model: "",
    category: "جروح وتضميد",
    sizes: ["10×20 سم"],
    image: "km-surgical-pad.webp",
    active: true
  },
  {
    // مخفي: مستني تأكيد
    name: "شاش معقم",
    brand: "",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "",
    active: false
  },
  {
    // مخفي: مستني تأكيد
    name: "قطن طبي",
    brand: "",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "",
    active: false
  },
  {
    // مخفي: مستني تأكيد
    name: "أربطة ضاغطة",
    brand: "",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "",
    active: false
  },
  {
    // مخفي: مستني تأكيد
    name: "بلاستر طبي",
    brand: "",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "",
    active: false
  },
  {
    // مخفي: مستني تأكيد
    name: "كحول طبي",
    brand: "",
    model: "",
    category: "جروح وتضميد",
    sizes: [],
    image: "",
    active: false
  },

  /* ---------- تركيبات طبية ---------- */
  {
    name: "برمنجنات البوتاسيوم",
    brand: "Ahram",
    model: "",
    category: "تركيبات طبية",
    sizes: [],
    image: "ahram-potassium-permanganate.webp",
    active: true
  },
  {
    name: "زيت البرافين",
    brand: "Ahram",
    model: "",
    category: "تركيبات طبية",
    sizes: ["60 مل"],
    image: "ahram-paraffin-oil.webp",
    active: true
  },

  /* ---------- دعامات وأربطة Flyon ----------
     مخفية لحد ما تتأكد إنها متوفرة عندك.
     الموديلات والمقاسات من صفحات بيع Flyon في مصر. */
  {
    name: "دعامة كاحل مطاطية",
    brand: "Flyon",
    model: "1901",
    category: "دعامات وأربطة",
    sizes: ["S", "M", "L", "XL"],
    image: "",
    active: false
  },
  {
    name: "حزام ضلوع مطاطي",
    brand: "Flyon",
    model: "3202",
    category: "دعامات وأربطة",
    sizes: [],
    image: "",
    active: false
  },
  {
    name: "حزام فتق",
    brand: "Flyon",
    model: "1605",
    category: "دعامات وأربطة",
    sizes: [],
    image: "",
    active: false
  },
  {
    name: "حزام ظهر",
    brand: "Flyon",
    model: "1520",
    category: "دعامات وأربطة",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "",
    active: false
  },
  {
    name: "حزام بطن مطاطي",
    brand: "Flyon",
    model: "1503",
    category: "دعامات وأربطة",
    sizes: [],
    image: "",
    active: false
  },
  {
    name: "حمالة ذراع",
    brand: "Flyon",
    model: "1423",
    category: "دعامات وأربطة",
    sizes: ["S", "M", "L"],
    image: "",
    active: false
  },
  {
    name: "دعامة معصم مطاطية",
    brand: "Flyon",
    model: "6104",
    category: "دعامات وأربطة",
    sizes: [],
    image: "",
    active: false
  },

  /* ---------- حركة ومساعدة ---------- */
  {
    // مخفي: مستني تأكيد
    name: "عكازات",
    brand: "",
    model: "",
    category: "حركة ومساعدة",
    sizes: [],
    image: "",
    active: false
  },

  /* ---------- مستهلكات الأجهزة ---------- */
  {
    // مخفي: مستني تأكيد
    name: "شرائط قياس سكر",
    brand: "",
    model: "",
    category: "مستهلكات الأجهزة",
    sizes: [],
    image: "",
    active: false
  },
  {
    // مخفي: مستني تأكيد
    name: "شكاكات سكر",
    brand: "",
    model: "",
    category: "مستهلكات الأجهزة",
    sizes: [],
    image: "",
    active: false
  },
  {
    // مخفي: مستني تأكيد
    name: "ماسكات جهاز البخار",
    brand: "",
    model: "",
    category: "مستهلكات الأجهزة",
    sizes: [],
    image: "",
    active: false
  }

];
