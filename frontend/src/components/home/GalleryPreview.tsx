import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Eye, Play } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import heroImage from '@/assets/hero-school.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import sportsImage from '@/assets/sports.jpg';
import culturalImage from '@/assets/cultural.jpg';
import libraryImage from '@/assets/library.jpg';
import studentsHappyImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: heroImage, title: 'Campus Overview', category: 'Campus' },
  { src: academicsImage, title: 'Science Labs', category: 'Academics' },
  { src: sportsImage, title: 'Sports Complex', category: 'Sports' },
  { src: culturalImage, title: 'Cultural Events', category: 'Events' },
  { src: libraryImage, title: 'Library', category: 'Facilities' },
  { src: studentsHappyImage, title: 'Student Life', category: 'Campus' },
  { src: classroomImage, title: 'Smart Classrooms', category: 'Academics' },
  { src: graduationImage, title: 'Graduation Day', category: 'Events' },
];

const GalleryPreview: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll('.gallery-item'),
      { opacity: 0, scale: 0.85, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-12">
          <SectionHeading
            title="Campus Life"
            subtitle="Glimpses of everyday excellence at Prestige Academy"
            className="mb-0"
          />
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all group"
          >
            View Full Gallery
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6" ref={containerRef}>
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className={`gallery-item relative rounded-2xl overflow-hidden shadow-soft cursor-pointer group ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.title}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  index === 0 ? 'h-full min-h-[300px] md:min-h-[400px]' : 'aspect-square'
                }`}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

              {/* Category Badge */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-3 py-1 bg-secondary/90 rounded-full text-secondary-foreground text-xs font-medium">
                  {image.category}
                </span>
              </div>

              {/* Title & Actions */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center justify-between">
                  <span className="text-primary-foreground font-medium">{image.title}</span>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                    >
                      <Eye className="w-4 h-4 text-white" />
                    </motion.button>
                    {index === 0 && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
                      >
                        <Play className="w-4 h-4 text-secondary-foreground ml-0.5" />
                      </motion.button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gallery Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          {[
            { label: 'Photos', value: '500+' },
            { label: 'Videos', value: '50+' },
            { label: 'Albums', value: '25+' },
            { label: 'Events Covered', value: '100+' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
