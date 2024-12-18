import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';
import '../styling/Contact.scss';

const Contact = () => {
  return (
    <div className="contact">
      <div className="container d-flex align-items-center justify-content-center h-100">
        <div className="contact-content text-center">
          <h1 className="contact-heading">Contact Me</h1>
          <p className="contact-text">
            Below are various platforms I am active on, some which access my coding content and other to reach me on:
          </p>
          <ul className="contact-links list-unstyled">
            <li>
              <a href="https://github.com/MatthewDent03" target="_blank" rel="noopener noreferrer">
                <FaGithub size={30} className="contact-icon" />
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/matthew-dent-27045a296/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={30} className="contact-icon" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/matt_kbv/" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={30} className="contact-icon" />
                Instagram
              </a>
            </li>
            <li>
              <a href="mailto:N00220082@iadt.ie">
                <FaEnvelope size={30} className="contact-icon" />
                N00220082@iadt.ie
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;
