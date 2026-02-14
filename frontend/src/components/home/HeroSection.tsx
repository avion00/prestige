import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import {
  ArrowRight,
  Play,
  Award,
  Star,
  Globe,
  Sparkles,
  GraduationCap,
  Trophy,
  Users,
  BookOpen,
} from 'lucide-react';
import HeroScene from '@/components/3d/HeroScene';
import heroImage from '@/assets/hero-school.jpg';
import studentsHappyImage from '@/assets/students-happy.jpg';

const HeroSection: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const textRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP animations for hero text
    if (textRef.current) {
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.fromTo(
        textRef.current.querySelectorAll('.hero-animate'),
        { opacity: 0, y: 50, rotationX: -15 },
        { 
          opacity: 1, 
          y: 0, 
          rotationX: 0,
          duration: 0.8, 
          stagger: 0.15,
          ease: 'power3.out'
        }
      );
    }

    // Animate trust badges
    if (badgesRef.current) {
      gsap.fromTo(
        badgesRef.current.querySelectorAll('.trust-badge'),
        { opacity: 0, scale: 0.8, y: 20 },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0,
          duration: 0.5, 
          stagger: 0.1,
          delay: 1.2,
          ease: 'back.out(1.7)'
        }
      );
    }

    // Animate particles
    if (particlesRef.current) {
      const particles = particlesRef.current.querySelectorAll('.particle');
      particles.forEach((particle, i) => {
        gsap.to(particle, {
          y: -window.innerHeight - 100,
          x: `+=${Math.random() * 200 - 100}`,
          duration: Math.random() * 10 + 15,
          repeat: -1,
          delay: Math.random() * 5,
          ease: 'none',
        });
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          opacity: heroOpacity,
          scale: heroScale,
        }}
      />
      
      {/* 3D Scene */}
      <HeroScene />
      
      {/* Multi-layer Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-primary/60" />
      <div className="absolute inset-0 decorative-pattern opacity-10" />
      
      {/* Animated Particles Effect */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle absolute rounded-full"
            style={{
              width: Math.random() * 8 + 4,
              height: Math.random() * 8 + 4,
              background: i % 2 === 0 ? 'hsl(var(--secondary) / 0.4)' : 'hsl(var(--primary-foreground) / 0.2)',
              left: `${Math.random() * 100}%`,
              top: `${window.innerHeight + 50}px`,
            }}
          />
        ))}
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            rotate: 360,
            y: [0, -20, 0],
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute top-20 right-20 w-32 h-32 border-2 border-secondary/20 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
            scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-40 left-10 w-24 h-24 border border-primary-foreground/10 rounded-lg"
        />
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 right-1/4 w-16 h-16 bg-secondary/10 rounded-full blur-xl"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={textRef}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hero-animate inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/20 border border-secondary/30 mb-6 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-secondary animate-pulse" />
              <span className="text-secondary text-sm font-semibold tracking-wide">Admissions Open 2025-26</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </motion.div>
            
            <h1 className="hero-animate font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-6 leading-[1.1]">
              Shaping Future
              <span className="block text-gradient-gold drop-shadow-lg">Leaders Today</span>
            </h1>
            
            <p className="hero-animate text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-xl leading-relaxed">
              Where academic excellence meets character development. Join Karnataka's 
              premier institution preparing students for global success since 1999.
            </p>
            
            <div className="hero-animate flex flex-col sm:flex-row gap-4 mb-10">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link 
                  to="/admissions" 
                  className="btn-gold inline-flex items-center justify-center gap-2 text-lg px-8 py-4 shadow-gold"
                >
                  Apply for 2025-26
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <button className="px-8 py-4 bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/30 text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/20 transition-all duration-300 inline-flex items-center gap-2">
                  <Play size={18} className="fill-current" />
                  Watch Video
                </button>
              </motion.div>
            </div>

            {/* Trust Badges */}
            <div ref={badgesRef} className="flex flex-wrap items-center gap-6 pt-6 border-t border-primary-foreground/20">
              <div className="trust-badge flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                <Award className="w-5 h-5 text-secondary" />
                <span className="text-primary-foreground/90 text-sm font-medium">CBSE Affiliated</span>
              </div>
              <div className="trust-badge flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                <Star className="w-5 h-5 text-secondary" />
                <span className="text-primary-foreground/90 text-sm font-medium">A+ Rated</span>
              </div>
              <div className="trust-badge flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                <Globe className="w-5 h-5 text-secondary" />
                <span className="text-primary-foreground/90 text-sm font-medium">Global Network</span>
              </div>
            </div>
          </div>

          {/* Hero Right - Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full h-[550px]">
              {/* Main Image Card */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-0 w-80 h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20"
              >
                <img src={studentsHappyImage} alt="Happy Students" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </motion.div>
              
              {/* Stats Card 1 */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-52 left-0 bg-card/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-border/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-amber-400 flex items-center justify-center shadow-gold">
                    <GraduationCap className="w-7 h-7 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-bold text-foreground">2500+</p>
                    <p className="text-muted-foreground text-sm">Happy Students</p>
                  </div>
                </div>
              </motion.div>

              {/* Stats Card 2 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-20 left-16 bg-card/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-400 flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-bold text-foreground">150+</p>
                    <p className="text-muted-foreground text-xs">Expert Faculty</p>
                  </div>
                </div>
              </motion.div>

              {/* Achievement Badge */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 2, 0, -2, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute bottom-16 right-10 bg-gradient-to-br from-secondary to-amber-400 rounded-2xl p-5 shadow-gold"
              >
                <div className="flex items-center gap-3">
                  <Trophy className="w-10 h-10 text-secondary-foreground" />
                  <div>
                    <p className="font-bold text-secondary-foreground text-lg">Best School</p>
                    <p className="text-secondary-foreground/80 text-sm">Karnataka 2024</p>
                  </div>
                </div>
              </motion.div>

              {/* Pass Rate Badge */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-40 left-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-4 shadow-lg"
              >
                <div className="text-center">
                  <p className="font-serif text-2xl font-bold text-white">98%</p>
                  <p className="text-white/80 text-xs">Pass Rate</p>
                </div>
              </motion.div>

              {/* Experience Badge */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute bottom-0 right-32 bg-card/95 backdrop-blur-md rounded-xl p-3 shadow-xl border border-border/50"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="text-sm font-semibold text-foreground">25+ Years</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-primary-foreground/60 text-xs uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-secondary rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
