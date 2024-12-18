import React, { useState } from "react";
import "../styling/Project.scss";
import { Link } from "react-router-dom";
import TodoList from "../components/TodoList";
import GiphyViewer from "../components/GiphyViewer"; // Adjust the path accordingly

const PasswordChecker = () => {
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const getColor = (textLength) => {
    if (textLength < 6) return "red";
    if (textLength > 10) return "green";
    return "orange";
  };

  return (
    <div className="password-checker-demo mt-3">
      <div className="password-fields">
        <input
          id="password"
          type="text"
          placeholder="Enter Password"
          className="password-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ color: getColor(password.length) }}
        />
        <input
          id="password2"
          type="text"
          placeholder="Confirm Password"
          className="password-input"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          style={{ color: getColor(password2.length) }}
        />
      </div>
    </div>
  );
};

const Projects = () => {
  const [currentVideo, setCurrentVideo] = useState(null);
  const [showPasswordChecker, setShowPasswordChecker] = useState(false);
  const [showTodoListDemo, setShowTodoListDemo] = useState(false);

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

          {/* Project 4: Password Checker */}
          <div className="col-md-6 col-lg-4 project-card">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">Password Checker</h3>
                <p className="card-text">
                  A simple password strength checker with color feedback based on password length, this represents Document Object Model webpage structure.
                </p>
                <div className="project-links">
                  <button
                    onClick={() => setShowPasswordChecker(true)}
                    className="btn btn-primary project-link"
                  >
                    Show Demo
                  </button>
                </div>

                {showPasswordChecker && <PasswordChecker />}
              </div>
            </div>
          </div>

          {/* Project 5: Todo List */}
          <div className="col-md-6 col-lg-4 project-card">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">To-Do List</h3>
                <p className="card-text">
                  A simple To-Do list with the ability to add, mark as done, and delete tasks.
                </p>
                <div className="project-links">
                  <button
                    onClick={() => setShowTodoListDemo(true)}
                    className="btn btn-primary project-link"
                  >
                    Show Demo
                  </button>
                </div>
                {showTodoListDemo && <TodoList />}
              </div>
            </div>
          </div>

          {/* Project 6: Giphy Viewer */}
          <div className="col-md-6 col-lg-4 project-card">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">Giphy Viewer</h3>
                <p className="card-text">
                  A fun project to view trending, random, and search gifs from the Giphy API.
                </p>
                <div className="project-links">
                  <Link to="/projects/giphy-viewer" className="btn btn-primary project-link">
                    View Demo
                  </Link>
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
