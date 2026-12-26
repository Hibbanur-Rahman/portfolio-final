import khatSendImg from '@/assets/images/khatsend.png';
import chashmartzImg from '@/assets/project-previews/chashmartz.png';
import chashmartzAdminImg from '@/assets/project-previews/chashmartz-admin.png';
import growMoreSafetyImg from '@/assets/project-previews/grow-more-safety.png';
import leadAiImg from '@/assets/project-previews/leadai.png';
import MongoDbVisulaizerImg from '@/assets/project-previews/mongodb-visualizer-npm.webp';
import TripSmartImg from '@/assets/project-previews/trip-smart.webp';
import projectImg1 from '@/assets/project-previews/projectImg-1.webp';
import projectImg2 from '@/assets/project-previews/projectImg-2.webp';
import projectImg3 from '@/assets/project-previews/projectImg-3.webp';
import projectImg4 from '@/assets/project-previews/projectImg-4.webp';
import projectImg5 from '@/assets/project-previews/projectImg-5.webp';
import projectImg6 from '@/assets/project-previews/projectImg-6.webp';
import projectImg7 from '@/assets/project-previews/projectImg-7.webp';
import bharatiyaCareImg from '@/assets/project-previews/bharatiyacare.webp';
import steppingCloudImg from '@/assets/project-previews/stepping-cloud.webp';
import mmchImg from '@/assets/project-previews/mmch.webp';
import minpsImg from '@/assets/project-previews/minps.webp';
import kmcImg from '@/assets/project-previews/kmc.webp';
import milliTrustImg from '@/assets/project-previews/millitrust.webp';
import instiErpImg from '@/assets/project-previews/instierp.webp';
import VertevImg from '@/assets/project-previews/vertev.webp';
export const projects = [
  {
    slug: "khatsend",
    categories: ["Dev tools", "Web apps"],
    title: "KhatSend: Transactional Email Infrastructure",
    description:
      "I built KhatSend so developers can send email from their own domains and trace each message from submission to delivery. A shared dashboard tracks messages sent through the REST API, Node.js SDK and SMTP.",
    image: khatSendImg,
    imageAlt: "KhatSend homepage introducing custom-domain email and developer integrations",
    link: "https://www.khatsend.in/",
    features: [
      "Built a domain setup flow that generates DKIM keys, configures a bounce subdomain and checks DNS records for DKIM, SPF and DMARC. Once verified, a domain can send from any address without separate sender registration.",
      "Unified REST and SMTP submissions in one delivery pipeline. The typed Node.js SDK returns structured errors, respects Retry-After headers and reuses idempotency keys to prevent duplicate sends during retries.",
      "Added reusable templates with variable substitution, batch requests for up to 100 emails and scheduled sends that developers can cancel before dispatch.",
      "Built a delivery log with a timeline for each recipient, HTML previews and raw message headers so developers can investigate failed deliveries.",
      "Signed webhook events with HMAC and added automatic retries over 24 hours. Developers can inspect individual attempts and replay events from the dashboard.",
      "Implemented test keys that simulate bounces and complaints without delivering email. In live mode, the platform automatically suppresses addresses after hard bounces or complaints.",
      "Separated API key permissions and SMTP credentials from team access, with distinct owner, admin, developer and viewer roles.",
    ],
    technologies: ["REST API", "Node.js", "SMTP", "TypeScript", "DNS", "DKIM", "SPF", "DMARC", "HMAC", "Webhooks", "RBAC"],
  },
  {
    slug: "chashmartz",
    categories: ["Web apps", "Websites"],
    title: "Chashmartz: Eyewear E-Commerce Platform",
    description:
      "I built the customer storefront and admin dashboard for Chashmartz. Shoppers can find frames and choose lenses at checkout, while staff track prescriptions, stock, orders and returns.",
    image: chashmartzImg,
    imageAlt: "Chashmartz storefront with eyewear categories and collections for men, women and kids",
    adminImage: chashmartzAdminImg,
    adminImageAlt: "Chashmartz admin dashboard showing orders, payments, inventory and lens availability",
    link: "https://www.chashmartz.com/",
    features: [
      "Built the storefront in Next.js with product search, category navigation and collections for men, women and kids across eyeglasses, sunglasses and contact lenses.",
      "Connected wishlists and the shopping cart to a checkout flow where customers select lenses for their frames. The admin dashboard flags orders awaiting a prescription.",
      "Built catalog tools for managing categories, publishing draft products and configuring which lens options appear at checkout.",
      "Tracked inventory by SKU, including stock movements, low-stock alerts, sold-out items and the retail value of stock on hand.",
      "Created an order management workflow for reviewing purchases, tracking fulfillment, handling returns and checking payment and refund status.",
      "Built sales reports showing revenue, average order value and bestsellers alongside 30-day payment totals and recent transaction failures.",
    ],
    technologies: ["Next.js", "Node.js", "Express.js", "shadcn/ui", "TypeScript", "MongoDB"],
  },
  {
    slug: "grow-more-safety",
    categories: ["Web apps", "Websites"],
    title: "Grow More Safety Institute: Safety Training LMS",
    description:
      "I built a learning management system for NEBOSH, IOSH and other safety courses. Students can request enrollment, attend trainer-led classes, take exams and access their certificates in one place.",
    image: growMoreSafetyImg,
    link: "https://www.growmoresafety.com/",
    features: [
      "I built the student, trainer and admin interfaces with React.js and developed the API with Node.js and Express.js.",
      "I used MongoDB to store course, enrollment and assessment records and Cloudinary to upload, organize and deliver course assets.",
      "Students browse courses and submit enrollment requests. Administrators review and approve each request before the student joins a class.",
      "Administrators manage courses, batches, trainers and students from a dashboard that tracks enrollment and course completion.",
      "Trainers teach classes and assign quizzes to check students’ understanding throughout the course.",
      "Students complete assessments, practice with mock tests and check exam dates before taking their exams.",
      "Students can access their course certificates, and visitors can verify certificates on the public website.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
  },
  {
    slug: "leadai",
    categories: ["Web apps", "Websites"],
    title: "LeadAI – AI-Powered Lead Management & Sales Automation CRM",
    description:
      "I built LeadAI for Slikk AI to help sales teams capture leads, score opportunities and follow up by email or SMS. AI agents handle routine conversations and bring in a teammate when needed.",
    image: leadAiImg,
    imageAlt: "Slikk AI agent controls for website chat, lead qualification, chat summaries and follow-ups",
    link: "https://service.slikk.ai",
    dashboard: "https://os.slikk.ai",
    features: [
      "Built the marketing site and sales dashboard with Next.js 16, React 19, Tailwind CSS and shadcn/ui, backed by an Express API written in TypeScript.",
      "Created a shared interface for Claude, OpenAI, Gemini and Ollama with tool calling, per-workspace settings and token tracking for billing.",
      "Developed agents that qualify and score leads, recommend next steps and hand conversations to a person when a lead needs help.",
      "Built Business Brain, a retrieval-augmented generation (RAG) system that splits PDF, DOCX and XLSX files into chunks, embeds them and retrieves relevant passages with MongoDB Vector Search. It flags questions the documents leave unanswered.",
      "Combined Twilio SMS and two-way SendGrid email in a live inbox using Socket.IO. Added Google Calendar booking and Firebase push notifications.",
      "Built a MongoDB job queue that recovers after crashes using atomic claims, heartbeat locks and retries with exponential backoff for follow-ups and AI tasks.",
      "Protected the API with JWT authentication, role-based access control, workspace isolation and rate limiting.",
    ],
    technologies: [
      "Next.js", "Node.js", "TypeScript", "MongoDB", "React", "Express.js",
      "Tailwind CSS", "shadcn/ui", "RAG", "MongoDB Vector Search", "Claude",
      "OpenAI", "Gemini", "Ollama", "Socket.IO", "Twilio", "SendGrid", "Google Calendar", "Firebase",
    ],
  },
  {
    slug: "instierp",
    categories: ["Web apps", "Mobile"],
    title: "InstiERP: School ERP Platform",
    description:
      "A cloud-based, multi-tenant school management and ERP platform that connects administrators, teachers, students, and parents in one digital ecosystem across web and mobile, simplifying academic, administrative, and financial operations.",
    image: instiErpImg,
    link: "https://instierp.in/",
    features: [
      "Multi-tenant architecture with dedicated school portals and role-based access control.",
      "Student admission, teacher and staff management, attendance, timetables, homework, exams, and results.",
      "Fee collection with flexible fee structures, academic year and term configuration, and financial reports.",
      "Parent and student portals, library and transport management, and reports and analytics.",
    ],
    technologies: [
      "Next.js",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Multi-tenant SaaS",
      "RBAC",
    ],
  },
  {
    slug: "bharatiya-care",
    categories: ["Web apps"],
    title: "Bharatiya Care: Healthcare & Pharmacy Platform",
    description:
      "A healthcare subscription platform connecting consumers with partner pharmacies, with an admin dashboard to manage users, pharmacies, medicines, subscription plans, billing, and transactions.",
    image: bharatiyaCareImg,
    link: "https://bharatiyacare.com/",
    features: [
      "Admin dashboard with live stats for consumers, partner pharmacies, medicine inventory, and active subscriptions.",
      "Subscription plan management with billing, transaction history, and refund handling.",
      "Pharmacy onboarding and transaction tracking between the platform and partner pharmacies.",
      "User management with activity logs and role-based access for admins.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
  },
  {
    slug: "stepping-cloud",
    categories: ["Websites"],
    title: "Stepping Cloud: Corporate Website",
    description:
      "A corporate website for Stepping Cloud, an SAP SuccessFactors Gold Partner and HR technology consultancy, showcasing its services, HR solutions, product innovations, client reviews, and global offices.",
    image: steppingCloudImg,
    link: "https://steppingcloud.com/",
    features: [
      "Responsive, animated landing page with hero carousel, key stats, and client logo showcase.",
      "Dedicated sections for HR services, SAP SuccessFactors solutions, and in-house products.",
      "Multi-level navigation menus for services, solutions, products, company, and resources.",
      "Client testimonials, news and awards, and contact details for offices in multiple countries.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Design",
      "SEO",
    ],
  },
  {
    slug: "madhubani-medical-college",
    categories: ["Websites"],
    title: "Madhubani Medical College & Hospital",
    description:
      "Official website for an NMC-recognised medical college and hospital in Bihar, with a custom CMS for managing content and third-party integration for admission enquiries and management data.",
    image: mmchImg,
    link: "https://mmcworld.org/",
    features: [
      "Developed the full website covering academics, hospitals, faculty, admissions, gallery, careers, and student sections.",
      "Built and manage a CMS for notice board, news, faculty, gallery, and page content updates.",
      "Integrated a third-party service to forward admission enquiries and management data automatically.",
      "Login portal and dynamic notice board for students and staff.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CMS",
      "Third-party API Integration",
    ],
  },
  {
    slug: "minps",
    categories: ["Websites"],
    title: "MINPS: Institute of Nursing & Paramedical Sciences",
    description:
      "Website for Madhubani Institute of Nursing & Paramedical Sciences, with a CMS for notices and content, and third-party integration for admission enquiries and management data.",
    image: minpsImg,
    link: "https://minps.org/",
    features: [
      "Developed the website covering academics, parent hospital, manpower, placements, students, and careers.",
      "CMS-driven notice board with new and recent notices, image sliders, and page content.",
      "Integrated a third-party service to send admission enquiries and management data.",
      "Admission-open call-to-action and enquiry flow for prospective students.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CMS",
      "Third-party API Integration",
    ],
  },
  {
    slug: "kashmir-medical-college",
    categories: ["Websites"],
    title: "Kashmir Medical College",
    description:
      "Official website for Kashmir Medical College, with a custom CMS for managing content and third-party integration for enquiries and management data.",
    image: kmcImg,
    link: "https://www.kmckashmir.com/",
    features: [
      "Developed the website with sections for academics, hospitals, faculty, admissions, students, gallery, and careers.",
      "CMS for managing pages, faculty, gallery, notices, and other college content.",
      "Integrated a third-party service to forward enquiries and management data.",
      "Responsive design with multi-level navigation menus.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CMS",
      "Third-party API Integration",
    ],
  },
  {
    slug: "milli-trust",
    categories: ["Websites"],
    title: "Milli Trust: Group of Institutions",
    description:
      "Website for Milli Trust, a group of education and healthcare institutions, with a CMS for content management and third-party integration for enquiries and management data.",
    image: milliTrustImg,
    link: "https://millitrust.org/",
    features: [
      "Developed the trust website covering its mission, programmes, institutions, gallery, and contact.",
      "CMS for managing institutions, programmes, gallery, and page content.",
      "Integrated a third-party service to forward enquiries and management data.",
      "Modern responsive UI with image carousel and impact stats.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CMS",
      "Third-party API Integration",
    ],
  },
  {
    slug: "vertev",
    categories: ["Web apps", "Mobile"],
    title: "VertEV: EV Rental Platform",
    description:
      "A full-stack EV rental platform with admin dashboard (Next.js), consumer mobile app (React Native), and a scalable Node.js backend handling users, vehicles, rentals, and payments.",
    image: VertevImg,
    link: "https://vertev.in/",
    features: [
      "Admin dashboard to manage vehicles, hubs, batteries, rentals, users, payments, maintenance, and system logs.",
      "Consumer mobile app with KYC verification, vehicle booking requests, and rental lifecycle management.",
      "Integrated Juspay (HDFC merchant) payment gateway and built automated cron jobs for daily rental deductions.",
      "Implemented real-time notifications for booking updates, approvals, and rental activities.",
    ],
    technologies: [
      "Next.js",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Juspay",
      "Firebase",
    ],
  },
  {
    slug: "turant-logistics",
    categories: ["Mobile", "Web apps"],
    title: "Turant Logistics: Complete Logistics System",
    description:
      "A comprehensive logistics platform with consumer app, rider app, and admin dashboard. Built with React Native, Next.js, and Node.js microservices architecture featuring real-time tracking and queue management.",
    image: projectImg6,
    link: "https://play.google.com/store/apps/details?id=com.turantlogistics_rahman",
    features: [
      "Built mobile apps using React Native and web/admin panel using Next.js.",
      "Implemented real-time ride tracking and request handling via Socket.io.",
      "Queue management using RabbitMQ for efficient request processing.",
      "Integrated Cashfree for payments and Firebase for push notifications.",
    ],
    technologies: [
      "React Native",
      "Next.js",
      "Node.js",
      "Microservices",
      "Socket.io",
      "RabbitMQ",
      "Firebase",
      "Cashfree",
    ],
  },
  {
    slug: "spirit-hrms",
    categories: ["Web apps"],
    title: "Spirit HRMS: ERP System",
    description:
      "A feature-rich ERP system for human resource management with comprehensive modules for attendance, leave, salary, expenses, and project management with Gantt view.",
    image: projectImg5,
    link: "https://spirit-hrms.mithilastack.com",
    features: [
      "Attendance tracking with live location verification.",
      "Complete leave and employee management system.",
      "Salary, expense & invoice tracking with detailed reports.",
      "Internal/client project management with interactive Gantt view.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gantt Chart",
      "Geolocation API",
    ],
  },
  {
    slug: "maithili-books",
    categories: ["Web apps"],
    title: "Maithili Books: E-commerce Platform",
    description:
      "A full-stack e-commerce web application for book sales with user authentication, shopping cart, and comprehensive order management system.",
    image: projectImg7,
    link: "https://gyanchangera.in",
    features: [
      "Complete book listing and catalog management system.",
      "Secure user authentication and authorization.",
      "Shopping cart functionality with order tracking.",
      "Admin dashboard at admin.gyanchangera.in for management.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Responsive Design",
    ],
  },
  {
    slug: "nextgenedu",
    categories: ["Web apps"],
    title: "NextGenEdu: e-learning platform",
    description:
      "A fully functional, full stack (MERN) e-learning platform web application aimed at enhancing personalized, accessible, and engaging online education for diverse and underserved learners.",
    image: projectImg1,
    link: "https://next-gen-edu-frontend.vercel.app/",
    github: "https://github.com/Hibbanur-Rahman/NextGenEdu-frontend",
    features: [
      "Implemented login authentication and JWT token storage using localStorage. State management using Redux.",
      "Used SCSS and Bootstrap for enhanced styles.",
      "Utilized SMTP for mail service and Multer library for uploading images.",
      "Data is stored in MongoDB Atlas and backend deployed on AWS EC2.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "SCSS",
      "Bootstrap",
      "JWT",
      "AWS EC2",
    ],
  },
  {
    slug: "farmonhand",
    categories: ["Websites"],
    title: "FarmOnHand: E-commerce",
    description:
      "A fully functional, full stack e-commerce web application for farmers using MERN stack.",
    image: projectImg2,
    link: "https://hibbanur-rahman.github.io/FarmOnHand/",
    github: "https://github.com/Hibbanur-Rahman/FarmOnHand",
    features: [
      "Implemented login authentication and JWT token storage using localStorage.",
      "Used SCSS and Bootstrap for enhanced styles.",
      "Utilized Multer library for uploading images and SMTP for mail service.",
      "Data is stored in MongoDB Atlas and backend deployed on AWS EC2.",
      "Added item to cart and checkout with test payment using Stripe.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SCSS",
      "Bootstrap",
      "JWT",
      "AWS EC2",
      "Stripe",
    ],
  },
  {
    slug: "hotel-booking",
    categories: ["Websites"],
    title: "Hotel Booking",
    description:
      "A fully functional, full stack hotel booking web application using MERN stack.",
    image: projectImg3,
    link: "https://hibbanur-rahman.github.io/hotel-booking-react/",
    github: "https://github.com/Hibbanur-Rahman/hotel-booking-react",
    features: [
      "Implemented login authentication and JWT token storage using localStorage.",
      "Used SCSS and Bootstrap for enhanced styles.",
      "Utilized Multer library for uploading images and SMTP for mail service.",
      "Data is stored in MongoDB Atlas and backend deployed on AWS EC2.",
      "Added item to cart and checkout with test payment using Stripe.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SCSS",
      "Bootstrap",
      "JWT",
      "AWS EC2",
      "Stripe",
    ],
  },
  {
    slug: "tripsmart",
    categories: ["Mobile"],
    title: "TripSmart: Smart Tourism App",
    description:
      "A mobile app to help tourists find destinations, plan trips, and navigate efficiently with real-time features and map integration.",
    image: TripSmartImg,
    link: "https://github.com/Hibbanur-Rahman/TripSmart-app",
    github: "https://github.com/Hibbanur-Rahman/tripsmart",
    features: [
      "Developed a mobile app to help tourists find destinations and plan trips.",
      "Implemented real-time features and map integration using location APIs.",
      "Efficient navigation with route planning and destination discovery.",
    ],
    technologies: [
      "React Native",
      "MongoDB",
      "Express.js",
      "Node.js",
      "Location APIs",
    ],
  },
  {
    slug: "mongodb-models-visualizer",
    categories: ["Dev tools"],
    title: "MongoDB Models Visualizer (NPM Package)",
    description:
      "An open-source NPM package that automatically visualizes MongoDB/Mongoose schema relationships, generating visual diagrams to help developers analyze complex database architectures.",
    image: MongoDbVisulaizerImg,
    link: "https://www.npmjs.com/package/mongodb-models-visualizer",
    github: "https://github.com/Hibbanur-Rahman",
    features: [
      "Automatically generates visual diagrams of MongoDB/Mongoose model relationships.",
      "Designed to integrate easily into Node.js and Express applications.",
      "Published as an open-source package on NPM for community use.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "NPM",
      "MERN Stack",
    ],
  },
  {
    slug: "humzabaan",
    categories: ["Web apps"],
    title: "Humzabaan: E-learning for Urdu",
    description:
      " This website, developed with ReactJS, is called Hamzabaan. It is designed for students learning Urdu through this app. Additionally, parents can monitor and guide their children's progress based on their performance.",
    image: projectImg4,
    link: "https://humzabaan.com/",
    github: "https://github.com/Hibbanur-Rahman/humzabaan-vercel",
    features: [
      "Implemented login authentication and JWT token storage using localStorage.",
      "Used SCSS and Bootstrap for enhanced styles.",
      "Utilized Multer library for uploading images and SMTP for mail service.",
      "Data is stored in MongoDB Atlas and backend deployed on AWS EC2.",
      "CMS for website content"
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SCSS",
      "Bootstrap",
      "JWT",
      "AWS EC2",
    ],
  },
];
