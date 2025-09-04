import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaReact, FaGithub } from 'react-icons/fa';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [currentText, setCurrentText] = useState(0);
  const texts = [
    "Initializing...",
    "Loading Components...",
    "Setting up Portfolio...",
    "Ready!"
  ];

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 750);

    const loadingTimeout = setTimeout(() => {
      onLoadingComplete();
    }, 3000);

    return () => {
      clearInterval(textInterval);
      clearTimeout(loadingTimeout);
    };
  }, [onLoadingComplete, texts.length]);

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="loading-container">
        {/* Animated Logo */}
        <motion.div
          className="loading-logo"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FaCode className="code-icon" />
          <FaReact className="react-icon" />
          <FaGithub className="github-icon" />
        </motion.div>

        {/* Loading Text */}
        <motion.div
          className="loading-text"
          key={currentText}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {texts[currentText]}
        </motion.div>

        {/* Progress Bar */}
        <div className="progress-container">
          <motion.div
            className="progress-bar"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </div>

        {/* Developer Info */}
        <motion.div
          className="developer-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <h3>Vivek Bisen</h3>
          <p>Full Stack Developer</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;

