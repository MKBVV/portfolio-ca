import React from 'react';
import '../styling/Home.scss';

const Home = () => {
  return (
    <div className="home">
      <div className="container d-flex align-items-center justify-content-center h-100">
        <div className="intro-container text-center">
          <h1 className="main-heading">Welcome to My Portfolio</h1>
          <p className="sub-heading">
            Hi, I'm Matthew, a passionate developer specializing in building modern, user-friendly web applications.
          </p>
          <p className="cta-text">
            Feel free to explore my work and get in touch!
          </p>
          <a href="#projects" className="cta-button">
            See My Projects
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
