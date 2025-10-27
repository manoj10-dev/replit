import { Link, useLocation } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Sun, Moon, LogOut, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const studentLinks = [
    { path: '/student/dashboard', label: 'My Courses' },
    { path: '/student/assignments', label: 'Assignments' },
    { path: '/student/marks', label: 'Marks & Reports' },
    { path: '/student/attendance', label: 'Attendance' },
    { path: '/student/profile', label: 'Profile' },
  ];

  const teacherLinks = [
    { path: '/teacher/dashboard', label: 'Class Overview' },
    { path: '/teacher/assignments', label: 'Assignments' },
    { path: '/teacher/marks', label: 'Marks Management' },
    { path: '/teacher/attendance', label: 'Attendance' },
    { path: '/teacher/profile', label: 'Profile' },
  ];

  const links = user?.role === 'student' ? studentLinks : teacherLinks;

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Achieve<span className="inline-block group-hover:rotate-12 transition-transform">X</span>
            </motion.div>
            <Sparkles className="w-5 h-5 text-purple-500 group-hover:text-yellow-400 transition-colors" />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link key={link.path} href={link.path}>
                <button
                  data-testid={`link-${link.label.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                  className={`relative px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    location === link.path
                      ? 'text-primary'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primary'
                  }`}
                >
                  {link.label}
                  {location === link.path && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                      layoutId="navbar-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="rounded-full hover-elevate"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 0 : 180 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </motion.div>
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={handleLogout}
              data-testid="button-logout"
              className="rounded-full hover-elevate"
            >
              <LogOut className="w-5 h-5" />
            </Button>

            {/* Mobile menu button */}
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              className="md:hidden rounded-full hover-elevate"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200/50 dark:border-gray-800/50 backdrop-blur-xl bg-white/95 dark:bg-gray-900/95"
          >
            <div className="px-4 py-4 space-y-2">
              {links.map((link) => (
                <Link key={link.path} href={link.path}>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className={`w-full text-left px-4 py-2 text-sm font-medium rounded-md transition-all ${
                      location === link.path
                        ? 'bg-primary/10 text-primary'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {link.label}
                  </button>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
