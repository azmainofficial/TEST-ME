// components/ui/StatCard.jsx
import { motion } from 'framer-motion';

export default function StatCard({ title, value, color = 'blue', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{
        y: -2,
        scale: 1.01,
        transition: { duration: 0.15 }
      }}
      className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200"
    >
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.1, duration: 0.3 }}
        className="text-lg font-medium text-gray-600"
      >
        {title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: delay + 0.15, duration: 0.3 }}
        className={`text-3xl font-bold mt-1 text-${color}-600`}
      >
        {value}
      </motion.p>
    </motion.div>
  );
}