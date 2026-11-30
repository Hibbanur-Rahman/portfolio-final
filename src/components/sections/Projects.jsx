import { useState } from "react";
import { ChevronDown, ExternalLink, Github } from "lucide-react";
import MongoDbVisulaizerImg from '@/assets/images/mongodb-visualizer-npm.jpeg';
import TripSmartImg from '@/assets/images/trip-smart.png';
import projectImg1 from '@/assets/images/projectImg-1.png';
import projectImg2 from '@/assets/images/projectImg-2.png';
import projectImg3 from '@/assets/images/projectImg-3.png';
import projectImg4 from '@/assets/images/projectImg-4.png';
import projectImg5 from '@/assets/images/projectImg-5.png';
import projectImg6 from '@/assets/images/projectImg-6.png';
import projectImg7 from '@/assets/images/projectImg-7.png';
import bharatiyaCareImg from '@/assets/images/bharatiyacare.png';
import steppingCloudImg from '@/assets/images/stepping-cloud.png';
import mmchImg from '@/assets/images/mmch.png';
import minpsImg from '@/assets/images/minps.png';
import kmcImg from '@/assets/images/kmc.png';
import milliTrustImg from '@/assets/images/millitrust.png';
import instiErpImg from '@/assets/images/instierp.png';
import VertevImg from '@/assets/images/vertev.png';
const ProjectsSection = () => {
  const projects = [
    {
      title: "InstiERP: School ERP Platform",
      description:
        "A cloud-based, multi-tenant school management and ERP platform that connects administrators, teachers, students, and parents in one digital ecosystem across web and mobile, simplifying academic, administrative, and financial operations.",
      image: instiErpImg,
      link: "https://instierp.in/",
      github: "#",
      featured: true,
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
      title: "Bharatiya Care: Healthcare & Pharmacy Platform",
      description:
        "A healthcare subscription platform connecting consumers with partner pharmacies, with an admin dashboard to manage users, pharmacies, medicines, subscription plans, billing, and transactions.",
      image: bharatiyaCareImg,
      link: "https://bharatiyacare.com/",
      github: "#",
      featured: true,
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
      title: "Stepping Cloud: Corporate Website",
      description:
        "A corporate website for Stepping Cloud, an SAP SuccessFactors Gold Partner and HR technology consultancy, showcasing its services, HR solutions, product innovations, client reviews, and global offices.",
      image: steppingCloudImg,
      link: "https://steppingcloud.com/",
      github: "#",
      featured: true,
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
      title: "Madhubani Medical College & Hospital",
      description:
        "Official website for an NMC-recognised medical college and hospital in Bihar, with a custom CMS for managing content and third-party integration for admission enquiries and management data.",
      image: mmchImg,
      link: "https://mmcworld.org/",
      github: "#",
      featured: true,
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
      title: "MINPS: Institute of Nursing & Paramedical Sciences",
      description:
        "Website for Madhubani Institute of Nursing & Paramedical Sciences, with a CMS for notices and content, and third-party integration for admission enquiries and management data.",
      image: minpsImg,
      link: "https://minps.org/",
      github: "#",
      featured: true,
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
      title: "Kashmir Medical College",
      description:
        "Official website for Kashmir Medical College, with a custom CMS for managing content and third-party integration for enquiries and management data.",
      image: kmcImg,
      link: "https://www.kmckashmir.com/",
      github: "#",
      featured: true,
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
      title: "Milli Trust: Group of Institutions",
      description:
        "Website for Milli Trust, a group of education and healthcare institutions, with a CMS for content management and third-party integration for enquiries and management data.",
      image: milliTrustImg,
      link: "https://millitrust.org/",
      github: "#",
      featured: true,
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
      title: "VertEV: EV Rental Platform",
      description:
        "A full-stack EV rental platform with admin dashboard (Next.js), consumer mobile app (React Native), and a scalable Node.js backend handling users, vehicles, rentals, and payments.",
      image: VertevImg,
      link: "https://vertev.in/",
      github: "#",
      featured: true,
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
      title: "Turant Logistics: Complete Logistics System",
      description:
        "A comprehensive logistics platform with consumer app, rider app, and admin dashboard. Built with React Native, Next.js, and Node.js microservices architecture featuring real-time tracking and queue management.",
      image: projectImg6,
      link: "https://play.google.com/store/apps/details?id=com.turantlogistics_rahman",
      github: "#",
      featured: true,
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
      title: "Spirit HRMS: ERP System",
      description:
        "A feature-rich ERP system for human resource management with comprehensive modules for attendance, leave, salary, expenses, and project management with Gantt view.",
      image: projectImg5,
      link: "https://spirit-hrms.mithilastack.com",
      github: "#",
      featured: true,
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
      title: "Maithili Books: E-commerce Platform",
      description:
        "A full-stack e-commerce web application for book sales with user authentication, shopping cart, and comprehensive order management system.",
      image: projectImg7,
      link: "https://gyanchangera.in",
      github: "#",
      featured: true,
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
      title: " Hotel-Booking",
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
      title: "Humzabaan:E-learning for Urdu",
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

  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <div><p className="eyebrow">Portfolio</p><h2 id="projects-title">Selected work<span>.</span></h2></div>
        <p>Websites, mobile apps, and tools I’ve built for schools, businesses, and developers.</p>
      </div>
      <div className="project-grid" id="project-list">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-media">
              <img src={project.image} alt={`${project.title.trim()} screenshot`} loading="lazy" decoding="async" />
            </div>
            <div className="project-content">
              <h3>{project.title.trim()}</h3>
              <p>{project.description}</p>
              <div className="chips">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <details>
                <summary>Project features <ChevronDown size={15} /></summary>
                <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </details>
              <div className="action-row">
                {project.link && project.link !== "#" && <a className="site-button" href={project.link} target="_blank" rel="noreferrer"><ExternalLink size={15} /> View project</a>}
                {project.github && project.github !== "#" && <a className="site-button" href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="project-more">
        <button className="site-button" aria-expanded={showAll} aria-controls="project-list" onClick={() => {
          setShowAll(!showAll);
          if (showAll) document.getElementById("projects-title").scrollIntoView({ block: "start" });
        }}>{showAll ? "Show selected work" : `View all ${projects.length} projects`}</button>
      </div>
    </section>
  );
};

export default ProjectsSection;
