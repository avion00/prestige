import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Globe,
  Trophy,
  Star,
  Medal,
  Crown,
  Target,
  Sparkles,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  { icon: Award, title: 'Best CBSE School', subtitle: 'Karnataka 2024', color: 'from-yellow-400 to-yellow-500' },
  { icon: Globe, title: 'International Exchange', subtitle: '10+ Partner Schools', color: 'from-blue-400 to-blue-500' },
  { icon: Trophy, title: 'State Champions', subtitle: 'Sports & Academics', color: 'from-emerald-400 to-emerald-500' },
  { icon: Star, title: 'A+ NAAC Rating', subtitle: 'Quality Education', color: 'from-purple-400 to-purple-500' },
  { icon: Medal, title: 'Green School Award', subtitle: 'Environmental Excellence', color: 'from-green-400 to-green-500' },
  { icon: Crown, title: 'Innovation Award', subtitle: 'EdTech Excellence 2024', color: 'from-rose-400 to-rose-500' },
  { icon: Target, title: '100% Results', subtitle: 'Board Examinations', color: 'from-cyan-400 to-cyan-500' },
  { icon: Sparkles, title: 'Cultural Champion', subtitle: 'State Level Arts', color: 'from-orange-400 to-orange-500' },
];

const recentAchievements = [
  { title: 'National Science Olympiad', students: '15 Gold Medals', year: '2024' },
  { title: 'Inter-School Debate Championship', students: '1st Place', year: '2024' },
  { title: 'State-Level Swimming Competition', students: '8 Medals', year: '2024' },
  { title: 'CBSE Mathematics Excellence', students: '20 Distinctions', year: '2024' },
  { title: 'National Art Competition', students: '5 Winners', year: '2024' },
  { title: 'Robotics Championship', students: '2nd Place National', year: '2024' },
];

const AchievementsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll('.achievement-card'),
      { opacity: 0, scale: 0.8, rotationY: -20 },
      {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );

    // Marquee animation
    if (marqueeRef.current) {
      const marqueeContent = marqueeRef.current.querySelector('.marquee-content');
      if (marqueeContent) {
        gsap.to(marqueeContent, {
          xPercent: -50,
          duration: 30,
          repeat: -1,
          ease: 'linear',
        });
      }
    }
  }, []);

  return (
    <section className="py-20 hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 decorative-pattern opacity-20" />
      
      {/* Floating shapes */}
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-20 left-20 w-32 h-32 border border-secondary/20 rounded-full"
      />
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [360, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-20 right-20 w-24 h-24 border border-primary-foreground/10 rounded-lg"
      />

      <div className="container mx-auto px-4 relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Awards & Recognition
          </h2>
          <div className="gold-accent mx-auto mb-4" />
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Our commitment to excellence has been recognized by prestigious institutions
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.05 }}
              className="achievement-card bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-6 text-center border border-primary-foreground/20 hover:border-secondary/50 transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <achievement.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-primary-foreground text-lg mb-1">{achievement.title}</h4>
              <p className="text-primary-foreground/70 text-sm">{achievement.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Achievements Marquee */}
        <div className="bg-primary-foreground/5 rounded-2xl p-6 backdrop-blur-sm border border-primary-foreground/10" ref={marqueeRef}>
          <h3 className="text-center text-primary-foreground font-semibold mb-6">Recent Achievements 2024</h3>
          <div className="overflow-hidden">
            <div className="marquee-content flex gap-8 whitespace-nowrap">
              {[...recentAchievements, ...recentAchievements].map((item, index) => (
                <div key={index} className="flex items-center gap-4 px-6 py-3 bg-primary-foreground/10 rounded-full">
                  <Trophy className="w-5 h-5 text-secondary" />
                  <div className="flex items-center gap-2">
                    <span className="text-primary-foreground font-medium">{item.title}</span>
                    <span className="text-secondary text-sm">• {item.students}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
