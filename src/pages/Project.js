import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styling/Project.scss";

const Projects = () => {
  const [currentVideo, setCurrentVideo] = useState(null);

  return (
    <div className="projects">
      <div className="container">
        <h1 className="projects-heading text-center">My Projects</h1>

        <div className="projects-list row">
          {/* Project 1 */}
          <div className="col-md-6 col-lg-4 project-card">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">REST Countries API Project</h3>
                <p className="card-text">
                  Explore detailed information about countries using the REST Countries API.
                </p>
                <div className="project-links">
                  <Link to="/projects/countries" className="btn btn-primary project-link">
                    View Project
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-md-6 col-lg-4 project-card">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">React.JS + React APIs</h3>
                <p className="card-text">
                  A demo screencast of the functionality of the recent react.js project I developed
                  that uses a medical clinic API with insomnia requests.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/MatthewDent03/ca2-example"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary project-link"
                  >
                    GitHub Repo
                  </a>
                  <button
                    onClick={() => setCurrentVideo("/Meeting in _General_-20241217_171655-Meeting Recording.mp4")}
                    className="btn btn-primary project-link"
                  >
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-md-6 col-lg-4 project-card">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">Game Development</h3>
                <p className="card-text">
                  A screencast demonstrating the main features of the game I recently created. It uses C# and Unity with Mixamo character animations.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/TheTinyThinker/Game-Dev-CA2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary project-link"
                  >
                    GitHub Repo
                  </a>
                  <button
                    onClick={() => setCurrentVideo("/Meeting in _General_-20241217_162837-Meeting Recording (2).mp4")}
                    className="btn btn-primary project-link"
                  >
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {currentVideo && (
          <div className="video-container">
            <video controls width="100%" height="auto">
              <source src={currentVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
