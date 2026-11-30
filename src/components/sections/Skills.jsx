
import htmlLogo from "@/assets/images/htmllogo.png";
import cssLogo from "@/assets/images/csslogo.png";
import jsLogo from "@/assets/images/jslogo.png";
import ejsLogo from "@/assets/images/ejs-logo.jpg";
import reactLogo from "@/assets/images/reactlogo.png";
import reduxLogo from "@/assets/images/reduxlogo.png";
import awsLogo from "@/assets/images/awsLogo.svg";
import bootstrapLogo from "@/assets/images/bootstraplogo.png";
import canvaLogo from "@/assets/images/canvalogo.png";
import cLogo from "@/assets/images/clogo.png";
import figmaLogo from "@/assets/images/figmalogo.png";
import githubLogo from "@/assets/images/githublogo.png";
import gitLogo from "@/assets/images/gitlogo.png";
import javaLogo from "@/assets/images/javalogo.png";
import jqLogo from "@/assets/images/jqlogo.png";
import mongoLogo from "@/assets/images/mongologo.png";
import mysqlLogo from "@/assets/images/mysqllogo.png";
import nodeLogo from "@/assets/images/nodelogo.png";
import pythonLogo from "@/assets/images/pythonlogo.png";
import tailwindLogo from "@/assets/images/tailwindlogo.png";
import vsLogo from "@/assets/images/vslogo.png";
import expressLogo from "@/assets/images/expressJsLogo.png";
import nextjsLogo from "@/assets/images/nextjslogo.png";
import typeScriptLogo from "@/assets/images/typeScriptlogo.png";
import phpLogo from "@/assets/images/PHP-logo.svg";
import reactNativeLogo from "@/assets/images/reactNativelogo.png";

export default function Skills() {
  const skills = {
    "Programming Languages": [
      { name: "C", logo: cLogo },
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: jsLogo },
      { name: "TypeScript", logo: typeScriptLogo },
      { name: "PHP", logo: phpLogo },
    ],
    "Frontend Development": [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "React", logo: reactLogo },
      { name: "Next.js", logo: nextjsLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "Tailwind CSS", logo: tailwindLogo },
      { name: "jQuery", logo: jqLogo },
      { name: "Angular" },
    ],
    "Backend Development": [
      { name: "Node.js", logo: nodeLogo },
      { name: "Express.js", logo: expressLogo },
      { name: "EJS", logo: ejsLogo },
      { name: "NestJS" },
    ],
    "Mobile Development": [
      { name: "React Native", logo: reactNativeLogo },
    ],
    "Desktop Development": [{ name: "Electron" }],
    "Databases": [
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongoLogo },
      { name: "PostgreSQL" },
    ],
    "Tools & Platforms": [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vsLogo },
      { name: "AWS", logo: awsLogo },
      { name: "Figma", logo: figmaLogo },
      { name: "Canva", logo: canvaLogo },
    ],
  };


  return (
    <section id="skills" className="portfolio-section" aria-labelledby="skills-title">
      <div className="section-heading"><h2 id="skills-title">Technical toolkit<span>.</span></h2></div>
      <div className="skill-grid">
        {Object.entries(skills).map(([category, items]) => (
          <article className="surface skill-card" key={category}>
            <h3>{category}</h3>
            <ul className="chips">{items.map(({ name, logo }) => <li key={name}>{logo && <img src={logo} alt="" loading="lazy" />}{name}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
