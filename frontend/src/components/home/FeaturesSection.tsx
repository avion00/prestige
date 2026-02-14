import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import classroomImage from '@/assets/classroom-modern.jpg';
import sportsImage from '@/assets/sports.jpg';
import culturalImage from '@/assets/cultural.jpg';
import libraryImage from '@/assets/library.jpg';
import academicsImage from '@/assets/academics-lab.jpg';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Smart Learning Environment',
    description: 'AI-powered classrooms with interactive digital boards, personalized learning paths, and real-time progress tracking. Our technology-enabled learning spaces ensure every student gets the attention they deserve.',
    image: classroomImage,
    stats: '100% Digital Classrooms',
    highlights: ['Interactive Smart Boards', 'AI-powered Analytics', 'Personalized Learning', 'Real-time Progress Tracking'],
  },
  {
    title: 'World-Class Sports Facilities',
    description: 'Olympic-standard facilities with professional coaching staff. From cricket to swimming, our sports program nurtures athletic talent and instills values of teamwork, discipline, and perseverance.',
    image: sportsImage,
    stats: '15+ Sports Offered',
    highlights: ['Olympic Pool', 'Professional Coaches', 'Inter-school Competitions', 'Fitness Programs'],
  },
  {
    title: 'Rich Cultural Heritage',
    description: 'Celebrating diversity through comprehensive cultural programs. Our students learn traditional and modern arts, participate in inter-school competitions, and develop appreciation for global cultures.',
    image: culturalImage,
    stats: '50+ Events Annually',
    highlights: ['Annual Fest', 'Music & Dance Academy', 'Drama Club', 'Art Exhibitions'],
  },
  {
    title: 'State-of-the-Art Library',
    description: 'Our library houses over 50,000 books, digital resources, and quiet study areas. With dedicated research sections and reading programs, we cultivate a lifelong love for learning.',
    image: libraryImage,
    stats: '50,000+ Books',
    highlights: ['Digital Resources', 'Research Section', 'Reading Programs', 'Quiet Study Zones'],
  },
  {
    title: 'Advanced Science Labs',
    description: 'Fully equipped laboratories for physics, chemistry, biology, and computer science. Our hands-on approach to science education prepares students for competitive exams and future careers.',
    image: academicsImage,
    stats: '10+ Specialized Labs',
    highlights: ['Physics & Chemistry Labs', 'Biology Research Center', 'Robotics Lab', 'Computer Labs'],
  },
];

const FeaturesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.querySelectorAll('.feature-item').forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
          },
        }
      );
    });
  }, []);

  return (
    <section className="section-padding bg-background" ref={containerRef}>
      <div className="container mx-auto">
        <SectionHeading
          title="Why Choose Prestige Academy"
          subtitle="Experience the difference that sets us apart from other institutions"
          centered
        />

        <div className="space-y-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-item"
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-3xl overflow-hidden shadow-strong group"
                  >
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent" />
                    
                    {/* Stats Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="absolute bottom-6 left-6"
                    >
                      <span className="px-5 py-2.5 bg-secondary rounded-full text-secondary-foreground font-bold text-sm shadow-gold">
                        {feature.stats}
                      </span>
                    </motion.div>

                    {/* Play button for video feel */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40">
                        <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="text-secondary font-semibold text-sm tracking-wider uppercase mb-2 block">
                    Feature {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {feature.title}
                  </h3>
                  <div className="gold-accent mb-6" />
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  <ul className="grid grid-cols-2 gap-3 mb-8">
                    {feature.highlights.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                        <span className="text-foreground text-sm font-medium">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Learn More
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
