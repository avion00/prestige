import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GraduationCap,
  Users,
  Trophy,
  BookOpen,
  Award,
  Globe,
  Building,
  Clock,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: GraduationCap, value: 2500, suffix: '+', label: 'Students Enrolled', color: 'from-blue-500 to-blue-600' },
  { icon: Users, value: 150, suffix: '+', label: 'Expert Faculty', color: 'from-emerald-500 to-emerald-600' },
  { icon: Trophy, value: 98, suffix: '%', label: 'Board Pass Rate', color: 'from-secondary to-amber-400' },
  { icon: BookOpen, value: 25, suffix: '+', label: 'Years of Excellence', color: 'from-purple-500 to-purple-600' },
  { icon: Award, value: 50, suffix: '+', label: 'Awards Won', color: 'from-rose-500 to-rose-600' },
  { icon: Globe, value: 10, suffix: '+', label: 'Partner Schools', color: 'from-cyan-500 to-cyan-600' },
  { icon: Building, value: 15, suffix: '', label: 'Acre Campus', color: 'from-orange-500 to-orange-600' },
  { icon: Clock, value: 100, suffix: '%', label: 'Placement Rate', color: 'from-indigo-500 to-indigo-600' },
];

const StatsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate stats cards
    gsap.fromTo(
      containerRef.current.querySelectorAll('.stat-card'),
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );

    // Counter animations
    countRefs.current.forEach((ref, index) => {
      if (!ref) return;
      
      const stat = stats[index];
      const obj = { val: 0 };
      
      gsap.to(obj, {
        val: stat.value,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref,
          start: 'top 85%',
        },
        onUpdate: () => {
          if (ref) {
            ref.textContent = Math.floor(obj.val).toLocaleString() + stat.suffix;
          }
        },
      });
    });
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-muted via-background to-muted relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={containerRef}>
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Excellence in Numbers
          </h2>
          <div className="gold-accent mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our achievements reflect our commitment to providing the best education
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card group relative bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border/50 overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <p className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-1">
                  <span ref={el => countRefs.current[index] = el}>0</span>
                </p>
                <p className="text-muted-foreground font-medium text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
