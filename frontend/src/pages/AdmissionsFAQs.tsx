import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, ChevronDown, ChevronUp, HelpCircle, Phone, Mail, MessageCircle, BookOpen, CreditCard, Building, Users, Calendar, Star, Clock, FileText, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import classroomImage from '@/assets/classroom-modern.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import graduationImage from '@/assets/graduation.jpg';
import libraryImage from '@/assets/library.jpg';

const AdmissionsFAQs: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Questions', icon: HelpCircle, count: 22 },
    { id: 'admission', label: 'Admission Process', icon: FileText, count: 5 },
    { id: 'fees', label: 'Fees & Payment', icon: CreditCard, count: 5 },
    { id: 'academics', label: 'Academics', icon: BookOpen, count: 4 },
    { id: 'facilities', label: 'Facilities', icon: Building, count: 4 },
    { id: 'general', label: 'General', icon: Users, count: 4 },
  ];

  const faqs = [
    {
      category: 'admission',
      question: 'When do admissions open for the new academic year?',
      answer: 'Admissions typically open in October for the next academic year starting in April. For the 2025-26 academic year, admissions opened on October 1, 2024. We recommend applying early as seats fill up quickly, especially for popular grades. Early bird applicants may receive priority consideration.',
    },
    {
      category: 'admission',
      question: 'What is the age criteria for admission to Nursery?',
      answer: 'For admission to Nursery, the child should be at least 3 years old as of March 31 of the admission year. For LKG, the age requirement is 4 years, and for UKG, it is 5 years as of March 31. Age proof through birth certificate is mandatory.',
    },
    {
      category: 'admission',
      question: 'Is there an entrance test for admission?',
      answer: 'For Nursery to Grade 1, we conduct an informal interaction/activity session with the child to assess readiness. From Grade 2 onwards, students need to appear for a written entrance test in English, Mathematics, and General Awareness appropriate to their grade level. The test typically lasts 1-2 hours.',
    },
    {
      category: 'admission',
      question: 'What is the admission process timeline?',
      answer: 'The typical timeline is: Application submission (2-3 weeks window), Document verification (within 1 week), Entrance test/Interaction (scheduled dates), Results announcement (within 1 week of test), Fee payment and enrollment (within 2 weeks of selection). Total process takes approximately 4-6 weeks.',
    },
    {
      category: 'admission',
      question: 'Can my child get admission mid-year?',
      answer: 'Mid-year admissions are considered on a case-by-case basis, subject to seat availability. The student must appear for an entrance test and meet all eligibility criteria. Mid-year transfers are generally easier for primary grades. A valid reason for transfer is required.',
    },
    {
      category: 'fees',
      question: 'What is the fee structure for the academic year 2025-26?',
      answer: 'Fee structure varies by grade level ranging from ₹1.2L to ₹2.5L annually. Fees include admission fee (one-time), tuition fee (payable in 3 terms), and optional charges for transport, meals, and activities. Visit our Fee Structure page for detailed breakdown.',
    },
    {
      category: 'fees',
      question: 'Are there any scholarships available?',
      answer: 'Yes, we offer multiple scholarships: Merit scholarships (up to 50% for students with 95%+ marks), Sports scholarships (up to 40% for state/national athletes), Sibling discounts (10-15%), and EWS scholarships (up to 100% for qualifying families). Applications are evaluated annually.',
    },
    {
      category: 'fees',
      question: 'What are the payment options for fees?',
      answer: 'Fees can be paid via online banking (NEFT/RTGS), credit/debit cards (with convenience fee), UPI payment (GPay, PhonePe), demand draft, or cash at the school fee counter. We also offer EMI options through partner banks for annual fee payment.',
    },
    {
      category: 'fees',
      question: 'Is there a sibling discount?',
      answer: 'Yes, we offer a 10% discount on tuition fees for the second sibling enrolled in our school. For the third sibling, the discount is 15%. This discount applies to tuition fees only and not to admission, transport, or other optional charges.',
    },
    {
      category: 'fees',
      question: 'What is the refund policy?',
      answer: 'Admission fee is non-refundable under any circumstances. If withdrawal happens before the academic year starts, 75% of the paid tuition fee is refundable. After the academic year begins, refunds are processed on a pro-rata basis for the remaining months, subject to management approval.',
    },
    {
      category: 'academics',
      question: 'Which board is the school affiliated with?',
      answer: 'Prestige Academy is affiliated with the Central Board of Secondary Education (CBSE), New Delhi. Our school code is XXXXXX. We follow the NCERT curriculum with additional enrichment programs, STEM focus, and competitive exam preparation modules.',
    },
    {
      category: 'academics',
      question: 'What is the student-teacher ratio?',
      answer: 'We maintain a student-teacher ratio of 25:1 in regular classrooms, ensuring personalized attention. For practical classes and laboratories, the ratio is further reduced to 15:1. Special education support maintains 1:5 ratio for students requiring additional attention.',
    },
    {
      category: 'academics',
      question: 'What streams are offered in Grade 11-12?',
      answer: 'We offer three streams: Science (with Medical/Non-Medical options), Commerce (with/without Mathematics), and Humanities. Students can choose from various elective subjects including Computer Science, Physical Education, Psychology, and Economics based on their career interests.',
    },
    {
      category: 'academics',
      question: 'Do you offer coaching for competitive exams?',
      answer: 'Yes, we provide integrated coaching for JEE Main & Advanced, NEET, CLAT, and NDA as part of our senior secondary program. Additional coaching for Olympiads (Math, Science, English), NTSE, and KVPY is available for interested students from Grade 6 onwards.',
    },
    {
      category: 'facilities',
      question: 'Is transportation available?',
      answer: 'Yes, we provide GPS-enabled, air-conditioned school buses covering major areas of Bangalore including Whitefield, Marathahalli, Indiranagar, Koramangala, HSR Layout, and Electronic City. All buses have lady attendants and first-aid kits. Transport fee ranges from ₹3,000-5,000/month based on distance.',
    },
    {
      category: 'facilities',
      question: 'What are the school timings?',
      answer: 'School timing is 8:00 AM to 3:30 PM for all grades (Monday to Friday). Saturday is for optional co-curricular activities (9:00 AM - 12:00 PM). The school office is open from 8:00 AM to 4:30 PM on school days, and 9:00 AM to 1:00 PM on Saturdays.',
    },
    {
      category: 'facilities',
      question: 'Is there a cafeteria in school?',
      answer: 'Yes, we have a hygienic, FSSAI-certified cafeteria serving nutritious vegetarian meals. Students can opt for the meal plan (breakfast, lunch, and snacks at ₹3,500/month) or bring their own lunch. Menu is curated by nutritionists and rotated weekly.',
    },
    {
      category: 'facilities',
      question: 'What extra-curricular activities are offered?',
      answer: 'We offer 25+ activities including: Sports (cricket, football, basketball, swimming, athletics, badminton), Arts (painting, pottery, music - vocal/instrumental, classical/western dance), Clubs (robotics, coding, debate, MUN, photography, drama), and special programs (yoga, martial arts, chess).',
    },
    {
      category: 'general',
      question: 'How can I schedule a campus visit?',
      answer: 'Campus visits can be scheduled by calling our admission office at +91 98765 43210, emailing admissions@prestigeacademy.edu.in, or filling the contact form on our website. Visits are conducted on weekdays between 10:00 AM and 2:00 PM. Weekend visits available by special appointment.',
    },
    {
      category: 'general',
      question: 'What is the dress code?',
      answer: 'Students wear the prescribed school uniform on all working days. The uniform includes summer set (shirt, trousers/skirt), winter set (sweater, blazer), sports uniform, and house-colored t-shirts for sports days. Complete uniform set costs approximately ₹8,000 and is available at designated vendors.',
    },
    {
      category: 'general',
      question: 'How do you ensure student safety?',
      answer: 'Student safety is our top priority. We have 24/7 CCTV surveillance with 200+ cameras, trained security personnel at all entry points, visitor management system with ID verification, fire safety equipment on every floor, monthly safety drills, and strict anti-bullying policies. All staff undergo thorough background verification.',
    },
    {
      category: 'general',
      question: 'How can parents stay updated about their child\'s progress?',
      answer: 'Parents receive regular updates through our Parent Portal app, periodic PTMs (monthly for primary, bi-monthly for secondary), quarterly progress reports, SMS/email notifications for attendance and grades. Teachers are available for scheduled meetings. Annual parent-teacher conferences are mandatory.',
    },
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const popularQuestions = faqs.slice(0, 4);

  return (
    <Layout>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Find answers to common queries about admissions, fees, and school policies"
        breadcrumbs={[
          { label: 'Admissions', href: '/admissions' },
          { label: 'FAQs' },
        ]}
        backgroundImage={classroomImage}
      />

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '22+', label: 'Questions Answered' },
              { value: '5', label: 'Categories' },
              { value: '24/7', label: 'Support Available' },
              { value: '<24h', label: 'Response Time' },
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

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 space-y-6">
                {/* Search */}
                <div className="bg-card rounded-2xl p-4 border border-border/50 shadow-sm">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search FAQs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="bg-card rounded-2xl p-4 border border-border/50 shadow-sm">
                  <h3 className="font-semibold text-foreground mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all ${
                          activeCategory === category.id
                            ? 'bg-primary text-white'
                            : 'bg-muted/50 text-foreground hover:bg-muted'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <category.icon className="w-5 h-5" />
                          <span className="text-sm font-medium">{category.label}</span>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          activeCategory === category.id ? 'bg-white/20' : 'bg-primary/10 text-primary'
                        }`}>
                          {category.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-white">
                  <h3 className="font-semibold mb-4">Need More Help?</h3>
                  <div className="space-y-3">
                    <a href="tel:+919876543210" className="flex items-center gap-3 text-white/90 hover:text-white">
                      <Phone className="w-5 h-5" />
                      <span className="text-sm">+91 98765 43210</span>
                    </a>
                    <a href="mailto:admissions@prestigeacademy.edu.in" className="flex items-center gap-3 text-white/90 hover:text-white">
                      <Mail className="w-5 h-5" />
                      <span className="text-sm">admissions@...</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* FAQs List */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {activeCategory === 'all' ? 'All Questions' : categories.find(c => c.id === activeCategory)?.label}
                </h2>
                <p className="text-muted-foreground">
                  {filteredFAQs.length} questions found
                </p>
              </div>

              <div className="space-y-4">
                {filteredFAQs.length > 0 ? (
                  filteredFAQs.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <button
                        onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            openFAQ === index ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                          }`}>
                            <HelpCircle className="w-5 h-5" />
                          </div>
                          <span className={`font-medium ${openFAQ === index ? 'text-primary' : 'text-foreground'}`}>
                            {faq.question}
                          </span>
                        </div>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          openFAQ === index ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          {openFAQ === index ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </button>
                      <AnimatePresence>
                        {openFAQ === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6">
                              <div className="pl-14 border-l-2 border-primary/30 ml-5">
                                <p className="text-muted-foreground leading-relaxed pl-4">
                                  {faq.answer}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-16 bg-card rounded-2xl border border-border/50">
                    <HelpCircle className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">No questions found</h3>
                    <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Images Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[studentsImage, classroomImage, libraryImage, graduationImage].map((img, index) => (
              <motion.img
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                src={img}
                alt="Campus"
                className="w-full h-40 md:h-48 object-cover rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <MessageCircle className="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-white/80 mb-8">
              Our admission team is here to help. Reach out to us for any queries not covered here.
              We typically respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+919876543210"
                className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Call: +91 98765 43210
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AdmissionsFAQs;
