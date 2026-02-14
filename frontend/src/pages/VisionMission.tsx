import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Compass, Heart, Award, Users, BookOpen, Globe, Lightbulb, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import graduationImage from '@/assets/graduation.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import libraryImage from '@/assets/library.jpg';

const VisionMission: React.FC = () => {
  const coreValues = [
    { icon: Heart, title: 'Integrity', description: 'We uphold honesty, ethics, and moral principles in all our endeavors, building trust and respect within our community.' },
    { icon: Award, title: 'Excellence', description: 'We strive for the highest standards in academics, character development, and all aspects of school life.' },
    { icon: Users, title: 'Inclusivity', description: 'We celebrate diversity and create an inclusive environment where every student feels valued and respected.' },
    { icon: BookOpen, title: 'Lifelong Learning', description: 'We foster curiosity and a love for learning that extends beyond the classroom and throughout life.' },
    { icon: Globe, title: 'Global Citizenship', description: 'We prepare students to be responsible, compassionate citizens who contribute positively to society.' },
    { icon: Lightbulb, title: 'Innovation', description: 'We embrace creativity and new ideas, encouraging students to think critically and solve problems.' },
  ];

  const objectives = [
    'Provide a safe, nurturing, and stimulating learning environment',
    'Develop critical thinking, creativity, and problem-solving skills',
    'Foster physical fitness, mental well-being, and emotional intelligence',
    'Instill strong moral values and ethical decision-making abilities',
    'Prepare students for higher education and successful careers',
    'Promote environmental awareness and sustainable practices',
    'Encourage community service and social responsibility',
    'Celebrate cultural diversity and promote global understanding',
  ];

  const milestones = [
    { year: '1998', title: 'Foundation', description: 'Prestige Academy was established with a vision for excellence' },
    { year: '2005', title: 'CBSE Affiliation', description: 'Received affiliation from CBSE for academic programs' },
    { year: '2012', title: 'Campus Expansion', description: 'New state-of-the-art campus inaugurated' },
    { year: '2023', title: 'Silver Jubilee', description: 'Celebrating 25 years of educational excellence' },
  ];

  return (
    <Layout>
      <PageBanner
        title="Vision & Mission"
        subtitle="Guiding principles that shape our educational philosophy"
        breadcrumbs={[
          { label: 'About', href: '/about' },
          { label: 'Vision & Mission' },
        ]}
        backgroundImage={graduationImage}
      />

      {/* Stats Bar */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '25+', label: 'Years of Excellence' },
              { value: '10K+', label: 'Alumni Network' },
              { value: '100%', label: 'Value-Based Education' },
              { value: '50+', label: 'Awards Won' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Eye className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Our Vision</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Shaping Tomorrow's Leaders Today
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                To be a globally recognized institution of excellence that nurtures future leaders, 
                innovators, and responsible global citizens through transformative education that 
                balances academic rigor with character development.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We envision a school where every student discovers their unique potential, develops 
                a passion for learning, and graduates equipped with the knowledge, skills, and values 
                needed to thrive in an ever-changing world and contribute meaningfully to society.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Academic Excellence', 'Character Building', 'Global Mindset'].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-muted rounded-full text-sm text-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative">
                <img
                  src={studentsImage}
                  alt="Students"
                  className="w-full rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl max-w-xs">
                  <Sparkles className="w-8 h-8 mb-3" />
                  <p className="font-serif text-lg font-semibold">
                    "Empowering young minds to dream big, think critically, and lead with purpose."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 grid grid-cols-2 gap-4"
            >
              <img
                src={classroomImage}
                alt="Classroom"
                className="w-full h-48 md:h-64 object-cover rounded-2xl"
              />
              <img
                src={libraryImage}
                alt="Library"
                className="w-full h-48 md:h-64 object-cover rounded-2xl mt-8"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Target className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Our Mission</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Nurturing Excellence in Every Child
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                To provide a holistic, student-centered education that nurtures intellectual curiosity, 
                develops strong character, and prepares students to become compassionate, responsible 
                citizens capable of making a positive impact in the world.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to creating a supportive learning community where innovative teaching, 
                cutting-edge technology, and traditional values come together to inspire excellence in 
                every student, regardless of their background or abilities.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Key Objectives"
            subtitle="Strategic goals that guide our educational practices"
            centered
          />
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {objectives.map((objective, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground">{objective}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTZWMGg2djMwem0tNiAwSDI0djMwaDZ2LTMweiIvPjwvZz48L2c+PC9zdmc+')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 mb-6">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Our Educational Philosophy
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              We believe that education is not merely the transfer of knowledge but the awakening 
              of a child's innate potential. Our approach combines the best of traditional values 
              with modern pedagogical practices.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { title: 'Learn', description: 'Acquire knowledge through engaging experiences' },
                { title: 'Grow', description: 'Develop character and essential life skills' },
                { title: 'Lead', description: 'Become responsible leaders of tomorrow' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/80 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Core Values"
            subtitle="The foundational principles that guide our school community"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Journey"
            subtitle="Milestones that define our legacy"
            centered
          />
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden md:block" />
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className={`flex items-center gap-8 mb-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-card p-6 rounded-2xl border border-border/50 inline-block">
                      <span className="text-primary font-bold text-lg">{milestone.year}</span>
                      <h3 className="font-serif text-xl font-bold text-foreground mt-1">{milestone.title}</h3>
                      <p className="text-muted-foreground text-sm mt-2">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-4 border-background flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Experience Our Values in Action
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Schedule a campus visit to see how our vision and mission translate into everyday learning.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg"
            >
              Schedule a Visit
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default VisionMission;
