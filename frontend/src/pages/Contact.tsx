import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Clock, Send, MessageSquare, Users, Building2,
  Globe, Facebook, Twitter, Instagram, Linkedin, Youtube, ChevronRight,
  CheckCircle, ArrowRight, Headphones, Calendar, AlertCircle
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import heroImage from '@/assets/hero-school.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import libraryImage from '@/assets/library.jpg';
import culturalImage from '@/assets/cultural.jpg';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    childGrade: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stats = [
    { value: '24hrs', label: 'Response Time', icon: Clock },
    { value: '5000+', label: 'Queries Resolved', icon: MessageSquare },
    { value: '98%', label: 'Satisfaction Rate', icon: CheckCircle },
    { value: '10+', label: 'Support Channels', icon: Headphones },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Campus Address',
      details: ['123 Education Lane, Whitefield', 'Bangalore, Karnataka 560066', 'Near ITPL Main Road'],
      color: 'from-blue-500 to-indigo-600',
      link: 'https://maps.google.com'
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: ['+91 98765 43210 (Main)', '+91 80 2345 6789 (Office)', '+91 98765 43200 (Admissions)'],
      color: 'from-green-500 to-emerald-600',
      link: 'tel:+919876543210'
    },
    {
      icon: Mail,
      title: 'Email Addresses',
      details: ['info@prestigeacademy.edu.in', 'admissions@prestigeacademy.edu.in', 'support@prestigeacademy.edu.in'],
      color: 'from-purple-500 to-violet-600',
      link: 'mailto:info@prestigeacademy.edu.in'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 8:00 AM - 4:00 PM', 'Saturday: 9:00 AM - 1:00 PM', 'Sunday: Closed'],
      color: 'from-orange-500 to-amber-600',
      link: null
    },
  ];

  const departments = [
    { name: 'Admissions Office', email: 'admissions@prestigeacademy.edu.in', phone: '+91 98765 43211', icon: Users, timing: '8:00 AM - 5:00 PM' },
    { name: 'Academic Affairs', email: 'academics@prestigeacademy.edu.in', phone: '+91 98765 43212', icon: Building2, timing: '8:00 AM - 4:00 PM' },
    { name: 'Fee & Accounts', email: 'accounts@prestigeacademy.edu.in', phone: '+91 98765 43213', icon: Building2, timing: '9:00 AM - 3:00 PM' },
    { name: 'Transport Department', email: 'transport@prestigeacademy.edu.in', phone: '+91 98765 43214', icon: Building2, timing: '7:00 AM - 4:00 PM' },
    { name: 'Sports Department', email: 'sports@prestigeacademy.edu.in', phone: '+91 98765 43215', icon: Building2, timing: '8:00 AM - 5:00 PM' },
    { name: 'Student Welfare', email: 'welfare@prestigeacademy.edu.in', phone: '+91 98765 43216', icon: Users, timing: '8:00 AM - 4:00 PM' },
    { name: 'IT Support', email: 'it@prestigeacademy.edu.in', phone: '+91 98765 43217', icon: Building2, timing: '8:00 AM - 6:00 PM' },
    { name: 'Principal Office', email: 'principal@prestigeacademy.edu.in', phone: '+91 98765 43218', icon: Users, timing: 'By Appointment' },
  ];

  const faqs = [
    { question: 'How can I schedule a campus visit?', answer: 'You can schedule a campus visit by calling our admissions office or filling out the contact form. We conduct tours Monday through Saturday.' },
    { question: 'What are the admission requirements?', answer: 'Admission requirements vary by grade level. Please visit our admissions page for detailed information or contact the admissions office.' },
    { question: 'Is there a school bus facility available?', answer: 'Yes, we provide transportation across major routes in Bangalore. Contact our transport department for route details and fees.' },
    { question: 'How can I track my child\'s academic progress?', answer: 'Parents can access the student portal or mobile app for real-time updates on grades, attendance, and school activities.' },
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: '#', followers: '25K' },
    { icon: Twitter, name: 'Twitter', url: '#', followers: '15K' },
    { icon: Instagram, name: 'Instagram', url: '#', followers: '30K' },
    { icon: Linkedin, name: 'LinkedIn', url: '#', followers: '10K' },
    { icon: Youtube, name: 'YouTube', url: '#', followers: '20K' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name must be less than 100 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (formData.phone && !/^[+]?[\d\s-]{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.subject) {
      newErrors.subject = 'Please select a subject';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length > 1000) {
      newErrors.message = 'Message must be less than 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate form submission
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', childGrade: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <Layout>
      <PageBanner
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with us today and let's start a conversation."
        breadcrumbs={[{ label: 'Contact' }]}
        backgroundImage={heroImage}
      />

      {/* Stats Bar */}
      <section className="py-8 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-4 text-center md:text-left"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">{stat.value}</p>
                  <p className="text-primary-foreground/70 text-sm">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-strong transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-muted-foreground text-sm mb-1">
                    {detail}
                  </p>
                ))}
                {info.link && (
                  <a href={info.link} className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 hover:gap-2 transition-all">
                    View Details <ChevronRight size={14} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Send Us a Message"
                subtitle="Fill out the form below and we'll get back to you within 24 hours"
              />
              
              {formStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3"
                >
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-green-800">Message Sent Successfully!</p>
                    <p className="text-sm text-green-600">We'll get back to you within 24 hours.</p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={100}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={255}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <select 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.subject ? 'border-red-500' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
                    >
                      <option value="">Select a subject</option>
                      <option value="admission">Admission Enquiry</option>
                      <option value="fees">Fee Related</option>
                      <option value="academic">Academic Query</option>
                      <option value="visit">Campus Visit Request</option>
                      <option value="transport">Transport Query</option>
                      <option value="feedback">Feedback</option>
                      <option value="complaint">Complaint</option>
                      <option value="other">General Enquiry</option>
                    </select>
                    {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Child's Grade (if applicable)
                  </label>
                  <select 
                    name="childGrade"
                    value={formData.childGrade}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                    <option value="">Select grade</option>
                    <option value="nursery">Nursery</option>
                    <option value="lkg">LKG</option>
                    <option value="ukg">UKG</option>
                    {[...Array(12)].map((_, i) => (
                      <option key={i} value={`grade${i + 1}`}>Grade {i + 1}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    maxLength={1000}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none`}
                    placeholder="Write your message here..."
                  />
                  <div className="flex justify-between mt-1">
                    {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
                    <p className="text-muted-foreground text-sm ml-auto">{formData.message.length}/1000</p>
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map & Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Find Us"
                subtitle="Visit our campus in the heart of Bangalore"
              />
              <div className="aspect-video lg:aspect-auto lg:h-[400px] rounded-2xl overflow-hidden shadow-soft bg-muted mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8562106843515!2d77.74495431482204!3d12.982446790848576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae0d1f5d8a21ed%3A0x3b7e6dddfe00dfaf!2sWhitefield%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="School Location"
                />
              </div>

              {/* Quick Contact Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-5 text-primary-foreground">
                  <Phone className="w-8 h-8 text-secondary mb-3" />
                  <h4 className="font-semibold mb-1">Call Us Now</h4>
                  <p className="text-primary-foreground/80 text-sm mb-3">For immediate assistance</p>
                  <a href="tel:+919876543210" className="text-secondary font-bold text-lg hover:underline">
                    +91 98765 43210
                  </a>
                </div>
                <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-xl p-5 text-secondary-foreground">
                  <Calendar className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-semibold mb-1">Schedule a Visit</h4>
                  <p className="text-secondary-foreground/80 text-sm mb-3">Book a campus tour</p>
                  <Link to="/admissions" className="text-primary font-bold hover:underline inline-flex items-center gap-1">
                    Book Now <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Department Contacts"
            subtitle="Reach out to specific departments for faster assistance"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 shadow-soft hover:shadow-strong transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <dept.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                  {dept.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{dept.timing}</p>
                <div className="space-y-2">
                  <a
                    href={`mailto:${dept.email}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail size={14} />
                    <span className="truncate">{dept.email}</span>
                  </a>
                  <a
                    href={`tel:${dept.phone}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone size={14} />
                    {dept.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Frequently Asked Questions"
                subtitle="Quick answers to common queries"
              />
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-card rounded-xl p-5 shadow-soft"
                  >
                    <h4 className="font-semibold text-foreground mb-2 flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      {faq.question}
                    </h4>
                    <p className="text-muted-foreground text-sm pl-7">{faq.answer}</p>
                  </motion.div>
                ))}
              </div>
              <Link to="/admissions/faqs" className="inline-flex items-center gap-2 text-primary font-semibold mt-6 hover:gap-3 transition-all">
                View All FAQs <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img src={studentsImage} alt="Students" className="rounded-2xl shadow-strong w-full aspect-[3/4] object-cover" />
              <div className="space-y-4 pt-8">
                <img src={classroomImage} alt="Classroom" className="rounded-2xl shadow-soft w-full aspect-square object-cover" />
                <img src={libraryImage} alt="Library" className="rounded-2xl shadow-soft w-full aspect-square object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Connect With Us
            </h2>
            <div className="gold-accent mx-auto mb-4" />
            <p className="text-primary-foreground/80 max-w-xl mx-auto">
              Follow us on social media for the latest updates, events, and glimpses of campus life
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20 hover:bg-white/20 transition-colors group"
              >
                <social.icon className="w-6 h-6 text-secondary group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="font-semibold text-primary-foreground">{social.name}</p>
                  <p className="text-sm text-primary-foreground/70">{social.followers} followers</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Campus Glimpses"
            subtitle="Take a virtual tour of our beautiful campus"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[heroImage, studentsImage, classroomImage, libraryImage, culturalImage, heroImage, studentsImage, classroomImage].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`relative rounded-xl overflow-hidden shadow-soft group cursor-pointer ${
                  index === 0 || index === 5 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`Campus ${index + 1}`}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    index === 0 || index === 5 ? 'h-full' : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="btn-gold inline-flex items-center gap-2">
              View Full Gallery
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 decorative-pattern opacity-10" />
            <div className="relative z-10">
              <Globe className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h2 className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Join Our Family?
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Take the first step towards providing your child with world-class education. Apply now or schedule a campus visit.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/admissions" className="btn-gold inline-flex items-center gap-2">
                  Apply Now
                  <ArrowRight size={18} />
                </Link>
                <Link to="/about/infrastructure" className="bg-white/20 hover:bg-white/30 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
                  Virtual Tour
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
