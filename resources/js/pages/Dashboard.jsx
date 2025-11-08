import React from 'react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto"
    >
      <div className="bg-primary border border-color rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-primary mb-4">Analytics Dashboard</h1>
        <p className="text-secondary text-lg">
          Detailed analytics and insights about your business performance.
        </p>
        
        <div className="mt-8 h-64 bg-secondary border border-color rounded-lg flex items-center justify-center">
          <p className="text-secondary">Analytics Chart Placeholder</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;