import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useAppStore } from '../../store/useAppStore';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { sidebarCollapsed } = useAppStore();

  return (
    <div className="min-h-screen min-h-[100dvh] bg-background text-text-main flex flex-col font-sans selection:bg-text-main selection:text-background overflow-x-clip">
      <Sidebar />
      <Header />
      <main
        className={`flex-1 min-w-0 w-auto p-3 sm:p-4 md:p-6 safe-area-bottom transition-all duration-200 ml-0 ${
          sidebarCollapsed ? 'md:ml-16' : 'md:ml-60'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full min-w-0 space-y-5 md:space-y-6">{children}</div>
      </main>
    </div>
  );
};
