import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, FlaskConical, Languages, Music, Trophy, Globe, Lightbulb, Users, CheckCircle, Star, Target, BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import academicsImage from '@/assets/academics-lab.jpg';
import culturalImage from '@/assets/cultural.jpg';
import sportsImage from '@/assets/sports.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';

const LearningPrograms: React.FC = () => {
  const stats = [
    { value: '12+', label: 'Special Programs' },
    { value: '500+', label: 'Students Enrolled' },
    { value: '50+', label: 'Expert Trainers' },
    { value: '100+', label: 'Awards Won' },
  ];

  const specialPrograms = [
    {
      icon: Code,
      title: 'STEM Excellence Program',
      description: 'Advanced curriculum for students passionate about Science, Technology, Engineering, and Mathematics.',
      image: academicsImage,
      eligibility: 'Grades 6-12 with aptitude test',
      duration: 'Year-round program',
      highlights: [
        'Advanced Math and Science curriculum',
        'Robotics and AI workshops',
        'Coding bootcamps and hackathons',
        'Science research projects',
        'Olympiad preparation',
        'Industry expert sessions',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Languages,
      title: 'Language & Literature Program',
      description: 'Comprehensive language programs fostering communication skills and literary appreciation.',
      image: culturalImage,
      eligibility: 'All grades',
      duration: 'Year-round program',
      highlights: [
        'Creative writing workshops',
        'Debate and public speaking',
        'Model United Nations',
        'Multilingual studies',
        'Literature appreciation',
        'Journalism club',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Trophy,
      title: 'Sports Excellence Academy',
      description: 'Professional coaching and competitive training for aspiring athletes.',
      image: sportsImage,
      eligibility: 'Grades 4-12 with trials',
      duration: 'Year-round with summer camps',
      highlights: [
        'Cricket coaching academy',
        'Swimming training program',
        'Athletics development',
        'Basketball and football',
        'Competitive tournaments',
        'Fitness and nutrition guidance',
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Music,
      title: 'Performing Arts Program',
      description: 'Nurturing talent in music, dance, and theater through professional training.',
      image: culturalImage,
      eligibility: 'All grades',
      duration: 'Year-round with seasonal performances',
      highlights: [
        'Classical and western music',
        'Indian classical dance',
        'Contemporary dance forms',
        'Theater and drama',
        'Annual productions',
        'External competitions',
      ],
      color: 'from-orange-500 to-red-500',
    },
  ];

  const enrichmentPrograms = [
    {
      icon: Globe,
      title: 'Global Exchange Program',
      description: 'International exposure through student exchange and virtual collaborations with partner schools worldwide.',
      features: ['Cultural exchange visits', 'Virtual classrooms', 'International projects'],
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Entrepreneurship',
      description: 'Developing business acumen and innovative thinking through startup simulations and projects.',
      features: ['Business plan competitions', 'Startup incubation', 'Industry mentorship'],
    },
    {
      icon: Users,
      title: 'Leadership Development',
      description: 'Building future leaders through student council, prefect system, and leadership workshops.',
      features: ['Student council elections', 'Leadership camps', 'Community projects'],
    },
    {
      icon: FlaskConical,
      title: 'Research & Discovery',
      description: 'Encouraging scientific inquiry through guided research projects and collaborations.',
      features: ['Science fair projects', 'University collaborations', 'Publication opportunities'],
    },
  ];

  const academicSupport = [
    { title: 'Remedial Classes', description: 'Extra support for students needing academic assistance', icon: BookOpen },
    { title: 'Gifted Program', description: 'Accelerated learning for advanced students', icon: Star },
    { title: 'Peer Tutoring', description: 'Student-to-student learning support', icon: Users },
    { title: 'Study Skills Workshop', description: 'Effective learning strategies and time management', icon: Target },
    { title: 'Exam Preparation', description: 'Focused preparation for board and competitive exams', icon: CheckCircle },
    { title: 'Career Counseling', description: 'Guidance for higher education and career choices', icon: Sparkles },
  ];

  return (
    <Layout>
      <PageBanner
        title="Learning Programs"
        subtitle="Specialized programs designed to nurture talents and develop skills"
        breadcrumbs={[
          { label: 'Academics', href: '/academics' },
          { label: 'Learning Programs' },
        ]}
        backgroundImage={studentsImage}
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

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Beyond Regular Curriculum"
                subtitle="Discover your true potential with our specialized programs"
              />
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Prestige Academy, we believe every student has unique talents waiting to be discovered. 
                Our specialized learning programs go beyond the regular curriculum to provide 
                students with opportunities to explore their interests, develop specialized skills, 
                and achieve excellence in their chosen fields.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Whether it's STEM, arts, sports, or leadership, we have programs designed to nurture 
                every talent and prepare students for future success.
              </p>
              <div className="flex flex-wrap gap-3">
                {['STEM', 'Arts', 'Sports', 'Leadership', 'Languages'].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img src={academicsImage} alt="STEM" className="w-full h-40 object-cover rounded-2xl" />
              <img src={culturalImage} alt="Arts" className="w-full h-40 object-cover rounded-2xl mt-8" />
              <img src={sportsImage} alt="Sports" className="w-full h-40 object-cover rounded-2xl" />
              <img src={classroomImage} alt="Learning" className="w-full h-40 object-cover rounded-2xl mt-8" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Specialized Programs"
            subtitle="Intensive programs for focused skill development"
            centered
          />
          <div className="space-y-8">
            {specialPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-card border border-border/50 hover:shadow-2xl transition-all duration-500 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}>
                  <div className={`relative h-64 lg:h-auto overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r ${program.color} opacity-80`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white p-6">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                          <program.icon className="w-8 h-8" />
                        </div>
                        <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2">{program.title}</h3>
                        <p className="text-white/90 text-sm max-w-xs mx-auto">{program.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className={`p-8 lg:p-10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-muted rounded-xl p-4">
                        <p className="text-xs text-muted-foreground mb-1">Eligibility</p>
                        <p className="text-sm font-medium text-foreground">{program.eligibility}</p>
                      </div>
                      <div className="bg-muted rounded-xl p-4">
                        <p className="text-xs text-muted-foreground mb-1">Duration</p>
                        <p className="text-sm font-medium text-foreground">{program.duration}</p>
                      </div>
                    </div>
                    <h4 className="font-semibold text-foreground mb-4">Program Highlights</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {program.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{highlight}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-border/50">
                      <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                        Enquire Now
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrichment Programs */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Enrichment Programs"
            subtitle="Additional opportunities for growth and exploration"
            centered
          />
          <div className="grid md:grid-cols-2 gap-6">
            {enrichmentPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <program.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        {program.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">{program.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {program.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-muted text-foreground text-xs rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Support */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Academic Support Services
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              We ensure no student is left behind with comprehensive academic support programs.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {academicSupport.map((support, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <support.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{support.title}</h4>
                    <p className="text-white/80 text-sm">{support.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Interested in Our Programs?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact us to learn more about enrollment and eligibility for our specialized programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/admissions" 
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg"
              >
                Apply Now
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default LearningPrograms;
