import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { toggleTheme, toggleSidebar } from '../../store/slices/themeSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { mode, sidebarExpanded } = useSelector((state) => state.theme);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const userDropdownRef = useRef(null);
  const notificationsRef = useRef(null);

  const user = {
    name: 'John Doe',
    email: 'john@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
  };

  const notifications = [
    { id: 1, text: 'New message received', time: '5 min ago' },
    { id: 2, text: 'System update completed', time: '1 hour ago' },
    { id: 3, text: 'New user registered', time: '2 hours ago' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setIsUserDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <header className="bg-primary-custom border-b border-custom px-6 py-4 flex items-center justify-between shadow-sm">
      {/* Left Section - Sidebar Toggle and Company Name */}
      <div className="flex items-center space-x-4">
        {/* Sidebar Toggle Button */}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-lg bg-secondary-custom hover-bg-custom transition-colors duration-200"
          aria-label="Toggle sidebar"
        >
          {sidebarExpanded ? (
            <svg className="w-5 h-5 text-primary-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-primary-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Company Name */}
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-primary-custom">DashboardPro</h1>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded-lg bg-secondary-custom hover-bg-custom transition-colors duration-200"
          aria-label="Toggle theme"
        >
          {mode === 'light' ? (
            <svg className="w-5 h-5 text-primary-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-primary-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-2 rounded-lg bg-secondary-custom hover-bg-custom transition-colors duration-200 relative"
            aria-label="Notifications"
          >
            <svg className="w-5 h-5 text-primary-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.24 8.56a5.97 5.97 0 01-3.79 3.79 2 2 0 00-.93 3.26 2 2 0 003.26-.93 5.97 5.97 0 013.79-3.79 2 2 0 00.93-3.26 2 2 0 00-3.26.93z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="absolute right-0 mt-2 w-80 bg-primary-custom border border-custom rounded-lg shadow-xl z-50"
              >
                <div className="p-4 border-b border-custom">
                  <h3 className="font-semibold text-primary-custom">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="p-4 border-b border-custom hover-bg-custom cursor-pointer transition-colors duration-200"
                    >
                      <p className="text-primary-custom text-sm">{notification.text}</p>
                      <p className="text-secondary-custom text-xs mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-custom">
                  <button className="w-full text-center text-sm text-blue-500 hover:text-blue-600 transition-colors duration-200">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Dropdown */}
        <div className="relative" ref={userDropdownRef}>
          <button
            onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
            className="flex items-center space-x-3 p-2 rounded-lg bg-secondary-custom hover-bg-custom transition-colors duration-200"
            aria-label="User menu"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full"
            />
            <div className="text-left hidden sm:block">
              <p className="text-sm font-medium text-primary-custom">{user.name}</p>
              <p className="text-xs text-secondary-custom">{user.email}</p>
            </div>
            <svg className="w-4 h-4 text-primary-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <AnimatePresence>
            {isUserDropdownOpen && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="absolute right-0 mt-2 w-64 bg-primary-custom border border-custom rounded-lg shadow-xl z-50"
              >
                <div className="p-4 border-b border-custom">
                  <div className="flex items-center space-x-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-primary-custom">{user.name}</p>
                      <p className="text-sm text-secondary-custom">{user.email}</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  {['Profile', 'Settings', 'Billing'].map((item) => (
                    <button
                      key={item}
                      className="w-full text-left px-3 py-2 text-sm text-primary-custom rounded-lg hover-bg-custom transition-colors duration-200"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="p-2 border-t border-custom">
                  <button className="w-full text-left px-3 py-2 text-sm text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200">
                    Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;