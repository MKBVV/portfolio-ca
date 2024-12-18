import React from 'react';
import '../styling/Home.scss';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <div className="container d-flex align-items-center justify-content-center h-100">
        <div className="intro-container text-center">
          <h1 className="main-heading">Welcome to My Portfolio</h1>
          <p className="sub-heading">
            Hi, I'm Matthew, a Creative Computing student. This portfolio will contain contact information and access to preview some of my previous work.
          </p>
          <p className="cta-text">
            Feel free to explore my work and get in touch!
          </p>
          <Link to="/project" className="cta-button">
            See My Projects
          </Link>
        </div>
      </div>
    </div>
  );
};


export default Home;
