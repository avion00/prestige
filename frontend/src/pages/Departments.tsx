import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Calculator, BookOpen, Globe, Palette, Music, Monitor, Dumbbell, Users, Award, Star, GraduationCap, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import academicsImage from '@/assets/academics-lab.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import libraryImage from '@/assets/library.jpg';
import culturalImage from '@/assets/cultural.jpg';
import sportsImage from '@/assets/sports.jpg';

const Departments: React.FC = () => {
  const stats = [
    { value: '8', label: 'Departments' },
    { value: '150+', label: 'Faculty Members' },
    { value: '25+', label: 'Subjects Offered' },
    { value: '12', label: 'Specialized Labs' },
  ];

  const departments = [
    {
      icon: FlaskConical,
      name: 'Science Department',
      head: 'Dr. Anand Murthy',
      qualification: 'Ph.D. Physics, IISc',
      description: 'Our Science department comprises dedicated educators passionate about fostering scientific curiosity and research skills.',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
      facilities: ['3 Modern Labs', 'Research Equipment', 'Science Library'],
      faculty: 15,
      achievements: ['State Science Fair Winners', 'KVPY Scholars', 'Olympiad Medalists'],
      image: academicsImage,
    },
    {
      icon: Calculator,
      name: 'Mathematics Department',
      head: 'Mrs. Lakshmi Narayanan',
      qualification: 'M.Sc. Mathematics, IIT Madras',
      description: 'Building strong mathematical foundations and problem-solving skills through innovative teaching methods.',
      subjects: ['Pure Mathematics', 'Applied Mathematics', 'Statistics'],
      facilities: ['Math Lab', 'Computer-Aided Learning', 'Resource Library'],
      faculty: 12,
      achievements: ['Math Olympiad Winners', 'JEE Toppers', 'NTSE Scholars'],
      image: classroomImage,
    },
    {
      icon: BookOpen,
      name: 'Languages Department',
      head: 'Mrs. Sarah Thomas',
      qualification: 'M.A. English Literature, Delhi University',
      description: 'Developing communication skills and literary appreciation across multiple languages.',
      subjects: ['English', 'Hindi', 'Sanskrit', 'French'],
      facilities: ['Language Lab', 'Library', 'AV Room'],
      faculty: 18,
      achievements: ['Debate Champions', 'Creative Writing Awards', 'MUN Excellence'],
      image: libraryImage,
    },
    {
      icon: Globe,
      name: 'Social Sciences Department',
      head: 'Mr. Ramesh Iyer',
      qualification: 'M.A. History, JNU',
      description: 'Nurturing informed citizens with deep understanding of history, geography, and social structures.',
      subjects: ['History', 'Geography', 'Political Science', 'Economics', 'Sociology'],
      facilities: ['Social Science Lab', 'Map Room', 'Resource Center'],
      faculty: 14,
      achievements: ['Quiz Competition Winners', 'Heritage Walk Projects', 'Model UN Delegates'],
      image: classroomImage,
    },
    {
      icon: Monitor,
      name: 'Computer Science Department',
      head: 'Mr. Vikram Reddy',
      qualification: 'M.Tech. CS, IIT Bombay',
      description: 'Preparing students for the digital age with cutting-edge technology education and coding skills.',
      subjects: ['Computer Science', 'Information Technology', 'Artificial Intelligence'],
      facilities: ['3 Computer Labs', 'Robotics Lab', 'Coding Center'],
      faculty: 8,
      achievements: ['Hackathon Winners', 'App Development Awards', 'Robotics Champions'],
      image: classroomImage,
    },
    {
      icon: Palette,
      name: 'Arts Department',
      head: 'Ms. Kavya Menon',
      qualification: 'MFA, MS University Baroda',
      description: 'Fostering creativity and artistic expression through diverse art forms and techniques.',
      subjects: ['Fine Arts', 'Craft', 'Design', 'Digital Art'],
      facilities: ['Art Studio', 'Exhibition Hall', 'Pottery Workshop'],
      faculty: 6,
      achievements: ['State Art Competition Winners', 'National Exhibitions', 'Design Awards'],
      image: culturalImage,
    },
    {
      icon: Music,
      name: 'Performing Arts Department',
      head: 'Mrs. Padmini Rajan',
      qualification: 'MA Music, Madras University',
      description: 'Developing talents in music, dance, and theater through professional training and performance opportunities.',
      subjects: ['Vocal Music', 'Instrumental Music', 'Classical Dance', 'Western Dance', 'Theater'],
      facilities: ['Music Room', 'Dance Studios', 'Recording Studio', 'Auditorium'],
      faculty: 10,
      achievements: ['Cultural Festival Winners', 'State Level Performances', 'Music Competitions'],
      image: culturalImage,
    },
    {
      icon: Dumbbell,
      name: 'Physical Education Department',
      head: 'Mr. Arjun Singh',
      qualification: 'M.P.Ed., NIS Certified Coach',
      description: 'Promoting physical fitness, sportsmanship, and healthy lifestyles through comprehensive sports programs.',
      subjects: ['Physical Education', 'Sports Training', 'Yoga', 'Health Education'],
      facilities: ['Sports Complex', 'Swimming Pool', 'Gymnasium', 'Indoor Stadium'],
      faculty: 8,
      achievements: ['State Champions', 'National Level Athletes', 'District Winners'],
      image: sportsImage,
    },
  ];

  return (
    <Layout>
      <PageBanner
        title="Academic Departments"
        subtitle="Expert faculty across all disciplines driving excellence in education"
        breadcrumbs={[
          { label: 'Academics', href: '/academics' },
          { label: 'Departments' },
        ]}
        backgroundImage={academicsImage}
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
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments List */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Departments"
            subtitle="Specialized teams dedicated to academic excellence"
            centered
          />
          <div className="space-y-6">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                  <div className="grid lg:grid-cols-4 gap-0">
                    {/* Image */}
                    <div className="lg:col-span-1 relative h-48 lg:h-auto overflow-hidden">
                      <img
                        src={dept.image}
                        alt={dept.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-primary/90 to-primary/70" />
                      <div className="absolute inset-0 p-6 flex flex-col justify-end lg:justify-center">
                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                          <dept.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-white">
                          {dept.name}
                        </h3>
                        <div className="flex items-center gap-2 text-white/80 text-sm mt-1">
                          <Users size={14} />
                          <span>{dept.faculty} Faculty</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="lg:col-span-3 p-6 lg:p-8">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <div className="mb-4">
                            <p className="text-sm text-muted-foreground mb-1">Department Head</p>
                            <p className="font-semibold text-foreground">{dept.head}</p>
                            <p className="text-xs text-primary">{dept.qualification}</p>
                          </div>
                          <p className="text-muted-foreground text-sm mb-4">{dept.description}</p>
                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">Subjects</p>
                            <div className="flex flex-wrap gap-2">
                              {dept.subjects.map((subject, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-muted text-foreground text-xs rounded-full"
                                >
                                  {subject}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="mb-4">
                            <p className="text-sm font-medium text-foreground mb-2">Facilities</p>
                            <ul className="space-y-1">
                              {dept.facilities.map((facility, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4 text-primary" />
                                  {facility}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">Achievements</p>
                            <ul className="space-y-1">
                              {dept.achievements.map((achievement, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <Star className="w-4 h-4 text-primary" />
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Highlights */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Our Faculty Excellence
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Our faculty members are not just teachers but mentors, researchers, and industry experts 
              committed to shaping future leaders.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: GraduationCap, label: 'Ph.D. Holders', value: '25+' },
                { icon: Award, label: 'Award Winners', value: '40+' },
                { icon: Star, label: 'Years Experience', value: '15+ Avg' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <item.icon className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="text-sm text-white/80">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Learn More About Our Programs
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Explore our specialized learning programs and academic offerings.
            </p>
            <Link 
              to="/academics/programs" 
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg"
            >
              View Programs
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Departments;
