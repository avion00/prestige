import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart, Award, Users, BookOpen, GraduationCap, Globe, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import libraryImage from '@/assets/library.jpg';
import sportsImage from '@/assets/sports.jpg';
import culturalImage from '@/assets/cultural.jpg';
import heroSchool from '@/assets/hero-school.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';

const About: React.FC = () => {
  const values = [
    { icon: Heart, title: 'Integrity', description: 'Upholding honesty and moral principles in all endeavors', color: 'from-rose-500 to-pink-500' },
    { icon: Award, title: 'Excellence', description: 'Striving for the highest standards in academics and character', color: 'from-amber-500 to-orange-500' },
    { icon: Users, title: 'Community', description: 'Fostering a supportive and inclusive learning environment', color: 'from-blue-500 to-cyan-500' },
    { icon: BookOpen, title: 'Innovation', description: 'Embracing new ideas and methods in education', color: 'from-emerald-500 to-teal-500' },
  ];

  const stats = [
    { value: 25, suffix: '+', label: 'Years of Excellence', icon: Trophy },
    { value: 2500, suffix: '+', label: 'Happy Students', icon: GraduationCap },
    { value: 150, suffix: '+', label: 'Expert Faculty', icon: Users },
    { value: 98, suffix: '%', label: 'Success Rate', icon: Sparkles },
  ];

  const milestones = [
    { year: '1999', event: 'School Founded', description: 'Started with 200 students and a vision' },
    { year: '2005', event: 'CBSE Affiliation', description: 'Achieved national curriculum recognition' },
    { year: '2010', event: 'New Campus', description: 'State-of-the-art 15-acre campus inaugurated' },
    { year: '2015', event: 'Global Exchange', description: 'International exchange program launched' },
    { year: '2020', event: 'Digital Pioneer', description: 'Comprehensive digital learning initiative' },
    { year: '2024', event: 'Silver Jubilee', description: 'Celebrating 25 years of excellence' },
  ];

  const facilities = [
    { title: 'Smart Classrooms', image: libraryImage, description: 'Interactive learning with digital boards and modern technology' },
    { title: 'Sports Complex', image: sportsImage, description: 'World-class facilities for various indoor and outdoor sports' },
    { title: 'Performing Arts Center', image: culturalImage, description: 'State-of-the-art auditorium for cultural events' },
  ];

  const whyChooseUs = [
    'Experienced faculty with 15+ years average experience',
    'Student-teacher ratio of 20:1 for personalized attention',
    'Holistic development through sports, arts, and academics',
    'Modern infrastructure with smart classrooms',
    'Strong alumni network across 40+ countries',
    'Award-winning extracurricular programs',
  ];

  return (
    <Layout>
      <PageBanner
        title="About Prestige Academy"
        subtitle="A legacy of educational excellence since 1999. We nurture young minds to become tomorrow's leaders through innovative education and holistic development."
        breadcrumbs={[{ label: 'About' }]}
        backgroundImage={heroSchool}
        ctaText="Schedule a Visit"
        ctaLink="/contact"
        secondaryCtaText="View Virtual Tour"
        secondaryCtaLink="/gallery"
      />

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-2">
                  <AnimatedCounter end={stat.value} />{stat.suffix}
                </p>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6">
                Our Story
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                Building Futures Through Quality Education
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                Prestige Academy was founded in 1999 with a vision to provide world-class education 
                that nurtures both academic excellence and character development. What started as 
                a small institution with 200 students has grown into one of Bangalore's most 
                respected educational establishments.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our holistic approach to education integrates rigorous academics with sports, 
                arts, and community service. We believe that true education extends beyond 
                textbooks – it's about developing well-rounded individuals who can contribute 
                positively to society.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Today, we are proud to have over 2,500 students, 150+ dedicated faculty members, 
                and a network of successful alumni across the globe. Our commitment to innovation 
                in education continues to drive our evolution.
              </p>
              <Link
                to="/about/vision-mission"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:shadow-lg transition-all duration-300"
              >
                Our Vision & Mission
                <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <img
                  src={libraryImage}
                  alt="Library"
                  className="rounded-2xl shadow-xl w-full aspect-[4/5] object-cover"
                />
                <div className="rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 p-6 text-center shadow-xl">
                  <p className="font-serif text-4xl font-bold text-secondary-foreground">25+</p>
                  <p className="text-secondary-foreground/80 text-sm">Years of Excellence</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 text-center shadow-xl">
                  <Globe className="w-10 h-10 text-secondary mx-auto mb-2" />
                  <p className="text-primary-foreground/80 text-sm">Global Alumni Network</p>
                </div>
                <img
                  src={classroomImage}
                  alt="Classroom"
                  className="rounded-2xl shadow-xl w-full aspect-[4/5] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={graduationImage}
                alt="Graduation"
                className="rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-6 shadow-xl border border-border">
                <p className="font-serif text-2xl font-bold text-primary">98%</p>
                <p className="text-muted-foreground text-sm">University Placement</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Why Choose Us
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight">
                What Sets Us Apart
              </h2>
              <div className="space-y-4">
                {whyChooseUs.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 bg-card p-4 rounded-xl border border-border"
                  >
                    <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f3c] via-[#0f1629] to-[#0a0d1a]" />
        <div className="absolute inset-0 decorative-pattern opacity-20" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
              Our Purpose
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
              Vision & Mission
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center mb-6 shadow-lg shadow-secondary/20">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/70 leading-relaxed">
                To be a globally recognized institution that nurtures future leaders through 
                innovative education, fostering creativity, critical thinking, and a commitment 
                to excellence in every student. We aspire to create a community of lifelong 
                learners who positively impact the world.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center mb-6 shadow-lg shadow-secondary/20">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-white/70 leading-relaxed">
                To provide a nurturing environment where students discover their potential, 
                develop strong values, and acquire the skills needed to thrive in an 
                ever-changing world while contributing positively to society through 
                compassion, integrity, and excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-8 rounded-2xl shadow-lg border border-border text-center group hover:shadow-xl transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Our Journey"
            subtitle="Key milestones in our 25-year legacy"
            centered
          />
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-all duration-300"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold mb-4">
                    {milestone.year}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {milestone.event}
                  </h3>
                  <p className="text-muted-foreground text-sm">{milestone.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="World-Class Facilities"
            subtitle="Modern infrastructure designed for optimal learning"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border group hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/about/infrastructure"
              className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-secondary/20 transition-all duration-300"
            >
              View All Facilities
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary" />
        <div className="absolute inset-0 decorative-pattern opacity-20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto text-lg">
              Schedule a campus visit to experience our facilities and meet our faculty firsthand.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300"
              >
                Schedule a Visit
                <ArrowRight size={18} />
              </Link>
              <Link 
                to="/admissions" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-primary-foreground font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
