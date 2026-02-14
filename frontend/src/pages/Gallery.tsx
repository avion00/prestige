import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Camera, Play, ChevronLeft, ChevronRight, Grid, LayoutGrid,
  ZoomIn, Heart, Share2, Download, Filter, Search, ArrowRight,
  Calendar, MapPin, Users, Star, Trophy, Music, BookOpen, Palette
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import culturalImage from '@/assets/cultural.jpg';
import sportsImage from '@/assets/sports.jpg';
import libraryImage from '@/assets/library.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import heroImage from '@/assets/hero-school.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';
import principalImage from '@/assets/principal.jpg';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('masonry');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { value: '500+', label: 'Photos', icon: Camera },
    { value: '50+', label: 'Events', icon: Calendar },
    { value: '10+', label: 'Categories', icon: Grid },
    { value: '5000+', label: 'Memories', icon: Heart },
  ];

  const categories = [
    { id: 'all', label: 'All Photos', icon: LayoutGrid, count: 36 },
    { id: 'campus', label: 'Campus', icon: MapPin, count: 8 },
    { id: 'academics', label: 'Academics', icon: BookOpen, count: 7 },
    { id: 'sports', label: 'Sports', icon: Trophy, count: 6 },
    { id: 'cultural', label: 'Cultural', icon: Music, count: 8 },
    { id: 'events', label: 'Events', icon: Calendar, count: 7 },
  ];

  const images = [
    // Campus
    { src: heroImage, category: 'campus', title: 'Main Campus Building', description: 'Our iconic main building with modern architecture', event: 'Campus Tour 2024', likes: 234 },
    { src: classroomImage, category: 'campus', title: 'Smart Classrooms', description: 'State-of-the-art digital classrooms', event: 'Infrastructure Upgrade', likes: 189 },
    { src: libraryImage, category: 'campus', title: 'Central Library', description: 'Our extensive library with 50,000+ books', event: 'Library Week', likes: 156 },
    { src: heroImage, category: 'campus', title: 'Campus Grounds', description: 'Lush green campus spread over 10 acres', event: 'Campus Day', likes: 278 },
    { src: classroomImage, category: 'campus', title: 'Computer Labs', description: 'Advanced computer labs with latest technology', event: 'Tech Day', likes: 145 },
    { src: heroImage, category: 'campus', title: 'School Entrance', description: 'Grand entrance welcoming students', event: 'Opening Day', likes: 312 },
    { src: libraryImage, category: 'campus', title: 'Reading Corner', description: 'Peaceful reading spaces for students', event: 'Book Fair', likes: 167 },
    { src: classroomImage, category: 'campus', title: 'Science Block', description: 'Dedicated science wing with labs', event: 'Science Week', likes: 198 },
    
    // Academics
    { src: academicsImage, category: 'academics', title: 'Science Laboratory', description: 'Students conducting experiments', event: 'Science Exhibition 2024', likes: 203 },
    { src: libraryImage, category: 'academics', title: 'Library Session', description: 'Students engaged in research', event: 'Research Week', likes: 178 },
    { src: classroomImage, category: 'academics', title: 'Interactive Learning', description: 'Classroom discussions and debates', event: 'Learning Festival', likes: 145 },
    { src: academicsImage, category: 'academics', title: 'Chemistry Lab', description: 'Practical experiments in chemistry', event: 'Lab Day', likes: 167 },
    { src: libraryImage, category: 'academics', title: 'Study Groups', description: 'Collaborative learning sessions', event: 'Exam Prep', likes: 134 },
    { src: academicsImage, category: 'academics', title: 'Physics Experiments', description: 'Hands-on physics learning', event: 'Science Fair', likes: 189 },
    { src: classroomImage, category: 'academics', title: 'Presentation Day', description: 'Students presenting projects', event: 'Project Week', likes: 156 },
    
    // Sports
    { src: sportsImage, category: 'sports', title: 'Annual Sports Day', description: 'Athletes competing in track events', event: 'Sports Day 2024', likes: 345 },
    { src: sportsImage, category: 'sports', title: 'Football Championship', description: 'Inter-house football finals', event: 'Football League', likes: 289 },
    { src: sportsImage, category: 'sports', title: 'Basketball Tournament', description: 'School team in action', event: 'Basketball Championship', likes: 234 },
    { src: sportsImage, category: 'sports', title: 'Swimming Competition', description: 'State-level swimming event', event: 'Aqua Fest', likes: 198 },
    { src: sportsImage, category: 'sports', title: 'Athletics Meet', description: 'District athletics championship', event: 'Athletics Day', likes: 267 },
    { src: sportsImage, category: 'sports', title: 'Cricket Match', description: 'Inter-school cricket tournament', event: 'Cricket League', likes: 312 },
    
    // Cultural
    { src: culturalImage, category: 'cultural', title: 'Annual Day Performance', description: 'Grand cultural extravaganza', event: 'Annual Day 2024', likes: 456 },
    { src: culturalImage, category: 'cultural', title: 'Dance Competition', description: 'Classical dance performances', event: 'Dance Festival', likes: 378 },
    { src: culturalImage, category: 'cultural', title: 'Music Concert', description: 'School band live performance', event: 'Music Night', likes: 345 },
    { src: culturalImage, category: 'cultural', title: 'Drama Production', description: 'Annual theater production', event: 'Drama Fest', likes: 267 },
    { src: culturalImage, category: 'cultural', title: 'Art Exhibition', description: 'Student artwork showcase', event: 'Art Week', likes: 234 },
    { src: culturalImage, category: 'cultural', title: 'Talent Show', description: 'Students showcasing talents', event: 'Talent Hunt', likes: 289 },
    { src: culturalImage, category: 'cultural', title: 'Folk Dance', description: 'Traditional folk performances', event: 'Cultural Day', likes: 312 },
    { src: culturalImage, category: 'cultural', title: 'Fashion Show', description: 'Creative fashion showcase', event: 'Style Week', likes: 256 },
    
    // Events
    { src: graduationImage, category: 'events', title: 'Graduation Ceremony', description: 'Class of 2024 celebrates', event: 'Graduation Day', likes: 567 },
    { src: studentsImage, category: 'events', title: 'Independence Day', description: 'Patriotic celebrations', event: 'August 15, 2024', likes: 423 },
    { src: principalImage, category: 'events', title: 'Founders Day', description: 'Honoring our legacy', event: 'Founders Day 2024', likes: 345 },
    { src: studentsImage, category: 'events', title: 'Teachers Day', description: 'Celebrating our mentors', event: 'September 5, 2024', likes: 389 },
    { src: graduationImage, category: 'events', title: 'Prize Distribution', description: 'Recognizing excellence', event: 'Awards Night', likes: 278 },
    { src: studentsImage, category: 'events', title: 'Childrens Day', description: 'Fun-filled celebration', event: 'November 14, 2024', likes: 456 },
    { src: culturalImage, category: 'events', title: 'Diwali Celebration', description: 'Festival of lights', event: 'Diwali 2024', likes: 489 },
  ];

  const featuredAlbums = [
    { 
      title: 'Annual Day 2024', 
      cover: culturalImage, 
      count: 45, 
      date: 'March 2024',
      description: 'Grand cultural celebration with performances'
    },
    { 
      title: 'Sports Week', 
      cover: sportsImage, 
      count: 68, 
      date: 'February 2024',
      description: 'Week-long sports extravaganza'
    },
    { 
      title: 'Graduation 2024', 
      cover: graduationImage, 
      count: 52, 
      date: 'April 2024',
      description: 'Farewell to our graduating batch'
    },
    { 
      title: 'Science Exhibition', 
      cover: academicsImage, 
      count: 38, 
      date: 'January 2024',
      description: 'Innovative projects by students'
    },
  ];

  const filteredImages = images.filter(img => {
    const matchesCategory = activeCategory === 'all' || img.category === activeCategory;
    const matchesSearch = img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         img.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex((_, i) => i === selectedImage);
    if (direction === 'prev') {
      setSelectedImage(currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1);
    } else {
      setSelectedImage(currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0);
    }
  };

  return (
    <Layout>
      <PageBanner
        title="Photo Gallery"
        subtitle="Capturing precious moments and memories from our vibrant campus life"
        breadcrumbs={[{ label: 'Gallery' }]}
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

      {/* Featured Albums */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Featured Albums"
            subtitle="Browse through our curated collections of memorable events"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAlbums.map((album, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm font-medium">
                    {album.count} photos
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif text-lg font-bold text-white mb-1">{album.title}</h3>
                    <p className="text-white/80 text-sm">{album.date}</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-muted-foreground text-sm">{album.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Gallery */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Our Gallery"
            subtitle="Explore moments captured across our campus and events"
            centered
          />

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search photos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div className="flex flex-wrap gap-2 flex-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background text-muted-foreground hover:bg-secondary/20'
                  }`}
                >
                  <category.icon size={16} />
                  <span className="hidden sm:inline">{category.label}</span>
                  <span className="text-xs opacity-70">({category.count})</span>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('masonry')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'masonry' ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground'}`}
              >
                <LayoutGrid size={20} />
              </button>
            </div>
          </div>

          {/* Image Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + viewMode + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={viewMode === 'masonry' 
                ? 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4'
                : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
              }
            >
              {filteredImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className={`group relative overflow-hidden rounded-xl shadow-soft cursor-pointer ${
                    viewMode === 'masonry' ? 'break-inside-avoid' : ''
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                      viewMode === 'grid' ? 'aspect-square' : ''
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Quick actions */}
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <Heart size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <ZoomIn size={14} />
                    </button>
                  </div>

                  {/* Info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-primary-foreground font-semibold text-sm">{image.title}</p>
                    <p className="text-primary-foreground/70 text-xs">{image.event}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-primary-foreground/80 text-xs">
                        <Heart size={12} /> {image.likes}
                      </span>
                      <span className="text-primary-foreground/60 text-xs capitalize">{image.category}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <Camera className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">No photos found matching your criteria.</p>
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-gold inline-flex items-center gap-2">
              Load More Photos
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Video Highlights"
            subtitle="Watch the best moments from our events and activities"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Annual Day 2024 Highlights', duration: '5:32', views: '2.3K', image: culturalImage },
              { title: 'Sports Day Championship', duration: '8:15', views: '1.8K', image: sportsImage },
              { title: 'Graduation Ceremony', duration: '12:45', views: '3.1K', image: graduationImage },
              { title: 'Science Exhibition Tour', duration: '6:20', views: '1.2K', image: academicsImage },
              { title: 'Campus Virtual Tour', duration: '4:55', views: '5.6K', image: heroImage },
              { title: 'Student Life at Prestige', duration: '7:30', views: '2.9K', image: studentsImage },
            ].map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft group cursor-pointer"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 rounded px-2 py-1 text-white text-xs">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{video.title}</h4>
                  <p className="text-sm text-muted-foreground">{video.views} views</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 decorative-pattern opacity-10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Camera className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
              Share Your Memories
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Have photos from school events? We'd love to feature them in our gallery. Share your memories with the school community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
                Submit Photos
                <ArrowRight size={18} />
              </Link>
              <Link to="/student-life/events" className="bg-white/20 hover:bg-white/30 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
                View Events
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[selectedImage]?.src}
                alt={filteredImages[selectedImage]?.title}
                className="w-full h-full object-contain rounded-lg"
              />
              
              {/* Image info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold text-lg">{filteredImages[selectedImage]?.title}</h3>
                    <p className="text-white/70 text-sm">{filteredImages[selectedImage]?.description}</p>
                    <p className="text-secondary text-sm mt-1">{filteredImages[selectedImage]?.event}</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <Heart size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <Share2 size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
              {selectedImage + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;
