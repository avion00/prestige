import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Award, Users, BookOpen, GraduationCap, Star, Calendar, Target, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import principalImage from '@/assets/principal.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';

const PrincipalMessage: React.FC = () => {
  const achievements = [
    { icon: Award, title: 'Best Principal Award', year: '2022', org: 'State Education Board' },
    { icon: BookOpen, title: 'Excellence in Education', year: '2020', org: 'National Forum' },
    { icon: Users, title: 'Community Leadership', year: '2019', org: 'Rotary Club' },
    { icon: GraduationCap, title: 'Academic Excellence', year: '2018', org: 'CBSE' },
  ];

  const quickFacts = [
    { value: '15+', label: 'Years as Principal' },
    { value: '25+', label: 'Years in Education' },
    { value: '5000+', label: 'Students Mentored' },
    { value: '100%', label: 'Board Pass Rate' },
  ];

  const values = [
    { icon: Target, title: 'Vision', description: 'Clear direction for academic excellence' },
    { icon: Heart, title: 'Compassion', description: 'Caring approach to student welfare' },
    { icon: Star, title: 'Excellence', description: 'Commitment to highest standards' },
  ];

  return (
    <Layout>
      <PageBanner
        title="Principal's Message"
        subtitle="A message from our school leader"
        breadcrumbs={[
          { label: 'About', href: '/about' },
          { label: "Principal's Message" },
        ]}
        backgroundImage={graduationImage}
      />

      {/* Quick Facts */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {quickFacts.map((fact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {fact.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{fact.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Message Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Principal Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24">
                <div className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-xl">
                  <div className="relative">
                    <img
                      src={principalImage}
                      alt="Dr. Rajesh Sharma - Principal"
                      className="w-full aspect-[4/5] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-serif text-2xl font-bold">Dr. Rajesh Sharma</h3>
                      <p className="text-white/90">Principal</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-primary font-medium text-sm mb-4">M.Ed., Ph.D. (Education)</p>
                    <div className="space-y-3">
                      {values.map((value, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <value.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground text-sm">{value.title}</p>
                            <p className="text-xs text-muted-foreground">{value.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Message Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="mb-8">
                <Quote className="w-16 h-16 text-primary/20" />
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-foreground font-serif font-medium mb-8 leading-relaxed">
                  Dear Parents, Students, and Esteemed Visitors,
                </p>

                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                  It gives me immense pleasure to welcome you to Prestige Academy, 
                  where we have been nurturing young minds and shaping future leaders 
                  for over two decades. Our institution stands as a beacon of educational 
                  excellence in Bangalore, committed to providing a holistic learning 
                  experience that goes beyond traditional classroom education.
                </p>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  At Prestige Academy, we believe that every child is unique and possesses 
                  unlimited potential. Our mission is to create an environment where students 
                  can discover their strengths, overcome challenges, and develop into 
                  confident, compassionate, and capable individuals ready to contribute 
                  positively to society.
                </p>

                <div className="my-10 p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border-l-4 border-primary">
                  <p className="text-foreground font-medium italic text-lg leading-relaxed">
                    "Our dedicated faculty members are not just teachers but mentors who 
                    guide students through their academic journey with patience, expertise, 
                    and genuine care."
                  </p>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  We employ innovative teaching methodologies that make learning engaging 
                  and relevant, preparing our students for the challenges of the 21st century. 
                  Beyond academics, we place great emphasis on character building, physical 
                  fitness, and creative expression.
                </p>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our comprehensive co-curricular programs ensure that students develop 
                  essential life skills such as teamwork, leadership, critical thinking, 
                  and effective communication. As we celebrate our Silver Jubilee, I am 
                  proud of the thousands of alumni who have gone on to excel in various 
                  fields across the globe.
                </p>

                <p className="text-muted-foreground mb-8 leading-relaxed">
                  I invite you to explore our campus, meet our faculty, and experience 
                  firsthand the vibrant learning community we have built. Whether you 
                  are a prospective parent, a current member of our school family, or 
                  simply someone interested in quality education, I assure you that 
                  Prestige Academy offers an unparalleled educational experience.
                </p>

                <div className="flex items-center gap-6 pt-6 border-t border-border">
                  <img 
                    src={principalImage} 
                    alt="Signature" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <p className="text-foreground font-medium">With warm regards,</p>
                    <p className="font-serif text-2xl font-bold text-primary">Dr. Rajesh Sharma</p>
                    <p className="text-muted-foreground text-sm">Principal, Prestige Academy</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Awards & Recognition"
            subtitle="Celebrating excellence in educational leadership"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3>
                <p className="text-primary text-sm font-medium">{achievement.year}</p>
                <p className="text-xs text-muted-foreground mt-1">{achievement.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTZWMGg2djMwem0tNiAwSDI0djMwaDZ2LTMweiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
            <Quote className="w-12 h-12 mx-auto mb-6 opacity-50" />
            <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed mb-6 relative z-10">
              "Education is not the filling of a pail, but the lighting of a fire."
            </blockquote>
            <p className="font-medium opacity-90">— William Butler Yeats</p>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              src={studentsImage}
              alt="Students"
              className="w-full h-64 object-cover rounded-2xl"
            />
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              src={classroomImage}
              alt="Classroom"
              className="w-full h-64 object-cover rounded-2xl"
            />
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              src={graduationImage}
              alt="Graduation"
              className="w-full h-64 object-cover rounded-2xl"
            />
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
              Meet Our Leadership Team
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Learn more about the dedicated team guiding Prestige Academy towards excellence.
            </p>
            <Link 
              to="/about/leadership" 
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
            >
              View Leadership
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PrincipalMessage;
