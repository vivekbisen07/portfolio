import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaGraduationCap, FaBriefcase, FaHeart } from 'react-icons/fa';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="about">
      <div className="about-container">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </motion.div>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h3>Who I Am</h3>
            <p>
              I'm Vivek Bisen, a passionate Full Stack Developer (MERN) with hands-on experience in building 
              scalable and responsive web applications. I specialize in React.js, Node.js, Express.js, MongoDB, 
              and modern frontend technologies.
            </p>
            <p>
              Currently pursuing M.Tech in Information Technology, I have strong problem-solving skills with 
              internship and professional experience in delivering user-friendly, high-performance solutions. 
              I love collaborating in Agile teams and creating innovative digital experiences.
            </p>
          </motion.div>

          <motion.div className="about-stats" variants={itemVariants}>
            <div className="stats-grid">
              <motion.div
                className="stat-item"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stat-icon">
                  <FaUser />
                </div>
                              <div className="stat-content">
                <h4>6 Months</h4>
                <p>Experience</p>
              </div>
              </motion.div>

              <motion.div
                className="stat-item"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stat-icon">
                  <FaBriefcase />
                </div>
                <div className="stat-content">
                  <h4>3+ Projects</h4>
                  <p>Completed</p>
                </div>
              </motion.div>

              <motion.div
                className="stat-item"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stat-icon">
                  <FaGraduationCap />
                </div>
                <div className="stat-content">
                  <h4>M.Tech</h4>
                  <p>Information Technology</p>
                </div>
              </motion.div>

              <motion.div
                className="stat-item"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stat-icon">
                  <FaHeart />
                </div>
                <div className="stat-content">
                  <h4>8.63 CGPA</h4>
                  <p>B.Tech Score</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="about-timeline"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3>My Journey</h3>
          <div className="timeline">
            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <h4>2025</h4>
                <h5>Full Stack Developer at Techneutron, Pune</h5>
                <p>Developed and maintained web applications using React.js, Node.js, Express.js, MongoDB. Built scalable features and optimized APIs for better performance.</p>
              </div>
            </motion.div>

            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <h4>2023</h4>
                <h5>Frontend Developer Intern at Skill Vertex, Bengaluru</h5>
                <p>Designed and developed responsive, animated websites using HTML, CSS, JavaScript. Focused on interactive UI development and team-based collaboration.</p>
              </div>
            </motion.div>

            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <h4>2020 - 2024</h4>
                <h5>B.Tech Information Technology</h5>
                <p>Technocrats Institute of Technology, Bhopal | CGPA: 8.63</p>
              </div>
            </motion.div>

            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <h4>2025 - Present</h4>
                <h5>M.Tech Information Technology</h5>
                <p>NRI Group of Institutions, Bhopal (Pursuing)</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
