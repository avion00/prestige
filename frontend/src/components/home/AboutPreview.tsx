import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Star,
  Heart,
  Users,
  Zap,
  Globe,
  CheckCircle2,
  Quote,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import principalImage from '@/assets/principal.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import libraryImage from '@/assets/library.jpg';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { label: 'Holistic Development', icon: Heart },
  { label: 'World-Class Faculty', icon: Users },
  { label: 'Modern Infrastructure', icon: Zap },
  { label: 'Global Opportunities', icon: Globe },
];

const values = [
  'Student-centered learning approach',
  'Character building & moral values',
  'Innovation & creativity',
  'Environmental consciousness',
  'Community engagement',
  'Digital literacy',
];

const AboutPreview: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animate content
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.about-animate'),
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );

    // Animate images
    if (imagesRef.current) {
      gsap.fromTo(
        imagesRef.current.querySelectorAll('.about-image'),
        { opacity: 0, scale: 0.9, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imagesRef.current,
            start: 'top 75%',
          },
        }
      );
    }
  }, []);

  return (
    <section className="section-padding bg-background overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="about-animate inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Established 1999 • 25+ Years of Excellence
            </div>
            
            <h2 className="about-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              Welcome to <span className="text-gradient-gold">Prestige Academy</span>
            </h2>
            <p className="about-animate text-lg text-muted-foreground mb-2">
              Where tradition meets innovation in education
            </p>
            <div className="about-animate gold-accent mb-6" />
            
            <p className="about-animate text-muted-foreground mb-6 leading-relaxed text-lg">
              For over two decades, Prestige Academy has been the cornerstone of educational 
              excellence in Bangalore. Our commitment to nurturing well-rounded individuals 
              has produced generations of successful alumni who lead in their respective fields.
            </p>
            
            <p className="about-animate text-muted-foreground mb-8 leading-relaxed">
              We believe in fostering curiosity, creativity, and character alongside academic excellence. 
              Our state-of-the-art facilities, experienced faculty, and innovative teaching methods 
              create an environment where every student can thrive.
            </p>

            {/* Features Grid */}
            <div className="about-animate grid grid-cols-2 gap-4 mb-8">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border/50 hover:border-secondary/30 hover:bg-muted transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{item.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Values List */}
            <div className="about-animate grid grid-cols-2 gap-3 mb-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">{value}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="about-animate inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-lg group"
            >
              Discover Our Story
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="relative" ref={imagesRef}>
            {/* Main Principal Image */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="about-image relative z-10 rounded-3xl overflow-hidden shadow-strong"
            >
              <img
                src={principalImage}
                alt="School Principal"
                className="w-full aspect-[4/5] object-cover"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-md p-6 rounded-2xl shadow-medium border border-border/50"
              >
                <Quote className="w-6 h-6 text-secondary mb-2" />
                <p className="text-muted-foreground text-sm italic mb-3">
                  "Education is the passport to the future, for tomorrow belongs to those who prepare for it today."
                </p>
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-serif text-lg font-bold text-foreground">Dr. Rajesh Sharma</p>
                    <p className="text-secondary font-medium text-sm">Principal, Ph.D. in Education</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Secondary Images */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="about-image absolute -bottom-8 -left-8 w-40 h-40 rounded-2xl overflow-hidden shadow-medium border-4 border-background z-20"
            >
              <img src={classroomImage} alt="Modern Classroom" className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="about-image absolute top-20 -right-8 w-36 h-36 rounded-2xl overflow-hidden shadow-medium border-4 border-background z-20"
            >
              <img src={libraryImage} alt="Library" className="w-full h-full object-cover" />
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-secondary/10 rounded-3xl -z-10" />
            <div className="absolute -top-8 -right-12 w-36 h-36 bg-primary/10 rounded-3xl -z-10" />
            <div className="absolute top-1/2 -left-16 w-8 h-8 bg-secondary rounded-full -z-10 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
