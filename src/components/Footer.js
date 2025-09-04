import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="footer-section">
            <h3>Vivek Bisen</h3>
            <p>Full Stack Developer (MERN) passionate about creating amazing digital experiences with React.js, Node.js, Express.js, and MongoDB.</p>
            <h4>Connect with me</h4>

            <div className="social-icons">
              <motion.a
                href="mailto:vivekbisen2003vk@gmail.com"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="Email"
              >
                <FaEnvelope />
              </motion.a>
              <motion.a
                href="tel:+917828374331"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="Phone"
              >
                <FaPhone />
              </motion.a>
              <motion.a
                href="https://github.com/vivekbisen07"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="GitHub"
              >
                <FaGithub />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/vb03/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                title="LinkedIn"
              >
                <FaLinkedin />
              </motion.a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p><FaEnvelope /> vivekbisen2003vk@gmail.com</p>
              <p><FaPhone /> +91 7828374331</p>
              <p>📍 Bhopal, Madhya Pradesh</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p>
            © {currentYear} Vivek Bisen. Made with <FaHeart className="heart" /> using React
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
