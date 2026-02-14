import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FlaskConical, Calculator, Globe, Palette, Music, GraduationCap, Award, Users, Trophy, Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import academicsImage from '@/assets/academics-lab.jpg';
import libraryImage from '@/assets/library.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import graduationImage from '@/assets/graduation.jpg';

const Academics: React.FC = () => {
  const stats = [
    { value: '98%', label: 'Board Pass Rate' },
    { value: '45+', label: 'Olympiad Medals' },
    { value: '120+', label: 'University Placements' },
    { value: '15', label: 'State Toppers' },
  ];

  const curriculum = [
    {
      level: 'Primary School',
      grades: 'Grades 1-5',
      icon: BookOpen,
      description: 'Building strong foundations through interactive and experiential learning with focus on creativity and curiosity.',
      subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Hindi', 'Art & Craft', 'Physical Education'],
      highlights: ['Activity-based learning', 'Value education', 'Life skills'],
    },
    {
      level: 'Middle School',
      grades: 'Grades 6-8',
      icon: FlaskConical,
      description: 'Developing critical thinking and subject expertise through comprehensive curriculum and practical learning.',
      subjects: ['English', 'Mathematics', 'Science', 'Social Science', 'Hindi', 'Sanskrit/French', 'Computer Science'],
      highlights: ['Lab-based learning', 'Project work', 'Skill development'],
    },
    {
      level: 'Secondary School',
      grades: 'Grades 9-10',
      icon: Calculator,
      description: 'Preparing students for board examinations with focused academic rigor and competitive exam foundation.',
      subjects: ['English', 'Mathematics', 'Science', 'Social Science', 'Hindi', 'Computer Applications'],
      highlights: ['Board exam preparation', 'Career counseling', 'Olympiad training'],
    },
    {
      level: 'Senior Secondary',
      grades: 'Grades 11-12',
      icon: GraduationCap,
      description: 'Specialized streams preparing students for higher education and professional careers.',
      subjects: ['Science Stream', 'Commerce Stream', 'Humanities Stream', 'Elective Subjects'],
      highlights: ['JEE/NEET coaching', 'University prep', 'Internship opportunities'],
    },
  ];

  const departments = [
    { icon: FlaskConical, name: 'Science', description: 'Physics, Chemistry, Biology labs with modern equipment', faculty: 15 },
    { icon: Calculator, name: 'Mathematics', description: 'Problem-solving and analytical thinking development', faculty: 12 },
    { icon: BookOpen, name: 'Languages', description: 'English, Hindi, Sanskrit, and French programs', faculty: 18 },
    { icon: Globe, name: 'Social Sciences', description: 'History, Geography, Political Science, Economics', faculty: 14 },
    { icon: Palette, name: 'Arts', description: 'Visual arts, design, and creative expression', faculty: 6 },
    { icon: Music, name: 'Performing Arts', description: 'Music, dance, and theater programs', faculty: 10 },
  ];

  const programs = [
    {
      title: 'STEM Excellence Program',
      description: 'Advanced curriculum for students passionate about Science, Technology, Engineering, and Mathematics.',
      features: ['Robotics Club', 'Science Olympiad Prep', 'Coding Bootcamps', 'Research Projects'],
      icon: FlaskConical,
    },
    {
      title: 'Language & Literature',
      description: 'Comprehensive language programs fostering communication and literary appreciation.',
      features: ['Creative Writing', 'Debate Society', 'Model UN', 'Multilingual Studies'],
      icon: BookOpen,
    },
    {
      title: 'Sports Academy',
      description: 'Professional coaching and facilities for aspiring athletes.',
      features: ['Cricket Academy', 'Swimming', 'Athletics', 'Basketball'],
      icon: Trophy,
    },
  ];

  const achievements = [
    { title: '100% Results', description: 'Consecutive years of 100% board results', icon: Award },
    { title: 'Top Rankers', description: 'Students securing top ranks in competitive exams', icon: Star },
    { title: 'Expert Faculty', description: '150+ highly qualified teachers', icon: Users },
    { title: 'Global Recognition', description: 'Students placed in top universities worldwide', icon: Globe },
  ];

  return (
    <Layout>
      <PageBanner
        title="Academics"
        subtitle="Excellence in education through innovative curriculum and dedicated teaching"
        breadcrumbs={[{ label: 'Academics' }]}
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

      {/* Curriculum Overview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Curriculum Overview"
            subtitle="A comprehensive CBSE curriculum designed for holistic development"
            centered
          />
          <div className="grid md:grid-cols-2 gap-6">
            {curriculum.map((level, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <level.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-foreground">
                        {level.level}
                      </h3>
                      <p className="text-primary font-medium">{level.grades}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6">{level.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {level.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-muted text-foreground text-sm rounded-full"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border/50">
                    <div className="flex flex-wrap gap-3">
                      {level.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Why Choose Our Academics?"
                subtitle="Setting new standards in education excellence"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                {achievements.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card p-5 rounded-xl border border-border/50"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img src={classroomImage} alt="Classroom" className="w-full h-48 object-cover rounded-2xl" />
              <img src={studentsImage} alt="Students" className="w-full h-48 object-cover rounded-2xl mt-8" />
              <img src={libraryImage} alt="Library" className="w-full h-48 object-cover rounded-2xl" />
              <img src={graduationImage} alt="Graduation" className="w-full h-48 object-cover rounded-2xl mt-8" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Academic Departments"
            subtitle="Expert faculty across all disciplines"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <dept.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-lg font-bold text-foreground mb-1">
                        {dept.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-2">{dept.description}</p>
                      <span className="text-xs text-primary font-medium">{dept.faculty} Faculty Members</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/academics/departments"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              View All Departments
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Special Programs"
            subtitle="Beyond the regular curriculum, we offer specialized programs"
            centered
          />
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group"
              >
                <div className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
                    <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-4">
                      <program.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {program.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{program.description}</p>
                  </div>
                  <div className="p-6">
                    <h4 className="text-sm font-medium text-foreground mb-3">Highlights</h4>
                    <div className="space-y-2">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/academics/programs"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              Explore All Programs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Join Our Academic Community?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Discover how Prestige Academy can help your child achieve academic excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/admissions" 
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                Apply Now
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/academics/calendar"
                className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
              >
                View Academic Calendar
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Academics;
