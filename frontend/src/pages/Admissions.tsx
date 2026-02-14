import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, FileText, Calendar, HelpCircle, Users, Award, Clock, Phone, Mail, MapPin, Star, GraduationCap, BookOpen, Shield, Heart, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';
import libraryImage from '@/assets/library.jpg';
import sportsImage from '@/assets/sports.jpg';
import culturalImage from '@/assets/cultural.jpg';

const Admissions: React.FC = () => {
  const stats = [
    { value: '2500+', label: 'Students Enrolled' },
    { value: '25:1', label: 'Student-Teacher Ratio' },
    { value: '98%', label: 'Parent Satisfaction' },
    { value: '100%', label: 'Placement Rate' },
  ];

  const admissionSteps = [
    {
      step: 1,
      title: 'Online Application',
      description: 'Fill out the online application form with accurate details about the student and parents. Upload basic documents.',
      icon: FileText,
      duration: '15-20 mins',
    },
    {
      step: 2,
      title: 'Document Submission',
      description: 'Upload required documents including birth certificate, previous academic records, photographs, and ID proofs.',
      icon: CheckCircle,
      duration: '1-2 days',
    },
    {
      step: 3,
      title: 'Entrance Assessment',
      description: 'Students undergo age-appropriate assessment. For nursery, it\'s an interaction session; for higher grades, a written test.',
      icon: BookOpen,
      duration: 'Scheduled',
    },
    {
      step: 4,
      title: 'Parent Interaction',
      description: 'Meet our principal and faculty to discuss school culture, expectations, curriculum, and address any queries.',
      icon: Users,
      duration: '30-45 mins',
    },
    {
      step: 5,
      title: 'Admission Confirmation',
      description: 'Upon selection, complete admission formalities, pay the fees, and receive welcome kit with school essentials.',
      icon: Award,
      duration: '1 week',
    },
  ];

  const whyChooseUs = [
    { icon: GraduationCap, title: 'Academic Excellence', description: '98% board exam pass rate with multiple state toppers' },
    { icon: Users, title: 'Expert Faculty', description: '150+ highly qualified and experienced teachers' },
    { icon: Shield, title: 'Safe Environment', description: '24/7 CCTV surveillance and trained security' },
    { icon: Heart, title: 'Holistic Development', description: 'Focus on academics, sports, arts, and character' },
    { icon: Target, title: 'Modern Infrastructure', description: '15-acre campus with world-class facilities' },
    { icon: Sparkles, title: 'Innovation Focus', description: 'STEM labs, robotics, and AI-powered learning' },
  ];

  const feeHighlights = [
    { grade: 'Pre-Primary', range: '₹1.2L - ₹1.5L/year' },
    { grade: 'Primary (1-5)', range: '₹1.5L - ₹1.8L/year' },
    { grade: 'Middle (6-8)', range: '₹1.8L - ₹2.0L/year' },
    { grade: 'Secondary (9-12)', range: '₹2.0L - ₹2.5L/year' },
  ];

  const documents = [
    'Birth Certificate (Original & Photocopy)',
    'Previous School Transfer Certificate',
    'Report Card of Last 2 Years',
    'Passport Size Photographs (6 copies)',
    'Aadhar Card of Student',
    'Parent ID Proofs (Aadhar/Passport)',
    'Address Proof (Utility Bill)',
    'Medical Fitness Certificate',
  ];

  const faqs = [
    {
      question: 'When do admissions open for the new academic year?',
      answer: 'Admissions typically open in October for the next academic year starting in April. Early applications are encouraged.',
    },
    {
      question: 'Is there an entrance test for admission?',
      answer: 'Yes, students applying for Grade 2 onwards need to take an entrance assessment. For Nursery to Grade 1, we conduct an informal interaction.',
    },
    {
      question: 'Do you offer any scholarships?',
      answer: 'Yes, we offer merit-based scholarships for exceptional academic and sports performers. Financial assistance is also available.',
    },
    {
      question: 'Is transportation available?',
      answer: 'Yes, we provide GPS-enabled school buses covering major areas of Bangalore. Routes and fees are available upon request.',
    },
  ];

  const galleryImages = [
    { src: classroomImage, title: 'Smart Classrooms' },
    { src: libraryImage, title: 'Modern Library' },
    { src: sportsImage, title: 'Sports Facilities' },
    { src: culturalImage, title: 'Cultural Activities' },
  ];

  return (
    <Layout>
      <PageBanner
        title="Admissions 2025-26"
        subtitle="Join our community of learners and begin your journey towards excellence"
        breadcrumbs={[{ label: 'Admissions' }]}
        backgroundImage={studentsImage}
        ctaText="Apply Now"
        ctaLink="#apply"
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
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Open Banner */}
      <section className="py-6 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-serif text-xl md:text-2xl font-bold text-white">
                  Admissions Open for 2025-26
                </h2>
                <p className="text-white/80 text-sm">
                  Limited seats available • Apply before March 31, 2025
                </p>
              </div>
            </div>
            <a
              href="#apply"
              className="px-8 py-3 bg-white text-primary rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
            >
              Apply Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Why Choose Prestige Academy?"
            subtitle="Discover what makes us the preferred choice for quality education"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group overflow-hidden rounded-2xl"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-medium">{img.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Admission Process"
            subtitle="A simple 5-step journey to join Prestige Academy"
            centered
          />
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20 hidden md:block" />
              
              {admissionSteps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="flex gap-6 mb-8 last:mb-0"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg z-10">
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex-1 bg-card rounded-2xl p-6 border border-border/50 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="text-xs text-primary font-medium">Step {item.step}</span>
                        <h3 className="font-serif text-xl font-bold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <span className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure Preview */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Fee Structure"
                subtitle="Transparent and competitive fee structure for all grades"
              />
              <div className="space-y-4 mb-8">
                {feeHighlights.map((fee, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50">
                    <span className="font-medium text-foreground">{fee.grade}</span>
                    <span className="text-primary font-semibold">{fee.range}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/admissions/fees"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
                >
                  View Detailed Fees
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/admissions/documents"
                  className="inline-flex items-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors"
                >
                  Required Documents
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={graduationImage}
                alt="Students"
                className="w-full rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-card p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Scholarships Available</p>
                    <p className="text-sm text-muted-foreground">Up to 50% fee waiver</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Documents & Form Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Documents */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Documents Required"
                subtitle="Please keep these documents ready for the admission process"
              />
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                {documents.map((doc, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-xl"
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{doc}</span>
                  </motion.div>
                ))}
              </div>
              <Link
                to="/admissions/documents"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                View Complete Document List
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Application Form */}
            <motion.div
              id="apply"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl shadow-xl p-8 border border-border/50"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Quick Enquiry</h3>
                  <p className="text-sm text-muted-foreground">We'll get back within 24 hours</p>
                </div>
              </div>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Student Name *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Enter student name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Grade Applying For *</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                      <option>Select Grade</option>
                      <option>Nursery</option>
                      <option>LKG</option>
                      <option>UKG</option>
                      <option>Grade 1-5</option>
                      <option>Grade 6-8</option>
                      <option>Grade 9-10</option>
                      <option>Grade 11-12</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Parent Name *</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Enter parent name"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Phone *</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Message (Optional)</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    placeholder="Any specific queries..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  Submit Enquiry
                  <ArrowRight size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Find answers to common queries about admissions"
            centered
          />
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-sm overflow-hidden group border border-border/50"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                  <HelpCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 group-open:text-primary transition-colors" />
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              </motion.details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/admissions/faqs"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              View All FAQs
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Phone, title: 'Call Us', info: '+91 98765 43210', subInfo: 'Mon-Sat, 9AM-5PM' },
              { icon: Mail, title: 'Email Us', info: 'admissions@prestigeacademy.edu.in', subInfo: 'Response within 24 hours' },
              { icon: MapPin, title: 'Visit Us', info: 'Prestige Academy Campus', subInfo: 'Bangalore, Karnataka' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border/50 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-primary font-medium">{item.info}</p>
                <p className="text-sm text-muted-foreground">{item.subInfo}</p>
              </motion.div>
            ))}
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
            <Calendar className="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Schedule a Campus Visit
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Experience our campus, meet our faculty, and see our facilities firsthand. Book a guided tour today.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
            >
              Book a Visit
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Admissions;
