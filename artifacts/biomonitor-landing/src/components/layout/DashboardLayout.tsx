import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BookOpen, ClipboardList, Brain,
  TrendingUp, Settings, Menu, X, FlaskConical, Activity, ChevronRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  {
    id: 'lessons', label: 'Lessons', icon: BookOpen, href: '/lessons',
    children: [
      { id: 'immunology', label: 'Immunology', href: '/lessons/immunology' },
    ],
  },
  { id: 'exam', label: 'Exam Practice', icon: ClipboardList, href: '/exam-practice' },
  { id: 'tutor', label: 'AI Tutor', icon: Brain, href: '/ai-tutor' },
  { id: 'progress', label: 'My Progress', icon: TrendingUp, href: '/progress' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeSection?: string;
}

const SidebarContent = ({
  activeSection,
  navigate,
  onClose,
}: {
  activeSection: string;
  navigate: (h: string) => void;
  onClose?: () => void;
}) => (
  <div className="flex flex-col h-full bg-white border-r border-border/40 shadow-sm">
    {/* Logo */}
    <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border/30 shrink-0">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-md shadow-primary/20 shrink-0">
        <FlaskConical className="h-5 w-5 text-white" />
        <Activity className="absolute -bottom-1 -right-1 h-3.5 w-3.5 text-white/90 bg-accent rounded-full p-0.5" />
      </div>
      <div className="min-w-0">
        <p className="font-display text-sm font-bold text-foreground leading-none truncate">BioMonitor AI</p>
        <p className="text-[11px] text-muted-foreground truncate">Lebanon · Grade 12</p>
      </div>
      {onClose && (
        <button className="ml-auto text-muted-foreground hover:text-foreground shrink-0" onClick={onClose}>
          <X className="h-4 w-4" />
        </button>
      )}
    </div>

    {/* Navigation */}
    <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <div key={item.id}>
            <button
              onClick={() => { navigate(item.href); onClose?.(); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/15'
                  : 'text-foreground/60 hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-primary' : ''}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {isActive && <ChevronRight className="h-3.5 w-3.5 text-primary shrink-0" />}
            </button>

            {'children' in item && item.children && isActive && (
              <div className="ml-4 mt-1 mb-1 pl-4 border-l-2 border-primary/20 space-y-0.5">
                {item.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() => { navigate(child.href); onClose?.(); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-primary bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>

    {/* User */}
    <div className="px-3 py-3 border-t border-border/30 shrink-0">
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted/40 cursor-pointer transition-colors">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/25 to-accent/25 flex items-center justify-center text-primary font-bold text-sm shrink-0">
          S
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">Student</p>
          <p className="text-[11px] text-muted-foreground truncate">Grade 12 · Sciences</p>
        </div>
      </div>
    </div>
  </div>
);

const DashboardLayout = ({ children, activeSection = 'lessons' }: DashboardLayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [, navigate] = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex w-60 shrink-0 flex-col">
        <SidebarContent activeSection={activeSection} navigate={navigate} />
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: -264 }} animate={{ x: 0 }} exit={{ x: -264 }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed left-0 top-0 h-full w-64 z-50 lg:hidden shadow-xl"
            >
              <SidebarContent activeSection={activeSection} navigate={navigate} onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-border/40 bg-white/90 backdrop-blur-sm shrink-0 z-30">
          <button onClick={() => setMobileOpen(true)} className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-primary" />
            <span className="font-display font-bold text-sm text-foreground">BioMonitor AI Lebanon</span>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
