import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Calendar, Clock, MapPin, Users, Star, Trophy, Music, Palette, 
  BookOpen, Camera, Mic, Heart, Award, ChevronRight, Filter, Search,
  Sparkles, Globe, GraduationCap, PartyPopper, Flag, Flower2, Sun, Moon
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import culturalImage from '@/assets/cultural.jpg';
import sportsImage from '@/assets/sports.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import libraryImage from '@/assets/library.jpg';
import heroImage from '@/assets/hero-school.jpg';
import graduationImage from '@/assets/graduation.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';

const Events: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { value: '100+', label: 'Annual Events', icon: Calendar },
    { value: '5000+', label: 'Participants', icon: Users },
    { value: '50+', label: 'Awards Won', icon: Trophy },
    { value: '20+', label: 'Partner Schools', icon: Globe },
  ];

  const categories = [
    { id: 'all', label: 'All Events', icon: Sparkles },
    { id: 'cultural', label: 'Cultural', icon: Music },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'academic', label: 'Academic', icon: BookOpen },
    { id: 'special', label: 'Special Days', icon: Star },
  ];

  const upcomingEvents = [
    {
      title: 'Republic Day Celebration',
      date: 'January 26, 2025',
      time: '8:00 AM - 11:00 AM',
      location: 'Main Ground',
      category: 'cultural',
      description: 'Grand flag hoisting ceremony followed by patriotic performances, march past, and speeches honoring our nation.',
      image: culturalImage,
      attendees: 2500,
      highlights: ['Flag Hoisting', 'March Past', 'Cultural Show', 'Guest Speech']
    },
    {
      title: 'Annual Sports Meet 2025',
      date: 'February 1-3, 2025',
      time: '8:00 AM - 5:00 PM',
      location: 'Sports Complex',
      category: 'sports',
      description: 'Three-day mega sports extravaganza featuring athletics, team sports, and individual competitions across all age groups.',
      image: sportsImage,
      attendees: 3000,
      highlights: ['Track Events', 'Field Events', 'Team Sports', 'Prize Distribution']
    },
    {
      title: 'Inter-School Science Exhibition',
      date: 'February 15, 2025',
      time: '9:00 AM - 4:00 PM',
      location: 'Exhibition Hall',
      category: 'academic',
      description: 'Students showcase innovative science projects with participants from 25+ schools competing for top honors.',
      image: academicsImage,
      attendees: 1500,
      highlights: ['Project Display', 'Live Demos', 'Expert Judging', 'Innovation Awards']
    },
    {
      title: 'Annual Day Celebration',
      date: 'March 15, 2025',
      time: '5:00 PM - 9:00 PM',
      location: 'Main Auditorium',
      category: 'cultural',
      description: 'Grand celebration featuring spectacular cultural performances, prize distribution, and chief guest address.',
      image: culturalImage,
      attendees: 2000,
      highlights: ['Dance Performances', 'Drama', 'Music Concert', 'Awards Ceremony']
    },
    {
      title: 'International Yoga Day',
      date: 'June 21, 2025',
      time: '6:00 AM - 8:00 AM',
      location: 'School Ground',
      category: 'special',
      description: 'Mass yoga session celebrating wellness and mindfulness with expert instructors leading various asanas.',
      image: studentsImage,
      attendees: 1800,
      highlights: ['Mass Yoga', 'Meditation', 'Health Talks', 'Wellness Fair']
    },
    {
      title: 'Talent Hunt Competition',
      date: 'March 25, 2025',
      time: '10:00 AM - 5:00 PM',
      location: 'Performing Arts Center',
      category: 'cultural',
      description: 'Discover hidden talents across singing, dancing, acting, stand-up comedy, and more.',
      image: culturalImage,
      attendees: 800,
      highlights: ['Singing', 'Dancing', 'Acting', 'Stand-up']
    },
    {
      title: 'Model United Nations',
      date: 'April 5-6, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'Conference Hall',
      category: 'academic',
      description: 'Two-day MUN conference with delegates debating global issues and proposing resolutions.',
      image: libraryImage,
      attendees: 400,
      highlights: ['Committee Sessions', 'Debates', 'Crisis Simulation', 'Best Delegate Awards']
    },
    {
      title: 'Environment Day Celebration',
      date: 'June 5, 2025',
      time: '8:00 AM - 2:00 PM',
      location: 'Campus & Surroundings',
      category: 'special',
      description: 'Tree plantation drive, awareness rallies, and eco-friendly initiatives.',
      image: heroImage,
      attendees: 1200,
      highlights: ['Tree Plantation', 'Rally', 'Poster Competition', 'Clean-up Drive']
    },
  ];

  const pastEvents = [
    {
      title: 'Christmas Carnival 2024',
      date: 'December 20, 2024',
      category: 'cultural',
      image: culturalImage,
      highlights: ['Carol singing competition', 'Santa Claus visit', 'Fun games and prizes', 'Christmas feast'],
      attendees: 2200,
      gallery: true
    },
    {
      title: 'Inter-School Debate Championship',
      date: 'December 15, 2024',
      category: 'academic',
      image: libraryImage,
      highlights: ['20 schools participated', 'Our team secured 2nd place', 'Best Speaker Award won', 'Panel discussion'],
      attendees: 600,
      gallery: true
    },
    {
      title: 'Diwali Mela',
      date: 'October 30, 2024',
      category: 'cultural',
      image: culturalImage,
      highlights: ['Rangoli competition', 'Diya decoration', 'Cultural performances', 'Food stalls'],
      attendees: 2500,
      gallery: true
    },
    {
      title: 'Sports Week 2024',
      date: 'October 15-20, 2024',
      category: 'sports',
      image: sportsImage,
      highlights: ['Football tournament', 'Basketball championship', 'Swimming competition', 'Athletics meet'],
      attendees: 3000,
      gallery: true
    },
    {
      title: "Children's Day Celebration",
      date: 'November 14, 2024',
      category: 'special',
      image: studentsImage,
      highlights: ['Teachers performed for students', 'Fun activities', 'Special lunch', 'Movie screening'],
      attendees: 2800,
      gallery: true
    },
    {
      title: 'Art & Craft Exhibition',
      date: 'November 5, 2024',
      category: 'cultural',
      image: classroomImage,
      highlights: ['Student artwork display', 'Live art demonstration', 'Craft workshops', 'Art auction'],
      attendees: 900,
      gallery: true
    },
  ];

  const annualEvents = [
    { icon: Flag, name: 'Independence Day', month: 'August 15', color: 'from-orange-500 to-green-500' },
    { icon: Flag, name: 'Republic Day', month: 'January 26', color: 'from-blue-500 to-green-500' },
    { icon: Trophy, name: 'Annual Sports Day', month: 'February', color: 'from-red-500 to-orange-500' },
    { icon: Music, name: 'Annual Day', month: 'March', color: 'from-purple-500 to-pink-500' },
    { icon: BookOpen, name: 'Science Exhibition', month: 'February', color: 'from-blue-500 to-cyan-500' },
    { icon: Palette, name: 'Art Exhibition', month: 'November', color: 'from-pink-500 to-rose-500' },
    { icon: Star, name: "Children's Day", month: 'November 14', color: 'from-yellow-500 to-orange-500' },
    { icon: GraduationCap, name: 'Founders Day', month: 'June', color: 'from-indigo-500 to-purple-500' },
    { icon: Flower2, name: 'Diwali Celebration', month: 'October/November', color: 'from-amber-500 to-yellow-500' },
    { icon: PartyPopper, name: 'Christmas Carnival', month: 'December', color: 'from-red-500 to-green-500' },
    { icon: Sun, name: 'Yoga Day', month: 'June 21', color: 'from-orange-400 to-yellow-400' },
    { icon: Heart, name: 'Teachers Day', month: 'September 5', color: 'from-rose-500 to-pink-500' },
  ];

  const activityCategories = [
    {
      title: 'Cultural Activities',
      icon: Music,
      color: 'from-pink-500 to-rose-600',
      description: 'Music, dance, drama, art exhibitions, and cultural festivals celebrating our rich heritage and diverse traditions.',
      activities: ['Annual Day', 'Talent Shows', 'Festival Celebrations', 'Cultural Competitions', 'Music Concerts', 'Dance Performances', 'Drama Productions', 'Art Exhibitions'],
      image: culturalImage
    },
    {
      title: 'Sports Activities',
      icon: Trophy,
      color: 'from-green-500 to-emerald-600',
      description: 'Competitive sports, athletic events, and fitness programs promoting physical development and team spirit.',
      activities: ['Annual Sports Day', 'Inter-House Tournaments', 'Swimming Championships', 'Athletic Meets', 'Cricket League', 'Football Championship', 'Basketball Tournament', 'Badminton Competition'],
      image: sportsImage
    },
    {
      title: 'Academic Activities',
      icon: BookOpen,
      color: 'from-blue-500 to-indigo-600',
      description: 'Exhibitions, competitions, and events that promote intellectual growth, curiosity, and academic excellence.',
      activities: ['Science Exhibition', 'Quiz Competitions', 'Debate Contests', 'Model UN', 'Math Olympiad', 'Spelling Bee', 'Essay Competition', 'Research Symposium'],
      image: academicsImage
    },
    {
      title: 'Special Celebrations',
      icon: Star,
      color: 'from-amber-500 to-orange-600',
      description: 'National days, cultural festivals, and special occasions that bring our school community together.',
      activities: ['Independence Day', 'Republic Day', "Teachers' Day", "Children's Day", 'Diwali', 'Christmas', 'Holi', 'Eid Celebrations'],
      image: studentsImage
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'cultural': return 'bg-pink-500';
      case 'sports': return 'bg-green-500';
      case 'academic': return 'bg-blue-500';
      case 'special': return 'bg-amber-500';
      default: return 'bg-secondary';
    }
  };

  const filteredEvents = upcomingEvents.filter(event => {
    const matchesCategory = activeCategory === 'all' || event.category === activeCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <PageBanner
        title="Events & Activities"
        subtitle="Celebrating achievements, fostering community spirit, and creating memories that last a lifetime"
        breadcrumbs={[
          { label: 'Student Life', href: '/student-life' },
          { label: 'Events & Activities' },
        ]}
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

      {/* Upcoming Events */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Upcoming Events"
            subtitle="Mark your calendars for these exciting events and be part of the action"
            centered
          />
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-secondary/20'
                  }`}
                >
                  <category.icon size={16} />
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchQuery}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 group"
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getCategoryColor(event.category)}`}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-white/90 text-sm">
                        <Users size={14} />
                        <span>{event.attendees.toLocaleString()} expected</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-secondary" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-secondary" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-secondary" />
                        {event.location}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {event.highlights.slice(0, 3).map((highlight, idx) => (
                        <span key={idx} className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                          {highlight}
                        </span>
                      ))}
                      {event.highlights.length > 3 && (
                        <span className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                          +{event.highlights.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">No events found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Annual Events Calendar */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 decorative-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
              Annual Events Calendar
            </h2>
            <div className="gold-accent mx-auto mb-4" />
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Mark these signature events that define our school year and bring our community together
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {annualEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-5 text-center border border-white/20 hover:bg-white/20 transition-colors group"
              >
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <event.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-semibold text-primary-foreground text-sm mb-1">{event.name}</h4>
                <p className="text-xs text-secondary">{event.month}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Recent Event Highlights"
            subtitle="Relive the memorable moments from our recent celebrations and activities"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft group"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className={`px-2 py-1 rounded text-white text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </span>
                    <span className="text-white/90 text-xs bg-black/30 px-2 py-1 rounded">{event.date}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <Users size={14} />
                      <span>{event.attendees.toLocaleString()} attended</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-lg font-bold text-foreground mb-3">{event.title}</h4>
                  <ul className="space-y-2 mb-4">
                    {event.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="w-3 h-3 text-secondary flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  {event.gallery && (
                    <Link
                      to="/gallery"
                      className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all"
                    >
                      View Gallery
                      <ChevronRight size={14} />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/gallery"
              className="btn-gold inline-flex items-center gap-2"
            >
              View Full Event Gallery
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Activity Categories */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Activity Categories"
            subtitle="Diverse activities catering to every student's interests and talents"
            centered
          />
          <div className="space-y-12">
            {activityCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="rounded-2xl shadow-strong w-full aspect-[4/3] object-cover"
                    />
                    <div className={`absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                      <category.icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {category.title}
                  </h3>
                  <div className="gold-accent mb-4" />
                  <p className="text-muted-foreground mb-6 leading-relaxed">{category.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {category.activities.map((activity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                        <span className="text-foreground">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Event Memories"
            subtitle="Glimpses from our memorable events and celebrations"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[culturalImage, sportsImage, studentsImage, academicsImage, libraryImage, heroImage, graduationImage, classroomImage].map((image, index) => (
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
                  alt={`Event ${index + 1}`}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    index === 0 || index === 5 ? 'h-full' : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <Camera className="w-5 h-5 text-white mb-1" />
                </div>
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
              <Calendar className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h2 className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
                View Full Academic Calendar
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Check out all scheduled events, holidays, examinations, and important dates for the academic year 2024-25.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/academics/calendar" className="btn-gold inline-flex items-center gap-2">
                  View Calendar
                  <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="bg-white/20 hover:bg-white/30 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
                  Contact Us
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

export default Events;
