import React, { useEffect } from 'react';
import {
  LayoutDashboard,
  Edit3,
  LineChart,
  Box,
  Calculator,
  Activity,
  Sparkles,
  BookOpen,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
  Atom,
  X,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { ViewSection } from '../../types';

interface NavItem {
  id: ViewSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tag?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'equation-studio', label: 'Equation Studio', icon: Edit3 },
  { id: '2d-graphs', label: '2D Graph Explorer', icon: LineChart },
  { id: '3d-visualisation', label: '3D Visualisation Studio', icon: Box },
  { id: 'solver', label: 'Equation Solver', icon: Calculator },
  { id: 'calculus-lab', label: 'Calculus Lab', icon: Activity },
  { id: 'ai-tutor', label: 'AI Mathematics Tutor', icon: Sparkles, tag: 'AI' },
  { id: 'library', label: 'My Library', icon: BookOpen },
  { id: 'history', label: 'Calculation History', icon: History },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const {
    activeSection,
    setActiveSection,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
  } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileSidebarOpen) {
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileSidebarOpen, setMobileSidebarOpen]);

  useEffect(() => {
    if (mobileSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileSidebarOpen]);

  const showLabels = !sidebarCollapsed || mobileSidebarOpen;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 h-screen h-[100dvh] z-40 md:z-30 flex flex-col border-r border-border bg-sidebar transition-all duration-200 w-72 max-w-[85vw] ${
          mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        } md:translate-x-0 md:shadow-none ${
          sidebarCollapsed ? 'md:w-16' : 'md:w-60'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-14 px-3.5 border-b border-border flex-shrink-0">
          <div
            className="flex items-center gap-2.5 overflow-hidden cursor-pointer select-none"
            onClick={() => setActiveSection('overview')}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-panel text-text-main border border-border flex-shrink-0">
              <Atom className="w-4 h-4" />
            </div>
            {showLabels && (
              <div className="truncate">
                <span className="text-sm font-bold tracking-normal text-text-main block leading-tight">
                  MathVision
                </span>
                <p className="text-[11px] text-text-muted truncate leading-tight">
                  Mathematics, Made Visible
                </p>
              </div>
            )}
          </div>

          {/* Mobile Drawer Close */}
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="p-2 -mr-1 rounded-md text-text-muted hover:text-text-main hover:bg-panel transition-colors md:hidden"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Desktop Collapse Toggle */}
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1 rounded text-text-muted hover:text-text-main hover:bg-panel transition-colors hidden md:block"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1 md:space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 md:gap-2.5 px-3 md:px-2.5 py-2.5 md:py-2 rounded-md text-sm md:text-xs font-medium transition-colors group relative ${
                  isActive
                    ? 'bg-text-main text-background font-bold border border-text-main'
                    : 'text-text-muted hover:text-text-main hover:bg-panel border border-transparent'
                }`}
                title={sidebarCollapsed && !mobileSidebarOpen ? item.label : undefined}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-colors ${
                    isActive ? 'text-background' : 'text-text-muted group-hover:text-text-main'
                  }`}
                />
                {showLabels && (
                  <div className="flex-1 flex items-center justify-between text-left truncate">
                    <span className="truncate">{item.label}</span>
                    {item.tag && (
                      <span
                        className={`text-[10px] px-1 py-0.5 leading-none rounded-sm border ${
                          isActive
                            ? 'border-background/40 bg-background/20 text-background'
                            : 'border-border bg-panel text-text-muted'
                        }`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer System Status */}
        {showLabels && (
          <div className="p-3 border-t border-border text-xs text-text-muted space-y-0.5 flex-shrink-0 safe-area-bottom">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-text-main font-semibold text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-text-main"></span>
                Client Engine Ready
              </span>
              <span className="text-[11px] text-text-muted">v1.0</span>
            </div>
            <p className="text-[11px] text-text-muted">In-Browser Mathematical Platform</p>
          </div>
        )}
      </aside>
    </>
  );
};
