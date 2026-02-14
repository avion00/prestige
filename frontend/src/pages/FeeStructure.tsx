import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, CreditCard, Calendar, Info, CheckCircle, Percent, Clock, Shield, Gift, Wallet, Building, Phone, HelpCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import studentsImage from '@/assets/students-happy.jpg';
import graduationImage from '@/assets/graduation.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';

const FeeStructure: React.FC = () => {
  const stats = [
    { value: '₹1.2L', label: 'Starting From' },
    { value: '3', label: 'Easy Installments' },
    { value: '50%', label: 'Max Scholarship' },
    { value: '0%', label: 'Processing Fee' },
  ];

  const feeStructure = [
    {
      grade: 'Pre-Primary',
      classes: 'Nursery, LKG, UKG',
      admissionFee: 50000,
      annualTuition: 120000,
      termFee: 40000,
      includes: ['Books & Stationery', 'Art Supplies', 'Activity Materials', 'Annual Events'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      grade: 'Primary',
      classes: 'Grade 1 to 5',
      admissionFee: 60000,
      annualTuition: 150000,
      termFee: 50000,
      includes: ['Books & Notebooks', 'Lab Materials', 'Activity Kits', 'Educational Trips'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      grade: 'Middle School',
      classes: 'Grade 6 to 8',
      admissionFee: 70000,
      annualTuition: 180000,
      termFee: 60000,
      includes: ['Books & Notebooks', 'Lab Materials', 'Project Supplies', 'Sports Equipment'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      grade: 'Secondary',
      classes: 'Grade 9 to 10',
      admissionFee: 80000,
      annualTuition: 200000,
      termFee: 66667,
      includes: ['Books & Notebooks', 'Board Exam Fees', 'Lab Materials', 'Career Counseling'],
      color: 'from-orange-500 to-red-500',
    },
    {
      grade: 'Senior Secondary',
      classes: 'Grade 11 to 12',
      admissionFee: 90000,
      annualTuition: 220000,
      termFee: 73333,
      includes: ['Books & Notebooks', 'Board Exam Fees', 'Lab Materials', 'JEE/NEET Foundation', 'Career Counseling'],
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const additionalFees = [
    { item: 'Transport Fee', amount: '₹3,000 - ₹5,000/month', note: 'Based on distance', icon: Building },
    { item: 'Meals (Lunch & Snacks)', amount: '₹3,500/month', note: 'Nutritious vegetarian food', icon: Gift },
    { item: 'Uniform (Complete Set)', amount: '₹8,000', note: 'Summer & Winter', icon: Shield },
    { item: 'Sports Equipment', amount: '₹2,500/year', note: 'All sports included', icon: Star },
    { item: 'Extra-curricular Activities', amount: '₹5,000/year', note: 'Per activity', icon: Percent },
    { item: 'Technology Fee', amount: '₹10,000/year', note: 'Tablets & Software', icon: Wallet },
  ];

  const paymentSchedule = [
    { term: 'Term 1', dueDate: 'April 15', period: 'April - July', icon: Calendar },
    { term: 'Term 2', dueDate: 'August 15', period: 'August - November', icon: Clock },
    { term: 'Term 3', dueDate: 'December 15', period: 'December - March', icon: CheckCircle },
  ];

  const paymentMethods = [
    { method: 'Online Banking / NEFT / RTGS', icon: Building },
    { method: 'Credit Card / Debit Card', icon: CreditCard },
    { method: 'UPI Payment (GPay, PhonePe)', icon: Wallet },
    { method: 'Demand Draft', icon: Shield },
    { method: 'Cash at Fee Counter', icon: Wallet },
  ];

  const scholarships = [
    { title: 'Merit Scholarship', discount: 'Up to 50%', criteria: 'Above 95% in previous class' },
    { title: 'Sports Excellence', discount: 'Up to 40%', criteria: 'State/National level athletes' },
    { title: 'Sibling Discount', discount: '10-15%', criteria: 'Second or third sibling' },
    { title: 'EWS Scholarship', discount: 'Up to 100%', criteria: 'Economically weaker section' },
  ];

  return (
    <Layout>
      <PageBanner
        title="Fee Structure"
        subtitle="Transparent and competitive fee structure for academic year 2025-26"
        breadcrumbs={[
          { label: 'Admissions', href: '/admissions' },
          { label: 'Fee Structure' },
        ]}
        backgroundImage={graduationImage}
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

      {/* Fee Tables */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Tuition Fee Structure"
            subtitle="Annual fees payable in three convenient terms"
            centered
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feeStructure.map((row, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-3xl overflow-hidden border border-border/50 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className={`bg-gradient-to-r ${row.color} p-6 text-white`}>
                    <h3 className="font-serif text-2xl font-bold">{row.grade}</h3>
                    <p className="text-white/80">{row.classes}</p>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Admission Fee</span>
                        <span className="font-semibold text-foreground">₹{row.admissionFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Annual Tuition</span>
                        <span className="font-bold text-lg text-foreground">₹{row.annualTuition.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-border/50">
                        <span className="text-muted-foreground">Per Term</span>
                        <span className="font-bold text-xl text-primary">₹{row.termFee.toLocaleString()}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Includes:</p>
                      <div className="flex flex-wrap gap-2">
                        {row.includes.map((item, idx) => (
                          <span key={idx} className="px-3 py-1 bg-muted text-foreground text-xs rounded-full">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 p-6 bg-primary/5 rounded-2xl flex items-start gap-4 border border-primary/20"
          >
            <Info className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-foreground font-medium">Important Note</p>
              <p className="text-muted-foreground">
                Admission fee is a one-time payment at the time of enrollment. Annual tuition is 
                payable in three equal terms. Fees are subject to annual revision (typically 5-8%).
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Scholarships & Discounts"
            subtitle="Making quality education accessible to all deserving students"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {scholarships.map((scholarship, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border/50 hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Percent className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{scholarship.title}</h3>
                <p className="text-2xl font-bold text-primary mb-2">{scholarship.discount}</p>
                <p className="text-xs text-muted-foreground">{scholarship.criteria}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Fees */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Additional Fees"
            subtitle="Optional services and facilities"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {additionalFees.map((fee, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-card rounded-2xl p-5 border border-border/50 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <fee.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{fee.item}</h4>
                    <p className="text-primary font-medium">{fee.amount}</p>
                    <p className="text-xs text-muted-foreground">{fee.note}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Images Section */}
      <section className="py-12 bg-muted/30">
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

      {/* Payment Information */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Payment Schedule */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border/50 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">Payment Schedule</h3>
              </div>
              <div className="space-y-4">
                {paymentSchedule.map((schedule, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <schedule.icon className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">{schedule.term}</p>
                        <p className="text-sm text-muted-foreground">{schedule.period}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Due Date</p>
                      <p className="font-semibold text-primary">{schedule.dueDate}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-destructive/10 rounded-xl border border-destructive/20">
                <p className="text-sm text-destructive font-medium flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Late payment penalty: 2% per month after due date
                </p>
              </div>
            </motion.div>

            {/* Payment Methods */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border/50 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">Payment Methods</h3>
              </div>
              <ul className="space-y-3 mb-6">
                {paymentMethods.map((method, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl"
                  >
                    <method.icon className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{method.method}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <Building className="w-4 h-4 text-primary" />
                  Bank Account Details
                </p>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Account Name: <span className="text-foreground">Prestige Academy</span></p>
                  <p>Account No: <span className="text-foreground">XXXX XXXX XXXX 1234</span></p>
                  <p>IFSC Code: <span className="text-foreground">XXXX0001234</span></p>
                  <p>Bank: <span className="text-foreground">State Bank of India</span></p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Fee-Related FAQs"
            subtitle="Common questions about payments and fees"
            centered
          />
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: 'Can I pay fees in EMI?', a: 'Yes, we offer EMI options through partner banks. Contact our fee office for details.' },
              { q: 'Is there a sibling discount?', a: 'Yes, 10% discount on tuition fees for the second sibling and 15% for the third.' },
              { q: 'What is the refund policy?', a: 'Admission fee is non-refundable. Tuition refunds are processed on a pro-rata basis.' },
              { q: 'Are there any hidden charges?', a: 'No hidden charges. All fees are clearly mentioned. Optional services are charged separately.' },
            ].map((faq, index) => (
              <motion.details
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl overflow-hidden group border border-border/50"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <span className="font-medium text-foreground pr-4">{faq.q}</span>
                  <HelpCircle className="w-5 h-5 text-muted-foreground group-open:text-primary" />
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              </motion.details>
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
            <Download className="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Download Complete Fee Details
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Get the detailed fee structure with breakdown of all charges in PDF format.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg">
                <Download size={18} />
                Download Fee Structure PDF
              </button>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Contact Fee Office
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default FeeStructure;
