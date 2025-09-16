import React from "react";
import "./skills.css";
import CSS from "../../assets/css3.svg";
import Xpressjs from "../../assets/expressjs.svg";
import JS from "../../assets/javascript.svg";
import REACT from "../../assets/react.svg";
import NODE from "../../assets/nodejs.svg";
import MONGODB from "../../assets/mongodb.svg";
import Teilwind from "../../assets/tailwindcss.svg";
import Fagma from "../../assets/figma.svg";
const SkillsData = [
  {
    id: 1,
    image: CSS,
    title: "CSS",
    desc: "User Interface",
  },
  {
    id: 2,
    image: Xpressjs,
    title: "Express.js",
    desc: "Web Application Framework",
  },
  {
    id: 3,
    image: JS,
    title: "JavaScript",
    desc: "Programming Language",
  },
  {
    id: 4,
    image: REACT,
    title: "React",
    desc: "JavaScript Library",
  },
  {
    id: 5,
    image: NODE,
    title: "Node.js",
    desc: "JavaScript Runtime",
  },
  {
    id: 6,
    image: MONGODB,
    title: "MongoDB",
    desc: "NoSQL Database",
  },
  {
    id: 7,
    image: Teilwind,
    title: "Tailwind CSS",
    desc: "CSS Framework",
  },
  {
    id: 8,
    image: Fagma,
    title: "Figma",
    desc: "Design Tool",
  },
];

const Skills = () => {
  return (
    <div>
      <section className="skills" id="skills">
        <div className="top_section">
          <h5>ًWhat Skills I Have</h5>
          <h2>My Experience</h2>
        </div>
        <div className="container container_skills">
          {SkillsData.map(({ id, image, title, desc }) => {
            return (
              <article className="card_skill" key={id}>
                <div className="icons">
                  <img src={image} alt={title} />
                </div>
                <div className="content">
                  <h4>{title}</h4>
                  <p className="text_light">{desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Skills;
