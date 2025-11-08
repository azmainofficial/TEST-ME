import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto"
    >
      <div className="bg-primary-custom border border-custom rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-primary-custom mb-4">Welcome to DashboardPro</h1>
        <p className="text-secondary-custom text-lg">
          This is your main dashboard. You can navigate through different sections using the sidebar.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            { title: 'Total Users', value: '12,402', change: '+12%' },
            { title: 'Revenue', value: '$45,678', change: '+8%' },
            { title: 'Conversion Rate', value: '3.24%', change: '+2.1%' },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-primary-custom border border-custom rounded-lg p-6 shadow-sm"
            >
              <h3 className="text-secondary-custom text-sm font-medium">{stat.title}</h3>
              <div className="flex items-baseline mt-2">
                <span className="text-2xl font-bold text-primary-custom">{stat.value}</span>
                <span className="ml-2 text-sm text-green-500">{stat.change}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Home;