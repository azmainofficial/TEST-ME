import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-primary border border-color rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-primary mb-4">About DashboardPro</h1>
        <div className="prose prose-lg max-w-none text-primary">
          <p className="text-secondary mb-4">
            DashboardPro is a modern, responsive dashboard built with React, Redux Toolkit, 
            Framer Motion, and Tailwind CSS. It features:
          </p>
          <ul className="text-secondary list-disc list-inside space-y-2 mb-6">
            <li>Light and dark theme switching</li>
            <li>Expandable/collapsible sidebar</li>
            <li>Multi-level dropdown navigation</li>
            <li>Smooth animations with Framer Motion</li>
            <li>Responsive design for all devices</li>
            <li>State management with Redux Toolkit</li>
          </ul>
          <p className="text-secondary">
            Built with modern React practices and designed for optimal user experience.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default About;