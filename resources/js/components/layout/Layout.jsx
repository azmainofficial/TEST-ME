import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = () => {
  const { mode, sidebarExpanded } = useSelector((state) => state.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <div className="min-h-screen bg-primary-custom transition-colors duration-300">
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div 
          className="flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out"
          style={{
            marginLeft: sidebarExpanded ? 'var(--sidebar-width)' : 'var(--sidebar-width-collapsed)',
          }}
        >
          <Header />
          <main className="flex-1 overflow-auto p-6 bg-secondary-custom transition-colors duration-300">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;