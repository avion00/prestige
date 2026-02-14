import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';

const Footer: React.FC = () => {
  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Academics', href: '/academics' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Student Life', href: '/student-life' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ];

  const resources = [
    { label: 'Academic Calendar', href: '/academics/calendar' },
    { label: 'Fee Structure', href: '/admissions/fees' },
    { label: 'Parent Portal', href: '/parent-corner' },
    { label: 'News & Updates', href: '/news' },
    { label: 'Careers', href: '/careers' },
    { label: 'Alumni', href: '/alumni' },
  ];

  const socialLinks = [
    { Icon: Facebook, href: '#', label: 'Facebook' },
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Instagram, href: '#', label: 'Instagram' },
    { Icon: Youtube, href: '#', label: 'Youtube' },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f3c] via-[#0f1629] to-[#0a0d1a]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-secondary/3 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-6 pt-20 pb-12">
        {/* Top Section - CTA Banner */}
        <div className="mb-16 p-8 rounded-2xl bg-gradient-to-r from-secondary/20 via-secondary/10 to-transparent border border-secondary/20 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Join Our Community?
              </h3>
              <p className="text-white/60 text-sm md:text-base">
                Begin your child's journey to excellence with Prestige Academy.
              </p>
            </div>
            <Link
              to="/admissions"
              className="flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Apply Now
              <Send size={18} />
            </Link>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Section */}
          <div className="lg:pr-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center ">
                <img src="/Prestige.png" alt="Prestige Academy Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Prestige Academy</h3>
                <p className="text-sm text-secondary">Excellence in Education</p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-8">
              Nurturing young minds with a blend of traditional values and modern education. 
              Building tomorrow's leaders today.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-secondary hover:text-primary hover:border-secondary transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-secondary to-transparent" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/60 hover:text-secondary hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-secondary to-transparent" />
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/60 hover:text-secondary hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-secondary to-transparent" />
              Contact Us
            </h4>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-secondary" />
                </div>
                <p className="text-sm text-white/60">
                  123 Education Lane, Whitefield,<br />
                  Bangalore, Karnataka 560066
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-secondary" />
                </div>
                <a href="tel:+919876543210" className="text-sm text-white/60 hover:text-secondary transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-secondary" />
                </div>
                <a href="mailto:info@prestigeacademy.edu.in" className="text-sm text-white/60 hover:text-secondary transition-colors">
                  info@prestigeacademy.edu.in
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h5 className="text-sm font-semibold mb-3 text-white">Newsletter</h5>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                />
                <button 
                  type="submit" 
                  className="px-4 py-2.5 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
            <p>© 2024 Prestige Academy. All rights reserved.</p>
            <div className="flex gap-8">
              <Link to="/privacy" className="hover:text-secondary transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-secondary transition-colors">Terms of Use</Link>
              <Link to="/sitemap" className="hover:text-secondary transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
