import React from 'react';
import '../styling/About.scss';

const About = () => {
  return (
    <div className="about">
      <div className="container d-flex align-items-center justify-content-center h-100">
        <div className="about-content text-center">
          <h1 className="about-heading">About Me</h1>
          <p className="about-text">
            I'm Matthew, a Creative Computing student with a passion for game development and front end development.
          </p>
          <p className="about-text">
            I have experience in React.js, JavaScript, SCSS, and Firebase, C#, Python, CSS, HTML and SQL.
          </p>
          <p className="about-text">
            My goal is to experience vast areas of the computer science industry to later focus on one area to specialise in. My previous projects represent my journey so far.
          </p>
          <p className="about-text">
            Outside of coding, I enjoy video games, music and photography.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
