import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';


export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useApp();



  const navLinks = [
    { path: '/', label: 'Trang chủ' },
    { path: '/about', label: 'Giới thiệu' },
    { path: '/portfolio', label: 'Dự án' },
    { path: '/blog', label: 'Blog' },
    { path: '/services', label: 'Dịch vụ' },
    { path: '/contact', label: 'Liên hệ' }
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="glass-nav sticky top-0 z-50 px-4 md:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-fuchsia flex items-center justify-center shadow-lg shadow-brand-violet/20 group-hover:scale-105 transition-transform">
            <span className="font-display font-bold text-white text-lg">D</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-semibold text-white tracking-wider text-sm md:text-base leading-none">PHAN DIỆU</span>
            <span className="text-[10px] text-gray-400 mt-0.5 tracking-widest uppercase">Creative Creator</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                isActive(link.path) ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              {isActive(link.path) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-brand-border hover:bg-white/5 text-gray-400 hover:text-white transition-all cursor-pointer"
            title="Đổi giao diện Sáng/Tối"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-brand-violet" />}
          </button>
          <Link
            to="/admin"
            className="text-xs font-semibold text-brand-cyan hover:text-white border border-brand-cyan/30 hover:border-brand-cyan/80 px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 glass-effect"
          >
            <Sparkles className="w-3.5 h-3.5" />
            CMS Admin
          </Link>
          <Link
            to="/contact"
            className="text-xs font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-fuchsia hover:shadow-lg hover:shadow-brand-violet/20 px-4 py-2 rounded-xl transition-all flex items-center gap-1 group"
          >
            Hợp tác ngay
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-[73px] left-0 w-full bg-brand-bg/95 border-b border-brand-border py-6 px-6 flex flex-col gap-4 animate-fade-in glass-effect">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium py-2 border-b border-white/5 ${
                isActive(link.path) ? 'text-brand-fuchsia' : 'text-gray-300'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-4">
            <button
              onClick={() => {
                toggleTheme();
                setIsOpen(false);
              }}
              className="text-center font-semibold text-gray-300 border border-brand-border px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Giao diện Sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-brand-violet" />
                  <span>Giao diện Tối</span>
                </>
              )}
            </button>
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="text-center font-semibold text-brand-cyan border border-brand-cyan/30 px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              CMS Admin
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="text-center font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-fuchsia px-4 py-3 rounded-xl transition-all"
            >
              Hợp tác ngay
            </Link>
          </div>
        </div>

      )}
    </nav>
  );
};
export default Navbar;
