/** @format */

export const PROFILE = {
  brandWordmark: "زيد الطائي",
  fullName: "زيد حازم الطائي",
  englishName: "Zaid Hazim Altai",
  title: "مطور مواقع الكترونية وتطبيقات موبايل",
  englishTitle: "Frontend & Mobile Application Developer",
  edition: "الإصدار 26",
  year: "2026",
  location: "العراق",
  portrait: "/src/assets/images/me.webp",
  portraitAlt: "صورة شخصية للمطور زيد حازم الطائي بأسلوب تحريري هادئ",
  introLead:
    "أبني تطبيقات ويب حديثة وتطبيقات موبايل متعددة المنصات تجمع بين وضوح التصميم وسرعة الأداء وجودة الكود.",
  aboutParagraphs: [
    "أنا مطور متخصص في React.js و React Native، أمتلك خبرة عملية في بناء تطبيقات الويب الحديثة وتطبيقات الموبايل متعددة المنصات، مع التركيز على تصميم واجهات متجاوبة وتطوير حلول رقمية متكاملة.",
    "أستمتع بتحويل الأفكار إلى منتجات رقمية عملية وسهلة الاستخدام، مع اهتمام دقيق بتجربة المستخدم، وسرعة الأداء، وكتابة شيفرة برمجية نظيفة وقابلة للتطوير والصيانة.",
  ],
  aboutLedger: [
    { label: "الاسم الكامل", value: "زيد حازم الطائي" },
    { label: "المجال الأساسي", value: "الواجهات الأمامية وتطبيقات الموبايل" },
    { label: "التقنيات المحورية", value: "React.js · React Native · Firebase" },
    { label: "أسلوب العمل", value: "تنفيذ حلول رقمية متكاملة" },
  ],
  contact: {
    // يمكنك استبدال البريد والروابط بحساباتك المباشرة
    email: "zaidhazzem@gmail.com",
    github: "https://github.com/zaid-altai",
    facebook: "https://www.facebook.com/zaid.altai.150912",
    instagram: "https://www.instagram.com/zaidaltai5/",
  },
};

export const HERO_TECH_ICONS = [
  { name: "React.js", key: "react" },
  { name: "React Native", key: "react-native" },
  { name: "JavaScript", key: "javascript" },
  { name: "Node.js", key: "nodejs" },
  { name: "Firebase", key: "firebase" },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    index: "01",
    title: "تطوير الواجهات الأمامية",
    subtitle: "Frontend",
    items: [
      { name: "HTML5", key: "html5", note: "بنية دلالية" },
      { name: "CSS3", key: "css3", note: "تخطيط متجاوب" },
      { name: "JavaScript", key: "javascript", note: "ES6+" },
      { name: "React.js", key: "react", note: "تطبيقات تفاعلية" },
      { name: "Bootstrap", key: "bootstrap", note: "شبكات مرنة" },
      { name: "Material UI", key: "mui", note: "مكونات احترافية" },
    ],
  },
  {
    id: "mobile",
    index: "02",
    title: "تطوير تطبيقات الموبايل",
    subtitle: "Mobile Development",
    items: [
      { name: "React Native", key: "react-native", note: "Android & iOS" },
      { name: "Expo", key: "expo", note: "بناء ونشر سريع" },
    ],
  },
  {
    id: "backend",
    index: "03",
    title: "الخلفية وقواعد البيانات",
    subtitle: "Backend & Database",
    items: [
      { name: "Node.js", key: "nodejs", note: "بيئة تشغيل" },
      { name: "Express.js", key: "express", note: "واجهات برمجية" },
      { name: "MongoDB", key: "mongodb", note: "قواعد NoSQL" },
      { name: "Firebase", key: "firebase", note: "بيانات فورية" },
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "الأدوات وبيئة العمل",
    subtitle: "Tools",
    items: [
      { name: "Git & GitHub", key: "git", note: "إدارة الإصدارات" },
      { name: "VS Code", key: "vscode", note: "محرر التطوير" },
      { name: "Netlify", key: "netlify", note: "نشر الواجهات" },
      { name: "Vercel", key: "vercel", note: "استضافة سحابية" },
      { name: "Railway", key: "railway", note: "نشر الخوادم" },
      {
        name: "أدوات التطوير بالذكاء الاصطناعي",
        key: "ai",
        note: "تسريع الإنتاجية",
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: "oil-institutes-guide",
    index: "01",
    title: "دليل معاهد النفط",
    englishSubtitle: "Oil Institutes Guide",
    category: "mobile",
    categoryLabel: "تطبيق موبايل",
    year: "2026",
    shortDescription:
      "تطبيق موبايل متعدد المنصات مطور بـ React Native و Expo لخدمة طلبة المعاهد النفطية في العراق بالمصادر التعليمية والمصطلحات والامتحانات.",
    overview:
      "منصة تعليمية شاملة مصممة خصيصاً لطلبة المعاهد النفطية في العراق، توفر وصولاً منظماً وسريعاً للمناهج الدراسية، وقاموساً للمصطلحات النفطية، ونماذج الامتحانات، والمعلومات الإرشادية المهمة ضمن واجهة هادئة وسهلة التصفح على الهاتف.",
    highlights: [
      "يعمل على نظام Android بكفاءة عالية.",
      "تنظيم واضح للأقسام التعليمية والمصطلحات النفطية والنماذج الامتحانية.",
      "تجربة قراءة مريحة وسريعة مع مراعاة الاستخدام اليومي للطلبة.",
      "بنية مرنة تسهّل إضافة موارد ومواد دراسية جديدة باستمرار.",
    ],
    technologies: ["React Native", "Expo", "JavaScript"],
    // يمكنك استبدال مسار الصورة بلقطة شاشة فعلية لاحقاً
    image: "/src/assets/images/oilguide.webp",
    imageAlt: "عرض تطبيقي لمشروع دليل معاهد النفط على هاتفين ذكيين",
    githubUrl: "https://github.com/zaid-altai/oil-institutes-guide",
    featured: true,
  },
  {
    id: "clinic-management-system",
    index: "02",
    title: "نظام إدارة العيادات وحجز المواعيد",
    englishSubtitle: "Clinic Management & Booking System",
    category: "dashboard",
    categoryLabel: "موقع ويب لعيادة طبية",
    year: "2025",
    shortDescription:
      "موقع عيادة عصري ولوحة تحكم إدارية متكاملة مبنية بـ React و Material UI و Firebase Realtime Database لحجز المواعيد وإدارتها.",
    overview:
      "حل رقمي متكامل يربط بين واجهة سهلة للمرضى لحجز مواعيدهم، ولوحة إدارة احترافية تتيح للطاقم الطبي متابعة جدول المواعيد، وتحديث حالات الحضور، وتنظيم البيانات لحظياً عبر Firebase Realtime Database.",
    highlights: [
      "مزامنة فورية للحجوزات والمواعيد باستخدام Firebase Realtime Database.",
      "لوحة تحكم منظمة مبنية بمكونات Material UI متجاوبة مع مختلف الشاشات.",
      "تقسيم واضح لقوائم المرضى وجداول الدوام وحالات المواعيد.",
      "واجهة استخدام هادئة تقلل الجهد الإداري اليومي وتسرّع العمل.",
    ],
    technologies: ["React.js", "Material UI", "Firebase"],
    image: "/src/assets/images/clinic.webp",
    imageAlt:
      "لقطة شاشة للوحة تحكم نظام إدارة العيادات وحجز المواعيد على حاسوب محمول",
    githubUrl: "https://github.com/zaid-altai/medical-clinic-website",
  },
  {
    id: "restaurant-digital-menu",
    index: "03",
    title: "القائمة الرقمية للمطاعم والكافيهات",
    englishSubtitle: "Restaurant & Cafe Digital Menu",
    category: "dashboard",
    categoryLabel: "نظام ويب ولوحة إدارة",
    year: "2026",
    shortDescription:
      "حل متكامل لقائمة طعام رقمية مع لوحة تحكم إدارية مبنية بـ React لتمكين المطاعم والكافيهات من إدارة الأصناف وعرضها بأناقة.",
    overview:
      "منصة عرض وإدارة مرنة للقوائم الرقمية مصممة لتمنح المطاعم والكافيهات حضوراً بصرياً أنيقاً على الهواتف والأجهزة اللوحية، مع لوحة تحكم عملية لتعديل الأسعار والأصناف والتصنيفات وإظهار المنتجات بأفضل صورة.",
    highlights: [
      "عرض بصري أنيق للأصناف والمشروبات مهيأ للشاشات اللمسية والهواتف.",
      "لوحة تحكم إدارية سهلة لتحديث القوائم وإضافة المنتجات وتعديل الأسعار.",
      "تصنيف سلس للمأكولات والمشروبات يسرّع عملية التصفح للزبائن.",
      "أداء سريع وتصميم متجاوب يحافظ على وضوح الصور والتفاصيل.",
    ],
    technologies: ["React.js", "CSS3", "JavaScript"],
    image: "/src/assets/images/menue.webp",
    imageAlt: "عرض القائمة الرقمية للمطاعم والكافيهات على جهاز لوحي وهاتف ذكي",
    githubUrl: "https://github.com/zaid-altai/erbil-restaurant-coffee",
  },
  {
    id: "ecommerce-interface",
    index: "04",
    title: "متجر إلكتروني",
    englishSubtitle: "E-Commerce Product Interface",
    category: "web",
    categoryLabel: "تطبيق ويب",
    year: "2026",
    shortDescription:
      "واجهة متجر إلكتروني متجاوبة مبنية بـ React تركز على العرض العصري للمنتجات وتجربة تصفح وشراء سلسة ومريحة.",
    overview:
      "تجربة تسوق أمامية هادئة تبرز جمال المنتجات عبر مساحات بيضاء مدروسة وشبكة عرض غير متماثلة، مع تركيز كبير على سرعة الاستجابة، ووضوح تفاصيل المنتج، وسهولة التنقل بين الأقسام على مختلف الأجهزة.",
    highlights: [
      "تصميم متجاوب بالكامل يمنح تجربة عرض متسقة على الحاسوب والجوال.",
      "تركيز تحريري على إبراز صور المنتجات وتفاصيلها الأساسية بوضوح.",
      "تنظيم منطقي للمكونات القابلة لإعادة الاستخدام في React.",
      "تفاعلات خفيفة ومدروسة تحسّن تجربة المستخدم دون تشتيت.",
    ],
    technologies: ["React.js","javaScript", "HTML5", "CSS3"],
    image: "/src/assets/images/library.webp",
    imageAlt: "لقطة لواجهة المتجر الإلكتروني على شاشة حاسوب محمول بتصميم بسيط",
    githubUrl: "https://github.com/zaid-altai/al-karam-library",
  },
  {
    id: "todo-management-app",
    index: "05",
    title: "تطبيق إدارة المخابز",
    englishSubtitle: "bakery Management system",
    category: "web",
    categoryLabel: "تطبيق ديسكتوب",
    year: "2025",
    shortDescription:
      "نظام متكامل لادارة اشتراكات المخابر يهدف الى تنظيم البيانات و تسريع العمل مع خزن محلي للبيانات",
    overview:
      "نظام متكامل لإدارة اشتراكات المخابز، يهدف إلى تنظيم بيانات المشتركين ومتابعة اشتراكاتهم وتسهيل العمليات الإدارية اليومية، مع توفير تخزين محلي للبيانات لضمان سهولة الوصول إليها واستمرارية العمل.",

    highlights: [
      "إدارة بيانات المشتركين وتنظيم سجلات الاشتراكات.",
      "متابعة الاشتراكات وتسهيل عمليات إدارتها وتحديثها.",
      "تخزين البيانات محلياً لضمان استمرار الوصول إليها دون الحاجة إلى اتصال بالإنترنت.",
      "واجهة استخدام منظمة وسهلة لتسريع العمل وتقليل الإجراءات اليدوية.",
    ],
    technologies: [
      "React.js",
      "javaScript",
      "electron.js",
      "node.js",
      "express.js",
      "mongooDb",
      "Material UI",
    ],
    image: "/src/assets/images/bakery.webp",
    imageAlt: "عرض تطبيق إدارة المخابز بتصميم بسيط على حاسوب محمول",
    githubUrl: "https://github.com/zaid-altai/makhabez-desktop-system",
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "جميع الأعمال" },
  { id: "mobile", label: "تطبيقات الموبايل" },
  { id: "dashboard", label: "لوحات التحكم والأنظمة" },
  { id: "web", label: "واجهات الويب" },
];

export const EXPERIENCE_PILLARS = [
  {
    index: "01",
    title: "تطوير تطبيقات ويب متجاوبة",
    description:
      "بناء واجهات سريعة ومرنة تتكيف بسلاسة مع مختلف أحجام الشاشات والمتصفحات الحديثة.",
  },
  {
    index: "02",
    title: "تطوير تطبيقات موبايل متعددة المنصات",
    description:
      "إنتاج تطبيقات Android و iOS متماسكة باستخدام React Native و Expo بكفاءة عالية.",
  },
  {
    index: "03",
    title: "بناء لوحات التحكم الإدارية",
    description:
      "تصميم وتنفيذ لوحات إدارة واضحة تنظّم البيانات والحجوزات والقوائم وتبسط العمل اليومي.",
  },
  {
    index: "04",
    title: "دمج Firebase وخدمات الخلفية",
    description:
      "ربط الواجهات بقواعد البيانات الفورية وواجهات برمجة التطبيقات لإنتاج أنظمة متكاملة.",
  },
  {
    index: "05",
    title: "تصميم واجهات مستخدم حديثة",
    description:
      "تطبيق مبادئ التوازن البصري والتباين والطباعة الواضحة لخلق تجارب رقمية مريحة وجذابة.",
  },
  {
    index: "06",
    title: "تطوير حلول رقمية متكاملة",
    description:
      "مرافقة المشروع من الفكرة وتخطيط الواجهة حتى التنفيذ النظيف والاختبار والنشر السحابي.",
  },
];

export const NAV_LINKS = [
  { label: "عني", href: "#about" },
  { label: "المهارات", href: "#skills" },
  { label: "المشاريع", href: "#projects" },
  { label: "الخبرة", href: "#experience" },
];
