import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Users, Calendar, Trophy, Star, Palette, Music, Code, Leaf,
  Heart, Camera, Globe, BookOpen, Mic, Drama, Volleyball, Target, Award,
  Lightbulb, Sparkles, GraduationCap, Clock, MapPin, ChevronRight
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import sportsImage from '@/assets/sports.jpg';
import culturalImage from '@/assets/cultural.jpg';
import libraryImage from '@/assets/library.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import academicsImage from '@/assets/academics-lab.jpg';
import heroImage from '@/assets/hero-school.jpg';
import graduationImage from '@/assets/graduation.jpg';

const StudentLife: React.FC = () => {
  const stats = [
    { value: '30+', label: 'Clubs & Societies', icon: Users },
    { value: '100+', label: 'Events Annually', icon: Calendar },
    { value: '50+', label: 'Sports Activities', icon: Trophy },
    { value: '5000+', label: 'Active Members', icon: Heart },
  ];

  const clubs = [
    { icon: Palette, name: 'Art & Design Club', description: 'Express creativity through painting, sculpture, digital art, and graphic design', members: 120, color: 'from-pink-500 to-rose-600' },
    { icon: Music, name: 'Music Society', description: 'Vocal training, instrumental music, band performances, and music production', members: 150, color: 'from-purple-500 to-violet-600' },
    { icon: Code, name: 'Tech Innovation Hub', description: 'Coding bootcamps, robotics, AI projects, app development, and hackathons', members: 180, color: 'from-blue-500 to-cyan-600' },
    { icon: Leaf, name: 'Eco Warriors', description: 'Environmental conservation, sustainability projects, and green initiatives', members: 95, color: 'from-green-500 to-emerald-600' },
    { icon: Drama, name: 'Drama Society', description: 'Theater productions, acting workshops, stage design, and film making', members: 85, color: 'from-orange-500 to-amber-600' },
    { icon: Trophy, name: 'Sports Academy', description: 'Multi-sport training, fitness programs, inter-school competitions', members: 250, color: 'from-red-500 to-rose-600' },
    { icon: Camera, name: 'Photography Club', description: 'Digital photography, videography, photo editing, and exhibitions', members: 75, color: 'from-indigo-500 to-purple-600' },
    { icon: Globe, name: 'Model United Nations', description: 'Debate, diplomacy, global issues, leadership, and public speaking', members: 110, color: 'from-teal-500 to-cyan-600' },
    { icon: BookOpen, name: 'Literary Society', description: 'Creative writing, poetry, book clubs, journalism, and publications', members: 90, color: 'from-amber-500 to-yellow-600' },
    { icon: Mic, name: 'Public Speaking Forum', description: 'Debates, elocution, anchoring, stand-up comedy, and TED-style talks', members: 80, color: 'from-fuchsia-500 to-pink-600' },
    { icon: Lightbulb, name: 'Science Club', description: 'Experiments, research projects, science fairs, and STEM innovations', members: 130, color: 'from-cyan-500 to-blue-600' },
    { icon: Heart, name: 'Social Service League', description: 'Community outreach, NGO partnerships, volunteering, and charity drives', members: 140, color: 'from-rose-500 to-red-600' },
  ];

  const upcomingEvents = [
    { date: 'Jan 15', title: 'Republic Day Celebration', type: 'Cultural', location: 'Main Ground' },
    { date: 'Jan 25', title: 'Inter-House Quiz Competition', type: 'Academic', location: 'Auditorium' },
    { date: 'Feb 10', title: 'Annual Sports Meet', type: 'Sports', location: 'Sports Complex' },
    { date: 'Feb 28', title: 'Science Exhibition', type: 'Academic', location: 'Exhibition Hall' },
    { date: 'Mar 15', title: 'Annual Day Function', type: 'Cultural', location: 'Main Auditorium' },
    { date: 'Mar 25', title: 'Talent Hunt Competition', type: 'Cultural', location: 'Performing Arts Center' },
    { date: 'Apr 05', title: 'Earth Day Celebration', type: 'Environmental', location: 'Campus Grounds' },
    { date: 'Apr 20', title: 'Art & Craft Exhibition', type: 'Creative', location: 'Art Gallery' },
  ];

  const activities = [
    {
      title: 'Sports & Athletics Excellence',
      description: 'Comprehensive sports program featuring state-of-the-art facilities and professional coaching. Students participate in inter-school, district, state, and national level competitions across multiple sports disciplines.',
      image: sportsImage,
      highlights: ['Olympic-Standard Training', 'Professional Coaches', 'Inter-School Competitions', 'National Level Participation', 'Fitness Programs', 'Sports Scholarships'],
      stats: { teams: '25+', coaches: '15', medals: '200+' }
    },
    {
      title: 'Cultural Programs & Arts',
      description: 'Rich cultural activities celebrating diversity through dance, music, drama, and traditional arts. Our students perform at prestigious events and win accolades at various cultural competitions.',
      image: culturalImage,
      highlights: ['Annual Day Productions', 'Festival Celebrations', 'Inter-School Competitions', 'Music & Dance Academy', 'Theater Productions', 'Art Exhibitions'],
      stats: { events: '50+', awards: '100+', artists: '500+' }
    },
    {
      title: 'Academic Excellence Beyond Classroom',
      description: 'Extending learning beyond textbooks with olympiads, debates, research projects, and innovation challenges. Students are encouraged to explore, question, and discover.',
      image: libraryImage,
      highlights: ['Science Olympiads', 'Model UN Conferences', 'Research Programs', 'Debate Championships', 'Quiz Competitions', 'Innovation Labs'],
      stats: { olympiads: '10+', projects: '200+', scholars: '150+' }
    },
    {
      title: 'Community Service & Leadership',
      description: 'Building responsible citizens through community outreach, environmental initiatives, and social service projects. Students develop empathy, leadership, and a sense of social responsibility.',
      image: studentsImage,
      highlights: ['NGO Partnerships', 'Village Adoption', 'Blood Donation Camps', 'Environmental Drives', 'Old Age Home Visits', 'Teaching Underprivileged'],
      stats: { hours: '5000+', beneficiaries: '10000+', projects: '50+' }
    },
  ];

  const studentCouncil = [
    { position: 'Head Boy', name: 'Arjun Sharma', image: graduationImage },
    { position: 'Head Girl', name: 'Priya Patel', image: graduationImage },
    { position: 'Sports Captain', name: 'Rahul Singh', image: sportsImage },
    { position: 'Cultural Secretary', name: 'Ananya Gupta', image: culturalImage },
  ];

  const houses = [
    { name: 'Agni House', color: 'from-red-500 to-orange-500', motto: 'Passion & Energy', points: 2450 },
    { name: 'Vayu House', color: 'from-blue-500 to-cyan-500', motto: 'Speed & Agility', points: 2380 },
    { name: 'Prithvi House', color: 'from-green-500 to-emerald-500', motto: 'Strength & Stability', points: 2520 },
    { name: 'Jal House', color: 'from-indigo-500 to-purple-500', motto: 'Flow & Adaptability', points: 2410 },
  ];

  const facilities = [
    { icon: Trophy, name: 'Sports Complex', description: 'Multi-sport facility with courts and tracks' },
    { icon: Music, name: 'Performing Arts Center', description: 'State-of-the-art auditorium and practice rooms' },
    { icon: Camera, name: 'Media Studio', description: 'Professional equipment for photography and video' },
    { icon: Code, name: 'Innovation Lab', description: 'Robotics, 3D printing, and maker space' },
    { icon: Palette, name: 'Art Gallery', description: 'Exhibition space for student artwork' },
    { icon: BookOpen, name: 'Resource Center', description: 'Research materials and study spaces' },
  ];

  const getCategoryColor = (type: string) => {
    switch (type) {
      case 'Cultural': return 'bg-pink-500';
      case 'Sports': return 'bg-green-500';
      case 'Academic': return 'bg-blue-500';
      case 'Environmental': return 'bg-emerald-500';
      case 'Creative': return 'bg-purple-500';
      default: return 'bg-secondary';
    }
  };

  return (
    <Layout>
      <PageBanner
        title="Student Life"
        subtitle="A vibrant campus experience filled with learning, growth, and unforgettable memories"
        breadcrumbs={[{ label: 'Student Life' }]}
        backgroundImage={sportsImage}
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

      {/* Introduction */}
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
                title="Beyond the Classroom"
                subtitle="Where Passions Meet Purpose"
              />
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Prestige Academy, education extends far beyond textbooks. We believe in nurturing 
                well-rounded individuals through diverse co-curricular activities that foster creativity, 
                leadership, teamwork, and personal growth.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our vibrant student life program offers something for everyone – from sports and arts 
                to technology and community service. Students are encouraged to explore their interests, 
                develop new skills, and form lasting friendships that extend beyond graduation.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted rounded-xl p-4">
                  <Sparkles className="w-8 h-8 text-secondary mb-2" />
                  <h4 className="font-semibold text-foreground">Discover Talents</h4>
                  <p className="text-sm text-muted-foreground">Find your hidden potential</p>
                </div>
                <div className="bg-muted rounded-xl p-4">
                  <Target className="w-8 h-8 text-secondary mb-2" />
                  <h4 className="font-semibold text-foreground">Achieve Goals</h4>
                  <p className="text-sm text-muted-foreground">Reach new heights</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <img src={studentsImage} alt="Happy Students" className="rounded-2xl shadow-strong w-full aspect-[4/3] object-cover" />
                <img src={culturalImage} alt="Cultural Activities" className="rounded-2xl shadow-soft w-full aspect-square object-cover" />
              </div>
              <div className="space-y-4 pt-8">
                <img src={sportsImage} alt="Sports" className="rounded-2xl shadow-soft w-full aspect-square object-cover" />
                <img src={libraryImage} alt="Academic Activities" className="rounded-2xl shadow-strong w-full aspect-[4/3] object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clubs & Societies */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Clubs & Societies"
            subtitle="Join a community of like-minded peers and pursue your passions with expert guidance"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {clubs.map((club, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-strong transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${club.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <club.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {club.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{club.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Users size={14} className="text-secondary" />
                    <span className="text-muted-foreground">{club.members} members</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* House System */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4"
            >
              The House System
            </motion.h2>
            <div className="gold-accent mx-auto mb-4" />
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Our four houses foster healthy competition, team spirit, and school pride through various inter-house events
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {houses.map((house, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20"
              >
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${house.color} mx-auto mb-4 flex items-center justify-center shadow-lg`}>
                  <Award className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary-foreground mb-2">{house.name}</h3>
                <p className="text-secondary text-sm mb-3">"{house.motto}"</p>
                <div className="bg-white/20 rounded-lg py-2 px-4">
                  <p className="text-primary-foreground font-bold">{house.points}</p>
                  <p className="text-primary-foreground/70 text-xs">Points</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities & Programs */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Activities & Programs"
            subtitle="Diverse opportunities for growth, achievement, and self-discovery"
            centered
          />
          <div className="space-y-16">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="rounded-2xl shadow-strong w-full aspect-[4/3] object-cover"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-card rounded-xl shadow-strong p-4 hidden md:block">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        {Object.entries(activity.stats).map(([key, value], idx) => (
                          <div key={idx}>
                            <p className="font-serif text-xl font-bold text-primary">{value}</p>
                            <p className="text-xs text-muted-foreground capitalize">{key}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {activity.title}
                  </h3>
                  <div className="gold-accent mb-4" />
                  <p className="text-muted-foreground mb-6 leading-relaxed">{activity.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {activity.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-muted rounded-lg p-3">
                        <Star className="w-4 h-4 text-secondary flex-shrink-0" />
                        <span className="text-foreground text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="World-Class Facilities"
            subtitle="State-of-the-art infrastructure supporting student activities"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 shadow-soft flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <facility.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{facility.name}</h4>
                  <p className="text-sm text-muted-foreground">{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events & Student Council */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Upcoming Events */}
            <div className="lg:col-span-2">
              <SectionHeading
                title="Upcoming Events"
                subtitle="Mark your calendar for these exciting events"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                {upcomingEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 bg-card rounded-xl p-4 shadow-soft hover:shadow-strong transition-shadow"
                  >
                    <div className="w-16 h-16 bg-primary rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-secondary text-xs font-medium">
                        {event.date.split(' ')[0]}
                      </span>
                      <span className="text-primary-foreground text-xl font-bold">
                        {event.date.split(' ')[1]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">{event.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={12} />
                        <span className="truncate">{event.location}</span>
                      </div>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs text-white ${getCategoryColor(event.type)}`}>
                        {event.type}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
              <Link
                to="/student-life/events"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all mt-6"
              >
                View All Events
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Student Council */}
            <div>
              <SectionHeading
                title="Student Council"
                subtitle="Our elected leaders"
              />
              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <div className="space-y-4 mb-6">
                  {studentCouncil.map((member, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4 p-3 bg-muted rounded-xl"
                    >
                      <img src={member.image} alt={member.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <p className="font-semibold text-foreground">{member.name}</p>
                        <p className="text-sm text-secondary">{member.position}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-muted rounded-lg p-4 text-center">
                    <p className="font-serif text-2xl font-bold text-primary">20</p>
                    <p className="text-sm text-muted-foreground">Council Members</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4 text-center">
                    <p className="font-serif text-2xl font-bold text-primary">60+</p>
                    <p className="text-sm text-muted-foreground">Events Led</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground italic text-center">
                  "Leadership is not about being in charge. It's about taking care of those in your charge."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Preview */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            title="Life at Prestige Academy"
            subtitle="Glimpses of memorable moments"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[studentsImage, sportsImage, culturalImage, libraryImage, academicsImage, heroImage, classroomImage, graduationImage].map((image, index) => (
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
                  alt={`Campus life ${index + 1}`}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    index === 0 || index === 7 ? 'h-full' : 'aspect-square'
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

      {/* Gallery CTA */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 decorative-pattern opacity-10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <GraduationCap className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
              Be Part of Our Vibrant Community
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join Prestige Academy and experience a student life that nurtures your talents, builds your character, and creates memories that last a lifetime.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admissions" className="btn-gold inline-flex items-center gap-2">
                Apply Now
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="bg-white/20 hover:bg-white/30 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default StudentLife;
