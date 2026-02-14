import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, MapPin, Phone, Mail, Clock } from 'lucide-react';
import graduationImage from '@/assets/graduation.jpg';

gsap.registerPlugin(ScrollTrigger);

const VideoSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.video-animate'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section className="py-24 bg-primary relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 decorative-pattern opacity-10" />
      
      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 left-10 w-24 h-24 border border-secondary/20 rounded-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-10 w-32 h-32 border border-primary-foreground/10 rounded-full"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="video-animate inline-block text-secondary font-semibold text-sm tracking-wider uppercase mb-4">
              Virtual Campus Tour
            </span>
            <h2 className="video-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Experience Our Campus
            </h2>
            <div className="video-animate gold-accent mb-6" />
            <p className="video-animate text-primary-foreground/90 text-lg mb-8 leading-relaxed">
              Take a virtual tour of our 15-acre campus featuring world-class facilities, 
              smart classrooms, sports complexes, and more. See where future leaders learn, 
              grow, and thrive.
            </p>

            {/* Contact Info */}
            <div className="video-animate grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                <MapPin className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-primary-foreground/60 text-xs">Location</p>
                  <p className="text-primary-foreground font-medium text-sm">Whitefield, Bangalore</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                <Phone className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-primary-foreground/60 text-xs">Phone</p>
                  <p className="text-primary-foreground font-medium text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                <Mail className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-primary-foreground/60 text-xs">Email</p>
                  <p className="text-primary-foreground font-medium text-sm">info@prestige.edu</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                <Clock className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-primary-foreground/60 text-xs">Office Hours</p>
                  <p className="text-primary-foreground font-medium text-sm">Mon-Sat: 8AM - 4PM</p>
                </div>
              </div>
            </div>

            <div className="video-animate flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold px-6 py-3"
              >
                Schedule a Visit
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border-2 border-primary-foreground/30 text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                Download Brochure
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="video-animate relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-strong aspect-video bg-accent/30 group">
              <img
                src={graduationImage}
                alt="Campus Tour"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/40 transition-colors" />
              
              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative">
                  {/* Pulse rings */}
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 w-24 h-24 rounded-full bg-secondary/30"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="absolute inset-0 w-24 h-24 rounded-full bg-secondary/20"
                  />
                  
                  <div className="relative w-24 h-24 rounded-full bg-secondary flex items-center justify-center shadow-gold">
                    <Play className="w-10 h-10 text-secondary-foreground ml-1" />
                  </div>
                </div>
              </motion.button>

              {/* Video duration badge */}
              <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 rounded-full backdrop-blur-sm">
                <span className="text-white text-sm font-medium">3:45</span>
              </div>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 w-20 h-20 bg-secondary rounded-2xl shadow-gold -z-10"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-accent rounded-xl -z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
