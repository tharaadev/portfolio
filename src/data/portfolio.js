
export const profile = {
  name: "Tharaa Ibrahem",
  role: "Mid-Level Flutter Developer",
  email: "tharaaibrahem@gmail.com".replace(" ", ""),
  location: "Tartous, Syria",
  portrait: "/images/t.png",
  intro:
    "Flutter Developer with 2 years of professional and project-based experience building scalable cross-platform mobile applications. Passionate about clean architecture, efficient state management, and creating smooth, user-focused mobile experiences using Flutter and Dart.",
};

export const stats = [
  { value: "2+", label: "Years of Flutter Experience" },
  { value: "4+", label: "Mobile App Projects" },
  { value: "Clean", label: "Architecture & Code" },
  { value: "Flutter", label: "Cross-Platform Development" },
];

const gallery = (id, count = 4) =>
  Array.from({ length: count }, (_, i) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85${i ? `&sig=${i + 1}` : ""}`
  );

export const projects = [
  {
    id: "wedding-booking",
    number: "01",
    name: "Wedding Booking App",
    category: "Booking · Cross-Platform Mobile App",
  description:
  "A cross-platform wedding planning and booking application that helps users explore and book hotels, wedding halls, floral arrangements, wedding attire, sweets, and invitation cards. The application brings multiple wedding services together in one place, making it easier for users to plan and organize their special day.",
    technologies: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "Cubit",
      "Pagination",
      "REST APIs",
    ],
    images: [
         { src: "/images/project_1/p1.jpg", alt: "Strata app dashboard" },
      { src: "/images/project_1/p2.jpg", alt: "Portfolio analytics screen" },
      { src: "/images/project_1/p3.jpg", alt: "Wallet screen" },
      { src: "/images/project_1/p4.jpg", alt: "Biometric confirmation screen" },
       { src: "/images/project_1/p5.jpg", alt: "Biometric confirmation screen" },
        { src: "/images/project_1/p6.jpg", alt: "Biometric confirmation screen" },
         { src: "/images/project_1/p7.jpg", alt: "Biometric confirmation screen" },
          { src: "/images/project_1/p8.jpg", alt: "Biometric confirmation screen" },
           { src: "/images/project_1/p9.jpg", alt: "Biometric confirmation screen" },
            { src: "/images/project_1/p10.jpg", alt: "Biometric confirmation screen" },
             { src: "/images/project_1/p11.jpg", alt: "Biometric confirmation screen" },
              { src: "/images/project_1/p12.jpg", alt: "Biometric confirmation screen" },
    ],
    // links: { demo: "#", appStore: "#", github: "#" },
  },
{
  id: "food-app",
  number: "02",
  name: "Food Ordering App",
  category: "Food & Beverage · E-Commerce Mobile App",
  description:
    "A food ordering and e-commerce mobile application that allows users to browse a variety of fast-food meals, view product details and prices, add items to their shopping cart, and complete purchases through a seamless checkout and payment process. Designed to provide a simple and convenient food ordering experience.",
  technologies: [
    "Flutter",
    "Dart",
    "REST APIs",
    "State Management",
    "E-Commerce",
  ],
  images: [
    { src: "/images/project_2/p1.jpg", alt: "Food app home screen" },
    { src: "/images/project_2/p2.jpg", alt: "Fast food menu" },
    { src: "/images/project_2/p3.jpg", alt: "Meal details and pricing" },
    { src: "/images/project_2/p4.jpg", alt: "Shopping cart" },
    { src: "/images/project_2/p5.jpg", alt: "Checkout screen" },
    { src: "/images/project_2/p6.jpg", alt: "Payment screen" },
    { src: "/images/project_2/p7.jpg", alt: "Food ordering interface" },
  ],
},

{
  id: "doyouni",
  number: "03",
  name: "Doyouni – Accounting App",
  category: "Finance · Personal Debt Management",
  description:
    "A personal finance and debt management mobile application that helps users track money they owe and money owed to them. The app provides organized debt records, payment tracking, due date reminders, and transaction history, allowing users to monitor their financial obligations and manage their balances more effectively.",
  technologies: [
    "Flutter",
    "Dart",
    "State Management",
    "Local Storage",
  ],
  images: [
    { src: "/images/project_3/p1.jpg", alt: "Doyouni home dashboard" },
    { src: "/images/project_3/p2.jpg", alt: "Debt management screen" },
    { src: "/images/project_3/p3.jpg", alt: "Payment tracking screen" },
    { src: "/images/project_3/p4.jpg", alt: "Transaction history" },
    { src: "/images/project_3/p5.jpg", alt: "Financial summary screen" },
  ],
  links: { demo: "#", appStore: "#", github: "#" },
}
,

{
  id: "ecommerce-app",
  number: "04",
  name: "E-Commerce Mobile Application",
  category: "E-Commerce · Cross-Platform Mobile App",
  description:
    "A cross-platform e-commerce mobile application built with Flutter, featuring user authentication, cloud-based data management, and push notifications. Implemented offline data persistence using SQLite, real-time price updates through WebSockets, and native Android security checks using Kotlin and MethodChannel to detect rooted devices before payment operations.",
  technologies: [
    "Flutter",
    "Dart",
    "GetX",
    "Firebase Authentication",
    "Cloud Firestore",
    "Firebase Cloud Messaging",
    "SQLite",
    "WebSocket",
    "Kotlin",
    "MethodChannel",
  ],
  images: [
    { src: "/images/picture/p0.png", alt: "E-commerce app home screen" },
    { src: "/images/picture/p1.png", alt: "Product listing screen" },
    { src: "/images/picture/p2.png", alt: "Product details screen" },
    { src: "/images/picture/p3.png", alt: "Shopping cart screen" },
    { src: "/images/picture/p4.png", alt: "Checkout screen" },
    { src: "/images/picture/p5.png", alt: "User authentication screen" },
    { src: "/images/picture/p6.png", alt: "User profile screen" },
    { src: "/images/picture/p7.png", alt: "Order management screen" },
    { src: "/images/picture/p8.png", alt: "Application interface" },
    { src: "/images/picture/p9.png", alt: "Application interface" },
  ],
  links: { demo: "#", appStore: "#", github: "#" },
},

{
  id: "atelier-fashion",
  number: "05",
  name: "Atelier Fashion",
  category: "Fashion · E-Commerce · Team Project",
  description:
    "Collaborated with a development team to build a Flutter-based fashion e-commerce application. Contributed to REST API integration, server response handling, and implementing mobile application features. Used Git and GitHub for version control, code management, and team collaboration.",
  technologies: [
    "Flutter",
    "Dart",
    "REST APIs",
    "Git",
    "GitHub",
  ],
  images: [
    { src: "/images/proteam/splash.jpg", alt: "Atelier Fashion splash screen" },
    { src: "/images/proteam/signin.jpg", alt: "User sign-in screen" },
    { src: "/images/proteam/signup.jpg", alt: "User registration screen" },
    { src: "/images/proteam/profile.jpg", alt: "User profile screen" },
    { src: "/images/proteam/favorite.jpg", alt: "Favorite products screen" },
    { src: "/images/proteam/search.jpg", alt: "Fashion product search screen" },
    { src: "/images/proteam/wishlist.jpg", alt: "Wishlist screen" },
    { src: "/images/proteam/forget_password.jpg", alt: "Password recovery screen" },
    { src: "/images/proteam/order.jpg", alt: "Order management screen" },
  ],
  links: { demo: "#", appStore: "#", github: "#" },
},

];

export const skillGroups = [
  {
    title: "Flutter & Mobile Development",
    description:
      "Building responsive cross-platform mobile applications using Flutter and Dart, with reusable widgets and modern UI development techniques.",
    items: [
      "Flutter",
      "Dart",
      "Responsive UI",
      "Reusable Widgets",
      "Slivers",
    ],
  },
  {
    title: "Architecture & State Management",
    description:
      "Structuring maintainable applications with clean code principles, scalable architecture, and efficient state management.",
    items: [
      "Clean Architecture",
      "BLoC",
      "Cubit",
      "GetX",
      "Repository Pattern",
      "Dependency Injection",
      "Separation of Concerns",
    ],
  },
  {
    title: "Networking & Data Management",
    description:
      "Integrating RESTful services, handling API responses, and managing local and cloud-based application data.",
    items: [
      "Dio",
      "HTTP",
      "REST APIs",
      "JSON",
      "Firebase",
      "Cloud Firestore",
      "SQLite",
      "Hive",
      "SharedPreferences",
      "WebSockets",
    ],
  },
  {
    title: "Tools & Application Performance",
    description:
      "Using modern development tools and optimization techniques to improve application performance and development workflows.",
    items: [
      "Git",
      "GitHub",
      "Android Studio",
      "VS Code",
      "Postman",
      "GoRouter",
      "Pagination",
      "Cached Images",
      "Skeleton Loading",
    ],
  },
];



export const experience = [
  {
    period: "Nov 2025 — Apr 2026",
    role: "Flutter Developer",
    company: "Alpha Oasis",

    description:
      "Contributed to the development and improvement of a comprehensive wedding planning and booking application, supporting multiple service categories including hotels, wedding halls, floral arrangements, invitations, and bridal and groom attire.",

    highlights: [
      "Refactored the application codebase using Clean Architecture to improve maintainability and scalability.",
      "Migrated state management from setState to Cubit for more efficient application state handling.",
      "Implemented pagination to optimize data loading and reduce unnecessary network requests.",
      "Integrated booking management and real-time vendor availability features.",
      "Improved application performance and supported complex booking workflows.",
    ],

    technologies: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "Cubit",
      "REST APIs",
      "Pagination",
    ],
  },
];
