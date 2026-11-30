import { ChevronDown } from "lucide-react";
export default function Experience() {
  const experiences = [
    {
      company: "Alt-Switch Software Services",
      position: "Software Engineer",
      location: "Hyderabad",
      period: "Jan 2026 - Present",
      description: [
        "Developed a warehouse, inventory, and e-commerce management system for ICS UK LTD using Angular, NestJS, and PostgreSQL, improving operational efficiency and inventory tracking.",
        "Built the CaterChoice e-commerce platform, including a web application using Next.js and a mobile app using React Native.",
        "Designed and developed warehouse management mobile applications using React Native for real-time inventory and logistics handling.",
        "Implemented a Point of Sale (POS) system using Electron for desktop-based retail operations.",
        "Collaborated with cross-functional teams to deliver scalable, high-performance solutions across web, mobile, and desktop platforms.",
      ],
      skills: [
        "Angular",
        "NestJS",
        "PostgreSQL",
        "Next.js",
        "React Native",
        "Electron",
      ],
      current: true,
    },
    {
      company: "Mithilastack",
      position: "Full Stack Developer",
      location: "Darbhanga, Bihar",
      period: "June 2025 - Jan 2026",
      description: [
        "Developed full-stack e-commerce platform 'Maithili Books' using Next.js, Node.js, Express.js, and MongoDB with features including book listings, user authentication, cart, and order management.",
        "Built feature-rich ERP system 'Spirit HRMS' with React.js, Node.js, Express.js, and MongoDB including attendance tracking with live location, leave management, salary & expense tracking, and project management with Gantt view.",
        "Developed complete logistics system 'Turant Logistics' with consumer app, rider app, and admin dashboard using React Native, Next.js, and Node.js microservices architecture. Integrated Cashfree for payments and Firebase for push notifications.",
        "Built full-stack EV rental platform 'VertEV' with admin dashboard (Next.js), consumer mobile app (React Native), and scalable backend. Integrated Juspay payment gateway, KYC verification, and real-time notifications.",
      ],
      skills: [
        "Next.js",
        "React.js",
        "React Native",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Microservices",
        "RabbitMQ",
        "Socket.io",
        "Firebase",
        "Cashfree",
        "Juspay",
      ],
      current: false,
    },
    {
      company: "Slikk.Ai",
      position: "Full Stack Developer Intern",
      location: "Hyderabad, Telangana",
      period: "Sep 2024 - May 2025",
      description: [
        "Implemented the 'Files,' 'Task,' and 'Invite People' features in Slikk V2 and contributed to the 'Persona' and 'Gantt View' features in Slikk V1.",
        "Developed the entire frontend and integrated APIs for the Kaam365 dashboard web app using React.js.",
        "Improved functionality and performance of the Kaam365 mobile app using React Native.",
        "Collaborated across teams to enhance user experience and streamline application features.",
      ],
      skills: ["React.js", "React Native", "API Integration"],
      current: false,
    },
    {
      company: "Intment Technologies (P) Ltd",
      position: "Web Developer Intern",
      location: "Hyderabad, Telangana",
      period: "July 2024 - Aug 2024",
      description: [
        "Developed the frontend and integrated APIs for EliteSuperStar using React.js",
        "Designed a responsive UI for Let'sRead using Tailwind CSS to improve user experience.",
        "Gained expertise in modern web technologies, including React.js, Tailwind CSS, and API integration",
      ],
      skills: ["React.js", "Tailwind CSS", "API Integration"],
      current: false,
    },
    {
      company: "Meity Project MANUU",
      position: "Web Developer Intern",
      location: "Hyderabad, Telangana",
      period: "March 2024 - June 2024",
      description: [
        "Data entry of course content in www.edeekshaam.in dashboard",
        "Developed the CMS dashboard of www.edeekshaam.in website and developed three games",
      ],
      skills: ["CMS", "Web Development"],
      current: false,
    },
    {
      company: "Meity Project MANUU",
      position: "Web Developer Intern",
      location: "Hyderabad, Telangana",
      period: "March 2023 - December 2023",
      description: [
        "Developed pages of www.edeekshaam.in",
        "Developed games integrated into the student dashboard",
        "Utilized Git for organized source control and collaborative development",
      ],
      skills: ["Web Development", "Game Development", "Git"],
      current: false,
    },
  ];

  return (
    <section id="experience" className="portfolio-section" aria-labelledby="experience-title">
      <div className="section-heading"><h2 id="experience-title">Experience<span>.</span></h2></div>
      <div className="timeline">
        {experiences.map((role) => (
          <article className="timeline-row" key={role.company + role.period}>
            <div className="timeline-date"><span>{role.period}</span><span>{role.location}</span></div>
            <div>
              <h3>{role.position}</h3>
              <p className="company">{role.company}</p>
              <details open={role.current || undefined}>
                <summary>Responsibilities <ChevronDown size={15} /></summary>
                <ul>{role.description.map((item) => <li key={item}>{item}</li>)}</ul>
              </details>
              <div className="chips">{role.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
