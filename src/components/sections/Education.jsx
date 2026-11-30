
import { GraduationCap, School } from "lucide-react";
import { motion } from "framer-motion";

const EducationSection = () => {
  const education = [
    {
      institution: "Maulana Azad National Urdu University",
      location: "Hyderabad, Telangana",
      degree: "B.Tech in Computer Science & Information Technology",
      period: "Sep 2021 - April 2025",
      grade: "CGPA: 8.97",
      icon: GraduationCap,
      current: false,
    },
    {
      institution: "Al-Irfan Residential School",
      location: "Aurangabad, Maharashtra",
      degree: "PCM (Physics, Chemistry, Math) Intermediate",
      period: "May 2019 - July 2021",
      grade: "Percentage: 85%",
      icon: School,
      current: false,
    },
  ];

  return (
    <section className="portfolio-section" id="education" aria-labelledby="education-title">
      <div className="section-heading"><h2 id="education-title">Education<span>.</span></h2></div>
      <div className="education-grid">
        {education.map(({ institution, location, degree, period, grade, icon: Icon }) => (
          <article className="surface education-card" key={institution}>
            <Icon size={24} className="accent-icon" />
            <p className="muted">{period}</p>
            <h3>{degree}</h3>
            <p>{institution}</p>
            <p className="muted">{location} · {grade}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
