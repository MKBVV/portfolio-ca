import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import '../styling/Contact.scss';

const Contact = () => {
  return (
    <div className="contact">
      <div className="container d-flex align-items-center justify-content-center h-100">
        <div className="contact-content text-center">
          <h1 className="contact-heading">Contact Me</h1>
          <p className="contact-text">
            Feel free to reach out via any of the platforms below:
          </p>
          <ul className="contact-links list-unstyled">
            <li>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FaGithub size={30} className="contact-icon" />
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={30} className="contact-icon" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={30} className="contact-icon" />
                Instagram
              </a>
            </li>
            <li>Email: <a href="mailto:your.email@example.com">your.email@example.com</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;
