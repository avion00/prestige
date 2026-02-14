import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Zap,
  Globe,
  Heart,
  Target,
  Sparkles,
  Users,
  BookOpen,
  Palette,
  Code,
  Music,
  Leaf,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const programs = [
  { 
    icon: Zap, 
    title: 'STEM Excellence', 
    description: 'Advanced science & technology curriculum with hands-on labs and robotics',
    color: 'from-blue-500 to-blue-600',
    students: '500+',
  },
  { 
    icon: Globe, 
    title: 'Global Exposure', 
    description: 'International exchange programs & model UN participation',
    color: 'from-emerald-500 to-emerald-600',
    students: '200+',
  },
  { 
    icon: Heart, 
    title: 'Character Building', 
    description: 'Values, ethics & emotional intelligence development',
    color: 'from-rose-500 to-rose-600',
    students: 'All',
  },
  { 
    icon: Target, 
    title: 'Career Guidance', 
    description: 'Professional counseling & career readiness programs',
    color: 'from-purple-500 to-purple-600',
    students: '800+',
  },
  { 
    icon: Sparkles, 
    title: 'Arts & Culture', 
    description: 'Creative arts, performing arts & cultural programs',
    color: 'from-secondary to-amber-400',
    students: '600+',
  },
  { 
    icon: Users, 
    title: 'Leadership', 
    description: 'Student council, clubs & leadership initiatives',
    color: 'from-indigo-500 to-indigo-600',
    students: '300+',
  },
  { 
    icon: Code, 
    title: 'Coding & AI', 
    description: 'Programming, artificial intelligence & web development',
    color: 'from-cyan-500 to-cyan-600',
    students: '400+',
  },
  { 
    icon: Music, 
    title: 'Music Academy', 
    description: 'Vocal, instrumental & western music training',
    color: 'from-pink-500 to-pink-600',
    students: '250+',
  },
  { 
    icon: Palette, 
    title: 'Visual Arts', 
    description: 'Drawing, painting, sculpture & digital art',
    color: 'from-orange-500 to-orange-600',
    students: '350+',
  },
  { 
    icon: BookOpen, 
    title: 'Language Studies', 
    description: 'French, German, Sanskrit & regional languages',
    color: 'from-teal-500 to-teal-600',
    students: '450+',
  },
  { 
    icon: Leaf, 
    title: 'Environmental Club', 
    description: 'Sustainability projects & eco-awareness programs',
    color: 'from-green-500 to-green-600',
    students: '180+',
  },
  { 
    icon: Target, 
    title: 'Sports Academy', 
    description: 'Professional coaching in 15+ sports disciplines',
    color: 'from-red-500 to-red-600',
    students: '700+',
  },
];

const ProgramsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll('.program-card'),
      { opacity: 0, y: 40, rotationY: -10 },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section className="section-padding bg-muted relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <SectionHeading
            title="Our Programs"
            subtitle="Comprehensive programs designed for 21st-century success"
            centered
          />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" ref={containerRef}>
          {programs.map((program, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              className="program-card bg-card rounded-2xl p-6 shadow-soft group cursor-pointer border border-transparent hover:border-secondary/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <program.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{program.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                    {program.students} Students
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/academics/programs" className="btn-gold inline-flex items-center gap-2 px-8 py-4 text-lg">
            Explore All Programs
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
