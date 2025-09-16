import React from "react";
import "./project.css";
import IMG1 from "../../assets/portfolio1.jpg";
import IMG2 from "../../assets/portfolio2.jpg";
import IMG3 from "../../assets/portfolio3.jpg";
import IMG4 from "../../assets/portfolio4.jpg";
import IMG5 from "../../assets/portfolio5.png";
import IMG6 from "../../assets/portfolio6.jpg";
const portfolio1Data = [
  {
    id: 1,
    image: IMG1,
    title: "portfolio item 1",
    github: "https://github.com/project1",
    Demo: "http://demo1.com",
  },
  {
    id: 2,
    image: IMG2,
    title: "portfolio item 2",
    github: "https://github.com/project2",
    Demo: "http://demo2.com",
  },
  {
    id: 3,
    image: IMG3,
    title: "portfolio item 3",
    github: "https://github.com/project3",
    Demo: "http://demo3.com",
  },
  {
    id: 4,
    image: IMG4,
    title: "portfolio item 4",
    github: "https://github.com/project4",
    Demo: "http://demo4.com",
  },
  {
    id: 5,
    image: IMG5,
    title: "portfolio item 5",
    github: "https://github.com/project5",
    Demo: "http://demo5.com",
  },
  {
    id: 6,
    image: IMG6,
    title: "portfolio item 6",
    github: "https://github.com/project6",
    Demo: "http://demo6.com",
  },
];

const Project = () => {
  return (
    <section className="projects" id="projects">
      <div className="top_section">
        <h5>What sklills I Have</h5>
        <h2>EXPREIENCE</h2>
      </div>
      <div className="container projects_container">
        {portfolio1Data.map(({ id, image, title, github, Demo }) => (
          <article className="portfolio_item" key={id}>
            <div className="portfolio_item_img">
              <img src={image} alt="project image" />
            </div>
            <h3>{title}</h3>
            <div className="portfolio_item_btns">
              <a href={github} target="_blank" className="btn">
                GitHub
              </a>
              <a href={Demo} target="_blank" className="btn btn-primary">
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Project;
