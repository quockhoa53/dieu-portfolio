import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Youtube, Linkedin, Facebook, ArrowUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';


export const Footer: React.FC = () => {
  const { profile } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-card/60 border-t border-brand-border mt-auto pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* About & Branding */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-fuchsia flex items-center justify-center">
              <span className="font-display font-bold text-white text-base">D</span>
            </div>
            <span className="font-display font-bold text-white tracking-wide text-lg">PHAN DIỆU</span>
          </div>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            {profile.bio}
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-4 mt-2">
            <a href={profile.socials.tiktok} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-fuchsia hover:bg-brand-fuchsia/10 transition-all">
              <span className="font-bold text-xs">𝞃</span>
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-violet hover:bg-brand-violet/10 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={profile.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-pink hover:bg-brand-pink/10 transition-all">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Khám phá</h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">Trang chủ</Link>
            <Link to="/about" className="text-gray-400 hover:text-white text-sm transition-colors">Giới thiệu bản thân</Link>
            <Link to="/portfolio" className="text-gray-400 hover:text-white text-sm transition-colors">Các dự án sáng tạo</Link>
            <Link to="/blog" className="text-gray-400 hover:text-white text-sm transition-colors">Góc chia sẻ blog</Link>
            <Link to="/services" className="text-gray-400 hover:text-white text-sm transition-colors">Dịch vụ & Báo giá</Link>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Liên hệ</h4>
          <div className="flex flex-col gap-3">
            <a href={`mailto:${profile.email}`} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-violet" />
              <span className="truncate">{profile.email}</span>
            </a>
            <a href={`tel:${profile.phone}`} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-fuchsia" />
              <span>{profile.phone}</span>
            </a>
            <div className="text-gray-400 text-sm flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
              <span className="leading-tight">{profile.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Phan Thị Diệu. Đã đăng ký bản quyền. Thiết kế bởi Antigravity AI.
        </p>
        <button
          onClick={scrollToTop}
          className="text-xs text-gray-400 hover:text-white bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-white/10 transition-all"
        >
          Lên đầu trang
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
export default Footer;
