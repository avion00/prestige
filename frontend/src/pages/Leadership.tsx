import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Award, GraduationCap, Users, Target, BookOpen, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import principalImage from '@/assets/principal.jpg';
import graduationImage from '@/assets/graduation.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import libraryImage from '@/assets/library.jpg';

const Leadership: React.FC = () => {
  const managementTeam = [
    {
      name: 'Mr. Vikram Mehta',
      position: 'Chairman',
      qualification: 'MBA, Harvard Business School',
      experience: '30+ Years',
      bio: 'A visionary leader with over 30 years of experience in education management and philanthropy. His strategic vision has transformed Prestige Academy into a leading institution.',
      image: principalImage,
      achievements: ['Founded 5 educational institutions', 'National Education Award 2019', 'TEDx Speaker'],
    },
    {
      name: 'Mrs. Anita Sharma',
      position: 'Vice Chairperson',
      qualification: 'Ph.D. in Education, Cambridge',
      experience: '25+ Years',
      bio: 'Dedicated to educational reform and student welfare with extensive experience in policy making. A champion of inclusive education and innovative teaching methodologies.',
      image: principalImage,
      achievements: ['Author of 3 educational books', 'UNESCO Education Consultant', 'Policy Advisory Board Member'],
    },
    {
      name: 'Mr. Rajesh Kumar',
      position: 'Secretary',
      qualification: 'CA, LLB',
      experience: '20+ Years',
      bio: 'Ensures smooth administrative operations and compliance with educational regulations. Expert in financial planning and institutional governance.',
      image: principalImage,
      achievements: ['Chartered Accountant of the Year 2018', 'Legal Excellence Award', 'Governance Expert'],
    },
  ];

  const schoolLeadership = [
    {
      name: 'Dr. Rajesh Sharma',
      position: 'Principal',
      qualification: 'M.Ed., Ph.D. (Education)',
      experience: '15+ Years as Principal',
      bio: 'Leading Prestige Academy with a vision for academic excellence and holistic development. Under his leadership, the school has achieved 100% board exam results for 5 consecutive years.',
      email: 'principal@prestigeacademy.edu.in',
      image: principalImage,
      specialization: 'Educational Leadership & Curriculum Design',
    },
    {
      name: 'Mrs. Priya Venkatesh',
      position: 'Vice Principal (Academics)',
      qualification: 'M.Sc., B.Ed.',
      experience: '20+ Years',
      bio: 'Overseeing curriculum development and academic programs. Pioneer in implementing competency-based learning and STEM education initiatives.',
      email: 'vp.academics@prestigeacademy.edu.in',
      image: principalImage,
      specialization: 'STEM Education & Assessment',
    },
    {
      name: 'Mr. Suresh Nair',
      position: 'Vice Principal (Administration)',
      qualification: 'MBA, B.Ed.',
      experience: '18+ Years',
      bio: 'Managing school operations, infrastructure, and administrative functions. Expert in digital transformation and operational excellence.',
      email: 'vp.admin@prestigeacademy.edu.in',
      image: principalImage,
      specialization: 'Operations & Digital Infrastructure',
    },
    {
      name: 'Mrs. Kavitha Reddy',
      position: 'Head - Primary Section',
      qualification: 'M.A., B.Ed.',
      experience: '16+ Years',
      bio: 'Nurturing young learners with innovative early childhood education approaches. Specialist in activity-based learning and child psychology.',
      email: 'primary@prestigeacademy.edu.in',
      image: principalImage,
      specialization: 'Early Childhood Education',
    },
    {
      name: 'Mr. Arun Krishnan',
      position: 'Head - Middle School',
      qualification: 'M.Sc., M.Ed.',
      experience: '14+ Years',
      bio: 'Guiding middle school students through crucial developmental years. Focus on building critical thinking and life skills.',
      email: 'middle@prestigeacademy.edu.in',
      image: principalImage,
      specialization: 'Adolescent Psychology & STEM',
    },
    {
      name: 'Dr. Meera Iyer',
      position: 'Head - Senior Secondary',
      qualification: 'Ph.D., M.Ed.',
      experience: '22+ Years',
      bio: 'Preparing students for board examinations and higher education. Expert in career counseling and competitive exam preparation.',
      email: 'senior@prestigeacademy.edu.in',
      image: principalImage,
      specialization: 'Career Guidance & Board Preparation',
    },
  ];

  const coordinators = [
    { name: 'Ms. Anjali Desai', role: 'Sports Coordinator', department: 'Physical Education', icon: Award },
    { name: 'Mr. Rahul Menon', role: 'Cultural Coordinator', department: 'Arts & Culture', icon: Star },
    { name: 'Mrs. Deepa Nair', role: 'Examination Controller', department: 'Academics', icon: BookOpen },
    { name: 'Mr. Sanjay Gupta', role: 'IT Coordinator', department: 'Technology', icon: Target },
    { name: 'Mrs. Sunita Rao', role: 'Counselor', department: 'Student Welfare', icon: Users },
    { name: 'Mr. Prakash Joshi', role: 'Transport In-charge', department: 'Administration', icon: GraduationCap },
  ];

  const leadershipValues = [
    { icon: Target, title: 'Vision-Driven', description: 'Setting clear goals and inspiring excellence' },
    { icon: Users, title: 'Student-Centric', description: 'Every decision focuses on student success' },
    { icon: Award, title: 'Excellence', description: 'Striving for the highest standards' },
    { icon: BookOpen, title: 'Innovation', description: 'Embracing modern teaching methodologies' },
  ];

  return (
    <Layout>
      <PageBanner
        title="Leadership & Management"
        subtitle="Meet the dedicated team guiding Prestige Academy towards excellence"
        breadcrumbs={[
          { label: 'About', href: '/about' },
          { label: 'Leadership' },
        ]}
        backgroundImage={graduationImage}
      />

      {/* Leadership Values */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {leadershipValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Committee */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Management Committee"
            subtitle="Visionary leaders steering the institution's growth and development"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            {managementTeam.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group"
              >
                <div className="bg-card rounded-3xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl">
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Overlay Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <p className="text-primary-foreground/80 text-sm font-medium mb-1">{member.experience}</p>
                      <h3 className="font-serif text-2xl font-bold mb-1">{member.name}</h3>
                      <p className="text-primary-foreground/90 font-medium">{member.position}</p>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <p className="text-sm text-primary font-medium mb-3">{member.qualification}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.bio}</p>
                    
                    {/* Achievements */}
                    <div className="space-y-2">
                      {member.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <Star className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{achievement}</span>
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

      {/* Quote Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Quote className="w-12 h-12 mx-auto mb-6 text-primary/30" />
            <blockquote className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-6">
              "Education is not just about imparting knowledge; it's about shaping character, 
              building confidence, and preparing young minds to become responsible global citizens."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <img
                src={principalImage}
                alt="Chairman"
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
              />
              <div className="text-left">
                <p className="font-semibold text-foreground">Mr. Vikram Mehta</p>
                <p className="text-sm text-muted-foreground">Chairman, Prestige Academy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* School Leadership */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="School Leadership"
            subtitle="Experienced educators dedicated to student success"
            centered
          />
          
          {/* Principal Featured */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 md:p-12 border border-primary/20">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="relative">
                  <img
                    src={principalImage}
                    alt={schoolLeadership[0].name}
                    className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-lg">
                    <p className="font-semibold">{schoolLeadership[0].experience}</p>
                  </div>
                </div>
                <div>
                  <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                    {schoolLeadership[0].position}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {schoolLeadership[0].name}
                  </h3>
                  <p className="text-primary font-medium mb-4">{schoolLeadership[0].qualification}</p>
                  <p className="text-muted-foreground leading-relaxed mb-6">{schoolLeadership[0].bio}</p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="px-4 py-2 bg-muted rounded-lg text-sm text-foreground">
                      {schoolLeadership[0].specialization}
                    </span>
                  </div>
                  <a
                    href={`mailto:${schoolLeadership[0].email}`}
                    className="inline-flex items-center gap-2 text-primary hover:underline"
                  >
                    <Mail size={18} />
                    {schoolLeadership[0].email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Other Leaders Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolLeadership.slice(1).map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-20 h-20 rounded-xl object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">{leader.name}</h3>
                      <p className="text-primary text-sm font-medium">{leader.position}</p>
                      <p className="text-xs text-muted-foreground">{leader.experience}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{leader.bio}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <span className="text-xs text-muted-foreground">{leader.specialization}</span>
                    <a
                      href={`mailto:${leader.email}`}
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Photo Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2"
            >
              <img
                src={classroomImage}
                alt="Leadership Meeting"
                className="w-full h-64 md:h-80 object-cover rounded-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <img
                src={studentsImage}
                alt="Team Collaboration"
                className="w-full h-[calc(50%-0.5rem)] object-cover rounded-2xl"
              />
              <img
                src={libraryImage}
                alt="Planning Session"
                className="w-full h-[calc(50%-0.5rem)] object-cover rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Department Coordinators */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Department Coordinators"
            subtitle="Specialized leads managing key school functions"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coordinators.map((coord, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="bg-muted/50 hover:bg-muted rounded-xl p-5 flex items-center gap-4 transition-all duration-300 border border-transparent hover:border-border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <coord.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{coord.name}</h4>
                    <p className="text-sm text-primary">{coord.role}</p>
                    <p className="text-xs text-muted-foreground">{coord.department}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Our Governance Philosophy
            </h2>
            <div className="w-16 h-1 bg-primary-foreground/30 mx-auto mb-6 rounded-full" />
            <p className="text-primary-foreground/90 leading-relaxed mb-8 text-lg">
              At Prestige Academy, we believe in transparent, collaborative, and student-centric 
              governance. Our leadership team works closely with parents, teachers, and the 
              community to ensure that every decision we make serves the best interests of our 
              students. We are committed to continuous improvement and welcome feedback from all 
              stakeholders.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
            >
              Contact Leadership
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Leadership;
