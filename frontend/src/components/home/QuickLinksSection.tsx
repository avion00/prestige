import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  BookOpen,
  Clock,
  FileText,
  Phone,
  GraduationCap,
  ChevronRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { 
    icon: Calendar, 
    title: 'Academic Calendar', 
    description: 'View important dates & events', 
    href: '/academics/calendar', 
    color: 'from-blue-500 to-blue-600' 
  },
  { 
    icon: BookOpen, 
    title: 'Admissions 2025-26', 
    description: 'Apply now - Limited seats available', 
    href: '/admissions', 
    color: 'from-secondary to-amber-500' 
  },
  { 
    icon: Clock, 
    title: 'Virtual Campus Tour', 
    description: 'Explore our world-class facilities', 
    href: '/about/infrastructure', 
    color: 'from-emerald-500 to-emerald-600' 
  },
  { 
    icon: FileText, 
    title: 'Fee Structure', 
    description: 'Transparent fee details', 
    href: '/admissions/fees', 
    color: 'from-purple-500 to-purple-600' 
  },
  { 
    icon: GraduationCap, 
    title: 'Programs', 
    description: 'Explore our curriculum', 
    href: '/academics/programs', 
    color: 'from-rose-500 to-rose-600' 
  },
  { 
    icon: Phone, 
    title: 'Contact Us', 
    description: 'Get in touch with us', 
    href: '/contact', 
    color: 'from-cyan-500 to-cyan-600' 
  },
];

const QuickLinksSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll('.quick-link-card'),
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
      }
    );
  }, []);

  return (
    <section className="py-8 bg-gradient-to-b from-muted to-background relative -mt-6 z-10">
      <div className="container mx-auto px-4" ref={containerRef}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((link, index) => (
            <motion.div key={index} whileHover={{ y: -5 }} className="quick-link-card">
              <Link
                to={link.href}
                className="group flex flex-col items-center p-5 bg-card/80 backdrop-blur-sm rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 border border-border/50 hover:border-secondary/30 h-full"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-md mb-3`}>
                  <link.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-center text-sm group-hover:text-primary transition-colors mb-1">
                  {link.title}
                </h3>
                <p className="text-xs text-muted-foreground text-center line-clamp-2">
                  {link.description}
                </p>
                <ChevronRight className="w-4 h-4 text-muted-foreground mt-2 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
