import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  CheckCircle2, 
  Send, 
  Sparkles, 
  Mail, 
  Bell, 
  Gift, 
  Calendar,
  FileText,
  MapPin,
  Phone,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Clock,
  Star,
  Heart
} from 'lucide-react';
import studentsHappyImage from '@/assets/students-happy.jpg';
import graduationImage from '@/assets/graduation.jpg';
import heroImage from '@/assets/hero-school.jpg';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: GraduationCap, text: 'World-class education since 1999' },
  { icon: Award, text: '98% board pass rate with distinction' },
  { icon: BookOpen, text: 'State-of-the-art facilities' },
  { icon: Users, text: 'Experienced & dedicated faculty' },
  { icon: Heart, text: 'Holistic student development' },
  { icon: Star, text: 'Scholarship opportunities available' },
];

const newsletterBenefits = [
  { icon: Bell, text: 'Latest school announcements' },
  { icon: Calendar, text: 'Event reminders & invites' },
  { icon: Gift, text: 'Exclusive offers for subscribers' },
  { icon: FileText, text: 'Academic updates & tips' },
];

const quickLinks = [
  { 
    title: 'Academic Calendar', 
    description: 'View all important dates, exams & holidays', 
    href: '/academics/calendar', 
    gradient: 'from-blue-500 via-blue-600 to-indigo-600',
    icon: Calendar,
  },
  { 
    title: 'Fee Structure', 
    description: 'Transparent fee details & payment options', 
    href: '/admissions/fees', 
    gradient: 'from-emerald-500 via-emerald-600 to-teal-600',
    icon: FileText,
  },
  { 
    title: 'Campus Tour', 
    description: 'Explore our 15-acre world-class campus', 
    href: '/about/infrastructure', 
    gradient: 'from-purple-500 via-purple-600 to-violet-600',
    icon: MapPin,
  },
  { 
    title: 'Contact Us', 
    description: 'Get in touch with our admissions team', 
    href: '/contact', 
    gradient: 'from-rose-500 via-rose-600 to-pink-600',
    icon: Phone,
  },
];

const testimonialQuotes = [
  { text: '"Best decision for our child\'s education"', author: 'Parent, Class 8' },
  { text: '"Outstanding faculty and facilities"', author: 'Alumni, 2022' },
  { text: '"My kids love going to school every day"', author: 'Parent, Class 5' },
];

const CTASection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % testimonialQuotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll('.cta-animate'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="section-padding bg-gradient-to-b from-muted via-background to-muted" ref={containerRef}>
      <div className="container mx-auto">
        {/* Main CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cta-animate relative rounded-[2rem] shadow-strong overflow-hidden mb-16"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img src={heroImage} alt="Campus" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
            <div className="absolute inset-0 decorative-pattern opacity-10" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-16">
            <div className="p-8 md:p-12 lg:p-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 text-secondary text-sm font-semibold mb-6"
              >
                <Sparkles className="w-4 h-4 animate-pulse" />
                Limited Seats Available for 2025-26
              </motion.div>
              
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 leading-tight">
                Begin Your Child's
                <span className="block text-gradient-gold">Journey Today</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-secondary to-amber-400 rounded-full mb-6" />
              
              <p className="text-primary-foreground/90 text-lg mb-8 leading-relaxed max-w-lg">
                Join thousands of families who have chosen Prestige Academy for their 
                children's education. Experience excellence in academics, sports, and 
                character development.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10"
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-4 h-4 text-secondary" />
                    </div>
                    <span className="text-primary-foreground text-sm font-medium">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/admissions">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(200, 160, 60, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-gold inline-flex items-center justify-center gap-2 w-full sm:w-auto text-lg px-8 py-4"
                  >
                    Apply Now for 2025-26
                    <ArrowRight size={20} />
                  </motion.button>
                </Link>
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/30 text-primary-foreground rounded-xl font-semibold hover:bg-primary-foreground/20 transition-all duration-300 w-full sm:w-auto text-center"
                  >
                    Schedule Campus Visit
                  </motion.button>
                </Link>
              </div>

              {/* Rotating Testimonial */}
              <motion.div
                key={currentQuote}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-10 p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/10"
              >
                <p className="text-primary-foreground/90 italic text-sm">{testimonialQuotes[currentQuote].text}</p>
                <p className="text-secondary text-xs mt-2">— {testimonialQuotes[currentQuote].author}</p>
              </motion.div>
            </div>

            <div className="relative hidden lg:flex items-center justify-center p-8">
              <div className="relative w-full max-w-md">
                {/* Main Image */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20"
                >
                  <img src={studentsHappyImage} alt="Happy Students" className="w-full aspect-[4/3] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
                </motion.div>

                {/* Floating Cards */}
                <motion.div
                  animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-6 -left-6 bg-card/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-border/50 z-20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-foreground font-semibold text-sm">Admission Status</p>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-muted-foreground text-xs">Open for 2025-26</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -top-4 -right-4 bg-gradient-to-br from-secondary to-amber-400 rounded-2xl p-4 shadow-gold z-20"
                >
                  <div className="text-center">
                    <p className="text-secondary-foreground font-bold text-2xl">2500+</p>
                    <p className="text-secondary-foreground/80 text-xs">Happy Students</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-1/2 -right-8 bg-card/95 backdrop-blur-md rounded-xl p-3 shadow-lg border border-border/50 z-20"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-secondary" />
                    <span className="text-foreground text-sm font-medium">Apply Now!</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Newsletter Section - Premium Design */}
        <div className="cta-animate relative rounded-[2rem] overflow-hidden mb-12">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[shimmer_3s_ease-in-out_infinite]" />
          <div className="absolute inset-0 decorative-pattern opacity-10" />
          
          {/* Floating Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-20 -right-20 w-40 h-40 border border-primary-foreground/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-20 -left-20 w-60 h-60 border border-primary-foreground/5 rounded-full"
          />

          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground text-sm font-medium mb-6"
                  >
                    <Mail className="w-4 h-4" />
                    Join 10,000+ Subscribers
                  </motion.div>

                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                    Stay Connected with
                    <span className="text-gradient-gold block">Prestige Academy</span>
                  </h3>
                  <p className="text-primary-foreground/80 mb-6 text-lg">
                    Get the latest news, events, and updates delivered straight to your inbox.
                    Be the first to know about admissions, achievements, and opportunities.
                  </p>

                  {/* Newsletter Benefits */}
                  <div className="grid grid-cols-2 gap-3">
                    {newsletterBenefits.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center">
                          <item.icon className="w-4 h-4 text-secondary" />
                        </div>
                        <span className="text-primary-foreground/90 text-sm">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  {subscribed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-8 text-center border border-primary-foreground/20"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4"
                      >
                        <CheckCircle2 className="w-10 h-10 text-green-400" />
                      </motion.div>
                      <h4 className="font-serif text-2xl font-bold text-primary-foreground mb-2">
                        You're All Set!
                      </h4>
                      <p className="text-primary-foreground/80">
                        Thank you for subscribing. Check your inbox for a welcome email.
                      </p>
                    </motion.div>
                  ) : (
                    <div className="bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-8 border border-primary-foreground/20">
                      <form onSubmit={handleSubscribe} className="space-y-4">
                        <div>
                          <label className="block text-primary-foreground/80 text-sm font-medium mb-2">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-foreground/50" />
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your.email@example.com"
                              required
                              className="w-full pl-12 pr-4 py-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all text-lg"
                            />
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full btn-gold px-8 py-4 inline-flex items-center justify-center gap-3 text-lg"
                        >
                          Subscribe to Newsletter
                          <Send size={20} />
                        </motion.button>
                        <p className="text-primary-foreground/60 text-xs text-center">
                          By subscribing, you agree to receive emails from Prestige Academy.
                          We respect your privacy.
                        </p>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links Grid - Premium Cards */}
        <div className="cta-animate">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
              Quick Access
            </h3>
            <p className="text-muted-foreground">Everything you need, just a click away</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <Link key={index} to={link.href}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative bg-gradient-to-br ${link.gradient} rounded-2xl p-6 cursor-pointer shadow-lg hover:shadow-xl transition-shadow overflow-hidden group h-full`}
                >
                  {/* Decorative circles */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/5 rounded-full" />
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <link.icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">{link.title}</h4>
                    <p className="text-white/80 text-sm mb-4">{link.description}</p>
                    <div className="flex items-center gap-2 text-white/90 font-medium text-sm group-hover:gap-3 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cta-animate mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">Trusted by families across Karnataka</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {[
              { label: 'Years of Excellence', value: '25+' },
              { label: 'Students Enrolled', value: '2500+' },
              { label: 'Qualified Faculty', value: '150+' },
              { label: 'Board Pass Rate', value: '98%' },
              { label: 'Awards Won', value: '50+' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-serif text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
