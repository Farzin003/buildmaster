import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>Featured Projects</h2>

      <p className="projects-subtitle">
        Explore some of our recently completed residential and commercial projects.
      </p>

      <div className="project-grid">

        <div className="project-card" data-aos="fade-up">
          <img src={project1} alt="Luxury Villa" />
          <h3>Luxury Villa</h3>
        </div>

        <div className="project-card" data-aos="fade-up">
          <img src={project2} alt="Modern House" />
          <h3>Modern Family House</h3>
        </div>

        <div className="project-card" data-aos="fade-up">
          <img src={project3} alt="Commercial Building" />
          <h3>Commercial Building</h3>
        </div>

      </div>

    </section>
  );
}

export default Projects;