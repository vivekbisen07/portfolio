import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaDatabase, FaTools } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaCode />,
      skills: [
        { name: "React.js", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "Redux", level: 80 },
        { name: "Bootstrap", level: 85 },
        { name: "Tailwind CSS", level: 80 }
      ]
    },
    {
      title: "Backend Development",
      icon: <FaDatabase />,
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 90 },
        { name: "REST APIs", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "Java", level: 75 }
      ]
    },
    {
      title: "Tools & Deployment",
      icon: <FaTools />,
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Vercel", level: 85 },
        { name: "Netlify", level: 85 },
        { name: "Agile Methodologies", level: 80 },
        { name: "Responsive Design", level: 95 }
      ]
    },
    {
      title: "Certifications & Achievements",
      icon: <FaPalette />,
      skills: [
        { name: "Full Stack Web Development", level: 100 },
        { name: "Web Development Internship", level: 100 },
        { name: "AI Tools Certification", level: 100 },
        { name: "Hack with Infy (Infosys)", level: 100 },
        { name: "Smart India Hackathon", level: 100 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Skills & Expertise</h2>
          <p>Technologies and tools I work with</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3>Why Choose Me?</h3>
          <div className="summary-grid">
            <motion.div
              className="summary-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h4>Problem Solver</h4>
              <p>Strong problem-solving skills with experience in delivering high-performance solutions</p>
            </motion.div>
            <motion.div
              className="summary-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h4>Agile Team Player</h4>
              <p>Experience collaborating in Agile teams to deliver responsive UI components</p>
            </motion.div>
            <motion.div
              className="summary-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h4>MERN Stack Expert</h4>
              <p>Proficient in React.js, Node.js, Express.js, MongoDB for full-stack development</p>
            </motion.div>
            <motion.div
              className="summary-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h4>Performance Focused</h4>
              <p>Building scalable features and optimizing APIs for better performance</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
