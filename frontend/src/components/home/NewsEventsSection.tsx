import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import culturalImage from '@/assets/cultural.jpg';
import sportsImage from '@/assets/sports.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import graduationImage from '@/assets/graduation.jpg';

gsap.registerPlugin(ScrollTrigger);

const news = [
  {
    id: 1,
    title: 'Students Excel in National Science Olympiad',
    excerpt: 'Our students secured 15 gold medals in the prestigious National Science Olympiad, bringing pride to the institution.',
    image: academicsImage,
    date: 'Dec 28, 2024',
    category: 'Achievements',
    readTime: '3 min read',
  },
  {
    id: 2,
    title: 'Annual Sports Day Celebrations',
    excerpt: 'The grand Annual Sports Day witnessed participation from over 2000 students across various athletic events.',
    image: sportsImage,
    date: 'Dec 25, 2024',
    category: 'Events',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'Cultural Fest "Sanskriti 2024" Concludes',
    excerpt: 'The three-day cultural extravaganza showcased incredible talent in music, dance, and dramatic arts.',
    image: culturalImage,
    date: 'Dec 20, 2024',
    category: 'Events',
    readTime: '5 min read',
  },
];

const upcomingEvents = [
  { title: 'Parent-Teacher Meeting', date: 'Jan 5, 2025', time: '10:00 AM' },
  { title: 'Annual Day Celebrations', date: 'Jan 15, 2025', time: '4:00 PM' },
  { title: 'Inter-School Quiz Competition', date: 'Jan 20, 2025', time: '9:00 AM' },
  { title: 'Science Exhibition', date: 'Jan 25, 2025', time: '10:00 AM' },
];

const NewsEventsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll('.news-card'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section className="section-padding bg-muted" ref={containerRef}>
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-12">
          <SectionHeading
            title="News & Events"
            subtitle="Stay updated with the latest happenings at Prestige Academy"
            className="mb-0"
          />
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all group"
          >
            View All News
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {news.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -8 }}
                className="news-card bg-card rounded-2xl overflow-hidden shadow-soft group cursor-pointer border border-border/50 hover:border-secondary/30 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-secondary rounded-full text-secondary-foreground text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">{item.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Upcoming Events Sidebar */}
          <div className="news-card">
            <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50">
              <h3 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-secondary" />
                Upcoming Events
              </h3>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold text-sm">
                        {event.date.split(' ')[1].replace(',', '')}
                      </span>
                      <span className="text-secondary/60 text-xs">
                        {event.date.split(' ')[0]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors line-clamp-1">
                        {event.title}
                      </h4>
                      <p className="text-muted-foreground text-xs mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.time}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
                  </motion.div>
                ))}
              </div>
              <Link
                to="/student-life/events"
                className="mt-6 w-full py-3 border border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-primary-foreground transition-all text-center block"
              >
                View All Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsEventsSection;
