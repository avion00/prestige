import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, FlaskConical, BookOpen, Dumbbell, Music, Utensils, Bus, Shield, Wifi, Trees, CheckCircle2, Play, MapPin, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import libraryImage from '@/assets/library.jpg';
import sportsImage from '@/assets/sports.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import heroImage from '@/assets/hero-school.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import culturalImage from '@/assets/cultural.jpg';

const Infrastructure: React.FC = () => {
  const facilities = [
    {
      icon: Monitor,
      title: 'Smart Classrooms',
      description: 'All classrooms are equipped with interactive smart boards, projectors, and audio-visual systems for enhanced learning experiences.',
      features: ['Interactive Whiteboards', 'HD Projectors', 'Sound Systems', 'Climate Control'],
      image: classroomImage,
    },
    {
      icon: FlaskConical,
      title: 'Science Laboratories',
      description: 'State-of-the-art Physics, Chemistry, and Biology labs with modern equipment for practical learning.',
      features: ['Physics Lab', 'Chemistry Lab', 'Biology Lab', 'Research Equipment'],
      image: academicsImage,
    },
    {
      icon: Monitor,
      title: 'Computer Labs',
      description: 'Multiple computer labs with latest hardware and software, high-speed internet, and coding facilities.',
      features: ['100+ Computers', 'High-Speed Internet', 'Programming Software', 'Robotics Lab'],
      image: classroomImage,
    },
    {
      icon: BookOpen,
      title: 'Library & Resource Center',
      description: 'A vast collection of books, e-resources, and quiet study spaces for research and reading.',
      features: ['50,000+ Books', 'Digital Library', 'Study Pods', 'Reference Section'],
      image: libraryImage,
    },
    {
      icon: Dumbbell,
      title: 'Sports Complex',
      description: 'Comprehensive sports facilities including indoor and outdoor courts, swimming pool, and gymnasium.',
      features: ['Cricket Ground', 'Swimming Pool', 'Basketball Courts', 'Indoor Stadium'],
      image: sportsImage,
    },
    {
      icon: Music,
      title: 'Performing Arts Center',
      description: 'A 1000-seat auditorium with professional sound and lighting for cultural events and performances.',
      features: ['Main Auditorium', 'Music Rooms', 'Dance Studios', 'Recording Studio'],
      image: culturalImage,
    },
  ];

  const additionalFacilities = [
    { icon: Utensils, title: 'Cafeteria', description: 'Hygienic cafeteria serving nutritious meals' },
    { icon: Bus, title: 'Transport', description: 'GPS-enabled buses covering major routes' },
    { icon: Shield, title: 'Security', description: '24/7 CCTV surveillance and security personnel' },
    { icon: Wifi, title: 'Campus WiFi', description: 'High-speed WiFi across the entire campus' },
    { icon: Trees, title: 'Green Campus', description: 'Eco-friendly campus with gardens and open spaces' },
  ];

  const stats = [
    { value: '15', label: 'Acres Campus', suffix: '' },
    { value: '80', label: 'Smart Classrooms', suffix: '+' },
    { value: '12', label: 'Laboratories', suffix: '' },
    { value: '5', label: 'Sports Arenas', suffix: '' },
  ];

  const highlights = [
    'Solar-powered buildings reducing carbon footprint',
    'Rainwater harvesting system for sustainability',
    'Wheelchair accessible infrastructure throughout',
    'Modern ventilation and air purification systems',
    'Fire safety systems in all buildings',
    'Dedicated medical room with trained staff',
  ];

  return (
    <Layout>
      <PageBanner
        title="Infrastructure"
        subtitle="World-class facilities designed to inspire learning and growth"
        breadcrumbs={[
          { label: 'About', href: '/about' },
          { label: 'Infrastructure' },
        ]}
        backgroundImage={heroImage}
      />

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {stat.value}{stat.suffix}
                </p>
                <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Overview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Building className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Campus Overview</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                A Campus Built for Excellence
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                Our sprawling 15-acre campus is thoughtfully designed to provide an ideal environment for 
                learning, growth, and development. Every facility has been planned keeping in mind 
                the diverse needs of our students.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                The campus features modern architecture that blends seamlessly with natural surroundings, 
                creating a peaceful yet stimulating atmosphere. We continuously invest in upgrading our 
                infrastructure to meet international standards.
              </p>
              <div className="flex items-center gap-4">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-foreground">Bangalore, Karnataka - Premium Location</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src={heroImage}
                alt="Campus"
                className="w-full aspect-square object-cover rounded-2xl shadow-lg"
              />
              <img
                src={libraryImage}
                alt="Library"
                className="w-full aspect-square object-cover rounded-2xl shadow-lg mt-8"
              />
              <img
                src={academicsImage}
                alt="Lab"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-lg"
              />
              <img
                src={sportsImage}
                alt="Sports"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-lg mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Facilities */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Facilities"
            subtitle="Comprehensive infrastructure for holistic development"
            centered
          />
          <div className="space-y-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="relative group">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="bg-card rounded-2xl p-8 border border-border/50 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <facility.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                      {facility.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">{facility.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {facility.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-muted text-foreground text-sm rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Highlights */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Campus Highlights"
                subtitle="Modern amenities for a safe and sustainable environment"
              />
              <div className="grid gap-3">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={culturalImage}
                alt="Campus"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-primary ml-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Facilities */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Additional Amenities"
            subtitle="Everything needed for a safe and comfortable learning environment"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {additionalFacilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-6 text-center border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <facility.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{facility.title}</h4>
                  <p className="text-xs text-muted-foreground">{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Experience Our Campus
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto text-lg">
              Words and pictures can only tell so much. Schedule a visit to experience our 
              world-class facilities firsthand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                Schedule Campus Tour
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/gallery"
                className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
              >
                View Gallery
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Infrastructure;
