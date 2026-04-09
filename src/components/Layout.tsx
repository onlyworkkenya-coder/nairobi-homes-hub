import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../store/auth';
import { Building2, LogOut, LayoutDashboard, Search, PlusCircle, User as UserIcon, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { label: 'Explore', path: '/resident', roles: ['resident', 'admin'] },
    { label: 'Dashboard', path: '/proprietor', roles: ['proprietor'] },
    { label: 'New Listing', path: '/proprietor/new', roles: ['proprietor'] },
    { label: 'Admin', path: '/admin', roles: ['admin'] },
  ].filter(link => !link.roles || (user && link.roles.includes(user.role)));

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Building2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-neutral-900 tracking-tight">Space</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="text-neutral-600 hover:text-indigo-600 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center space-x-4 ml-6 border-l pl-6 border-neutral-200">
                <div className="text-right">
                  <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                  <p className="text-xs text-neutral-500 capitalize">{user.role}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut className="w-5 h-5 text-neutral-500" />
                </Button>
              </div>
            ) : (
              <div className="space-x-2">
                <Button variant="ghost" onClick={() => navigate('/auth')}>Login</Button>
                <Button onClick={() => navigate('/auth')}>Sign Up</Button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-neutral-200 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-neutral-600 hover:text-indigo-600 font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
                {user ? (
                  <Button variant="outline" onClick={handleLogout} className="w-full">Logout</Button>
                ) : (
                  <Button onClick={() => navigate('/auth')} className="w-full">Sign In</Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-neutral-900 text-white py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="w-8 h-8 text-indigo-400" />
                <span className="text-2xl font-bold">Space</span>
              </div>
              <p className="text-neutral-400 max-w-sm">
                The premier property listing platform for Nairobi, Kenya. Connecting proprietors and residents since 2024.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Municipalities</h4>
              <ul className="text-neutral-400 space-y-2 text-sm">
                <li>Westlands</li>
                <li>Lang'ata</li>
                <li>Kasarani</li>
                <li>Dagoretti</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="text-neutral-400 space-y-2 text-sm">
                <li>About Us</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-12 pt-8 text-center text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} Space Nairobi. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};