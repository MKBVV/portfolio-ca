import { Link } from "react-router-dom";
import '../styling/Project.scss';

const Projects = () => {
  const projectList = [
    {
      name: "REST Countries API Project",
      description: "Explore detailed information about countries using the REST Countries API.",
      route: "/projects/countries", // Dynamic route for the project
    },
    {
      name: "React Router Example",
      description: "A demo app showcasing React Router basics.",
      github: "https://github.com/MohammedChe/react-router-example",
      route: "/projects/router-example", // Another example
    },
  ];

  return (
    <div className="projects">
      <div className="container">
        <h1 className="projects-heading text-center">My Projects</h1>
        <div className="projects-list row">
          {projectList.map((project, index) => (
            <div key={index} className="col-md-6 col-lg-4 project-card">
              <div className="card">
                <div className="card-body">
                  <h3 className="card-title">{project.name}</h3>
                  <p className="card-text">{project.description}</p>
                  <div className="project-links">
                    {project.route && (
                      <Link to={project.route} className="btn btn-primary project-link">View Project</Link>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary project-link">
                        GitHub Repo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
