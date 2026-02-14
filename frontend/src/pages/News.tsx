import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Calendar, Tag, Clock, User, Eye, Heart, Share2, BookmarkPlus,
  Search, Filter, TrendingUp, Award, Trophy, GraduationCap, Star, Bell,
  ChevronRight, MessageSquare, Newspaper, Sparkles, Globe, Users
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import culturalImage from '@/assets/cultural.jpg';
import sportsImage from '@/assets/sports.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import libraryImage from '@/assets/library.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import heroImage from '@/assets/hero-school.jpg';
import graduationImage from '@/assets/graduation.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import principalImage from '@/assets/principal.jpg';

const News: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const stats = [
    { value: '500+', label: 'News Articles', icon: Newspaper },
    { value: '50K+', label: 'Monthly Readers', icon: Eye },
    { value: '25+', label: 'Awards Covered', icon: Award },
    { value: '100+', label: 'Events Reported', icon: Calendar },
  ];

  const featuredNews = {
    title: 'Prestige Academy Celebrates Silver Jubilee with Grand Festivities',
    excerpt: 'Marking 25 years of educational excellence, Prestige Academy hosted a week-long celebration featuring alumni gatherings, cultural performances, awards ceremonies, and a grand gala dinner attended by distinguished guests from across the nation.',
    date: 'December 28, 2024',
    category: 'Events',
    image: culturalImage,
    author: 'Admin Team',
    readTime: '5 min read',
    views: 2500,
    likes: 458
  };

  const trendingNews = [
    { title: 'Students Win National Robotics Championship', views: 1890, category: 'Achievements' },
    { title: '100% Pass Rate in Board Examinations', views: 1654, category: 'Academics' },
    { title: 'New Sports Complex Inauguration', views: 1432, category: 'Campus' },
    { title: 'Cultural Exchange with Japanese School', views: 1298, category: 'Events' },
  ];

  const newsItems = [
    {
      title: 'Science Exhibition Winners Announced - Students Shine Bright',
      excerpt: 'Students showcased innovative projects at the Inter-School Science Exhibition, winning top honors in multiple categories including Best Innovation, Best Presentation, and Most Creative Project.',
      date: 'December 20, 2024',
      category: 'Achievements',
      image: academicsImage,
      author: 'Science Department',
      readTime: '4 min read',
      views: 1234,
      likes: 189,
      featured: true
    },
    {
      title: 'Annual Sports Day 2024: A Spectacular Display of Athletic Excellence',
      excerpt: 'The 25th Annual Sports Day witnessed record participation with over 2000 students competing across 30+ events, showcasing outstanding athletic performances and team spirit.',
      date: 'December 15, 2024',
      category: 'Sports',
      image: sportsImage,
      author: 'Sports Desk',
      readTime: '6 min read',
      views: 1567,
      likes: 234,
      featured: true
    },
    {
      title: 'New Library Wing Inaugurated - A Temple of Knowledge',
      excerpt: 'The state-of-the-art library expansion features digital resources, quiet study pods, collaborative spaces, and an expanded collection of over 10,000 new books and journals.',
      date: 'December 10, 2024',
      category: 'Campus',
      image: libraryImage,
      author: 'Admin Team',
      readTime: '3 min read',
      views: 987,
      likes: 156
    },
    {
      title: 'Five Students Qualify for National Science Olympiad Finals',
      excerpt: 'Prestige Academy students have qualified for the national round of the prestigious Science and Mathematics Olympiad, bringing pride to our institution.',
      date: 'December 5, 2024',
      category: 'Achievements',
      image: academicsImage,
      author: 'Academic Desk',
      readTime: '4 min read',
      views: 876,
      likes: 143
    },
    {
      title: 'Virtual Cultural Exchange Program with Tokyo Partner School',
      excerpt: 'Students participated in a virtual cultural exchange with our partner school in Tokyo, Japan, sharing traditions, performing arts, and building international friendships.',
      date: 'November 28, 2024',
      category: 'Events',
      image: culturalImage,
      author: 'Cultural Committee',
      readTime: '5 min read',
      views: 1123,
      likes: 198
    },
    {
      title: 'Annual Art Exhibition Showcases Exceptional Student Creativity',
      excerpt: 'Over 200 artworks by students across all grades were displayed at the annual exhibition, drawing praise from art critics, parents, and visitors from the community.',
      date: 'November 20, 2024',
      category: 'Events',
      image: culturalImage,
      author: 'Art Department',
      readTime: '4 min read',
      views: 765,
      likes: 134
    },
    {
      title: 'Principal Receives Lifetime Achievement Award in Education',
      excerpt: 'Our beloved Principal Dr. Sharma has been honored with the prestigious Lifetime Achievement Award for outstanding contributions to the field of education.',
      date: 'November 15, 2024',
      category: 'Achievements',
      image: principalImage,
      author: 'Admin Team',
      readTime: '3 min read',
      views: 2345,
      likes: 456
    },
    {
      title: 'Eco Club Launches Campus Sustainability Initiative',
      excerpt: 'The Eco Club has launched a comprehensive sustainability initiative including solar panels, rainwater harvesting, and a zero-waste cafeteria program.',
      date: 'November 10, 2024',
      category: 'Campus',
      image: heroImage,
      author: 'Eco Club',
      readTime: '4 min read',
      views: 654,
      likes: 112
    },
    {
      title: 'Alumni Meet 2024: Reconnecting Generations',
      excerpt: 'Over 500 alumni from batches spanning 25 years gathered for the annual alumni meet, sharing memories and inspiring current students.',
      date: 'November 5, 2024',
      category: 'Events',
      image: graduationImage,
      author: 'Alumni Association',
      readTime: '5 min read',
      views: 1432,
      likes: 267
    },
    {
      title: 'Students Excel in Inter-School Debate Competition',
      excerpt: 'Our debate team secured the championship trophy at the district-level inter-school debate competition, defeating 25 schools.',
      date: 'October 28, 2024',
      category: 'Achievements',
      image: classroomImage,
      author: 'English Department',
      readTime: '3 min read',
      views: 543,
      likes: 98
    },
    {
      title: 'Smart Classroom Initiative Fully Implemented',
      excerpt: 'All classrooms are now equipped with smart boards, interactive displays, and digital learning tools as part of our technology upgrade.',
      date: 'October 20, 2024',
      category: 'Campus',
      image: classroomImage,
      author: 'IT Department',
      readTime: '4 min read',
      views: 876,
      likes: 145
    },
    {
      title: 'Basketball Team Wins State Championship',
      excerpt: 'Our basketball team has brought home the state championship trophy after an undefeated season, marking a historic achievement.',
      date: 'October 15, 2024',
      category: 'Sports',
      image: sportsImage,
      author: 'Sports Desk',
      readTime: '4 min read',
      views: 1654,
      likes: 312
    },
  ];

  const categories = ['All', 'Events', 'Achievements', 'Sports', 'Campus', 'Academics'];

  const upcomingEvents = [
    { title: 'Republic Day Celebration', date: 'Jan 26, 2025', type: 'Cultural' },
    { title: 'Annual Sports Meet', date: 'Feb 1-3, 2025', type: 'Sports' },
    { title: 'Science Exhibition', date: 'Feb 15, 2025', type: 'Academic' },
    { title: 'Annual Day Function', date: 'Mar 15, 2025', type: 'Cultural' },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Events': return 'bg-purple-500';
      case 'Achievements': return 'bg-amber-500';
      case 'Sports': return 'bg-green-500';
      case 'Campus': return 'bg-blue-500';
      case 'Academics': return 'bg-indigo-500';
      default: return 'bg-secondary';
    }
  };

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <Layout>
      <PageBanner
        title="News & Updates"
        subtitle="Stay informed about the latest happenings, achievements, and events at Prestige Academy"
        breadcrumbs={[{ label: 'News' }]}
        backgroundImage={culturalImage}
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

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          {/* Featured News */}
          <div className="mb-16">
            <SectionHeading
              title="Featured Story"
              subtitle="The headline that's making waves"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-8 bg-card rounded-3xl shadow-strong overflow-hidden group"
            >
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <img
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`px-3 py-1 ${getCategoryColor(featuredNews.category)} text-white text-sm font-medium rounded-full`}>
                    {featuredNews.category}
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar size={14} />
                    {featuredNews.date}
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock size={14} />
                    {featuredNews.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featuredNews.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">{featuredNews.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Eye size={16} /> {featuredNews.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Heart size={16} /> {featuredNews.likes}
                    </span>
                  </div>
                  <Link
                    to="/news/featured"
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                  >
                    Read Full Story
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Content Area */}
          <div className="grid lg:grid-cols-3 gap-12">
            {/* News List */}
            <div className="lg:col-span-2">
              {/* Search & Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search news..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        activeCategory === category
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-secondary/20'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* News Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory + searchQuery}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Featured Cards */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {filteredNews.filter(item => item.featured).map((item, index) => (
                      <motion.article
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 group"
                      >
                        <div className="aspect-video overflow-hidden relative">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute top-4 left-4">
                            <span className={`px-3 py-1 ${getCategoryColor(item.category)} text-white text-sm font-medium rounded-full`}>
                              {item.category}
                            </span>
                          </div>
                          <div className="absolute top-4 right-4 flex gap-2">
                            <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                              <Heart size={14} />
                            </button>
                            <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                              <BookmarkPlus size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {item.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={14} />
                              {item.readTime}
                            </span>
                          </div>
                          <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                            {item.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Eye size={14} /> {item.views.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Heart size={14} /> {item.likes}
                              </span>
                            </div>
                            <Link
                              to={`/news/${index + 1}`}
                              className="text-primary text-sm font-semibold hover:underline"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>

                  {/* Regular News List */}
                  {filteredNews.filter(item => !item.featured).map((item, index) => (
                    <motion.article
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 group flex flex-col md:flex-row"
                    >
                      <div className="md:w-48 lg:w-64 flex-shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 ${getCategoryColor(item.category)} text-white text-xs font-medium rounded`}>
                            {item.category}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar size={12} />
                            {item.date}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <User size={12} />
                            {item.author}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                          {item.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Eye size={12} /> {item.views.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} /> {item.readTime}
                            </span>
                          </div>
                          <Link
                            to={`/news/${index + 3}`}
                            className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all"
                          >
                            Read <ChevronRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </AnimatePresence>

              {filteredNews.length === 0 && (
                <div className="text-center py-12">
                  <Search className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                  <p className="text-muted-foreground">No news articles found matching your criteria.</p>
                </div>
              )}

              {/* Load More */}
              <div className="text-center mt-10">
                <button className="px-8 py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  Load More News
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Trending News */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-soft"
              >
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  <h3 className="font-serif text-xl font-bold text-foreground">Trending Now</h3>
                </div>
                <div className="space-y-4">
                  {trendingNews.map((item, index) => (
                    <div key={index} className="flex items-start gap-4 group cursor-pointer">
                      <span className="text-3xl font-serif font-bold text-secondary/50">0{index + 1}</span>
                      <div>
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 text-sm">
                          {item.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <span className={`px-1.5 py-0.5 ${getCategoryColor(item.category)} text-white rounded text-[10px]`}>
                            {item.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye size={10} /> {item.views.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Upcoming Events */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-soft"
              >
                <div className="flex items-center gap-2 mb-6">
                  <Calendar className="w-5 h-5 text-secondary" />
                  <h3 className="font-serif text-xl font-bold text-foreground">Upcoming Events</h3>
                </div>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-muted rounded-xl hover:bg-secondary/10 transition-colors cursor-pointer">
                      <div className="w-12 h-12 bg-primary rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-secondary text-[10px] font-medium">
                          {event.date.split(' ')[0]}
                        </span>
                        <span className="text-primary-foreground text-sm font-bold">
                          {event.date.split(' ')[1]?.replace(',', '')}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{event.title}</h4>
                        <span className="text-xs text-muted-foreground">{event.type}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/student-life/events" className="inline-flex items-center gap-2 text-primary font-semibold mt-4 text-sm hover:gap-3 transition-all">
                  View All Events <ArrowRight size={14} />
                </Link>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground"
              >
                <h3 className="font-serif text-xl font-bold mb-4">Quick Links</h3>
                <div className="space-y-3">
                  {[
                    { icon: GraduationCap, label: 'Admissions', link: '/admissions' },
                    { icon: Calendar, label: 'Academic Calendar', link: '/academics/calendar' },
                    { icon: Trophy, label: 'Achievements', link: '/student-life' },
                    { icon: Globe, label: 'Contact Us', link: '/contact' },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.link}
                      className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                    >
                      <item.icon className="w-5 h-5 text-secondary" />
                      <span className="font-medium">{item.label}</span>
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Social Stats */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-soft"
              >
                <div className="flex items-center gap-2 mb-6">
                  <Users className="w-5 h-5 text-secondary" />
                  <h3 className="font-serif text-xl font-bold text-foreground">Community</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted rounded-xl">
                    <p className="font-serif text-2xl font-bold text-primary">25K+</p>
                    <p className="text-sm text-muted-foreground">Followers</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-xl">
                    <p className="font-serif text-2xl font-bold text-primary">10K+</p>
                    <p className="text-sm text-muted-foreground">Subscribers</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="News in Pictures"
            subtitle="Visual stories from our campus"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[culturalImage, sportsImage, academicsImage, studentsImage, libraryImage, graduationImage, heroImage, classroomImage].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`relative rounded-xl overflow-hidden shadow-soft group cursor-pointer ${
                  index === 0 || index === 7 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`News ${index + 1}`}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    index === 0 || index === 7 ? 'h-full' : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 decorative-pattern opacity-10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Bell className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Subscribe to our newsletter to receive the latest news, updates, and exclusive content directly in your inbox.
            </p>
            
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/20 rounded-xl p-6 max-w-md mx-auto"
              >
                <Sparkles className="w-10 h-10 text-secondary mx-auto mb-3" />
                <p className="text-primary-foreground font-semibold">Thank you for subscribing!</p>
                <p className="text-primary-foreground/80 text-sm">You'll receive our next newsletter soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-secondary"
                />
                <button type="submit" className="btn-gold px-8">
                  Subscribe
                </button>
              </form>
            )}
            
            <p className="text-primary-foreground/60 text-sm mt-4">
              Join 10,000+ subscribers. No spam, unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default News;
