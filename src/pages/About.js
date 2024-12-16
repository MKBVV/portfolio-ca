import React from 'react';
import '../styling/About.scss';

const About = () => {
  return (
    <div className="about">
      <div className="container d-flex align-items-center justify-content-center h-100">
        <div className="about-content text-center">
          <h1 className="about-heading">About Me</h1>
          <p className="about-text">
            I'm Matthew, a Creative Computing student with a passion for creating beautiful and functional web applications.
          </p>
          <p className="about-text">
            I have experience in React.js, JavaScript, SCSS, and Firebase. My goal is to build solutions that make people's lives easier.
          </p>
          <p className="about-text">
            Outside of coding, I enjoy gaming, photography, and music.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
