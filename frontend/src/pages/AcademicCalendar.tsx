import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, MapPin, Tag, Download, Bell, BookOpen, Trophy, Users, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';

const AcademicCalendar: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 0));

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const events = [
    { date: '2025-01-01', title: 'New Year Holiday', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-01-15', title: 'Pongal/Makar Sankranti', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-01-20', title: 'PTM - Primary Section', type: 'meeting', color: 'bg-blue-500' },
    { date: '2025-01-26', title: 'Republic Day', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-02-01', title: 'Annual Sports Day', type: 'event', color: 'bg-green-500' },
    { date: '2025-02-14', title: 'Unit Test 3 Begins', type: 'exam', color: 'bg-orange-500' },
    { date: '2025-02-21', title: 'Science Exhibition', type: 'event', color: 'bg-green-500' },
    { date: '2025-03-01', title: 'Annual Day Rehearsals', type: 'event', color: 'bg-green-500' },
    { date: '2025-03-10', title: 'Annual Examination Begins', type: 'exam', color: 'bg-orange-500' },
    { date: '2025-03-15', title: 'Annual Day Celebration', type: 'event', color: 'bg-green-500' },
    { date: '2025-03-31', title: 'Last Working Day', type: 'academic', color: 'bg-purple-500' },
    { date: '2025-04-01', title: 'Summer Vacation Begins', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-06-01', title: 'New Academic Year Begins', type: 'academic', color: 'bg-purple-500' },
    { date: '2025-06-15', title: 'Orientation Program', type: 'event', color: 'bg-green-500' },
    { date: '2025-07-15', title: 'First Unit Test', type: 'exam', color: 'bg-orange-500' },
    { date: '2025-08-15', title: 'Independence Day', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-09-05', title: "Teachers' Day", type: 'event', color: 'bg-green-500' },
    { date: '2025-10-02', title: 'Gandhi Jayanti', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-10-20', title: 'Dussehra Holidays', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-11-01', title: 'Kannada Rajyotsava', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-11-10', title: 'Diwali Holidays', type: 'holiday', color: 'bg-red-500' },
    { date: '2025-11-14', title: "Children's Day", type: 'event', color: 'bg-green-500' },
    { date: '2025-12-15', title: 'Half-Yearly Exams', type: 'exam', color: 'bg-orange-500' },
    { date: '2025-12-25', title: 'Christmas Holiday', type: 'holiday', color: 'bg-red-500' },
  ];

  const upcomingEvents = events.slice(0, 6);

  const termDates = [
    { term: 'Term 1', start: 'June 1, 2025', end: 'September 30, 2025', icon: BookOpen },
    { term: 'Term 2', start: 'October 1, 2025', end: 'December 31, 2025', icon: Trophy },
    { term: 'Term 3', start: 'January 1, 2026', end: 'March 31, 2026', icon: GraduationCap },
  ];

  const examSchedule = [
    { name: 'Unit Test 1', dates: 'July 15-20, 2025' },
    { name: 'Half-Yearly Examination', dates: 'September 20-30, 2025' },
    { name: 'Unit Test 2', dates: 'November 15-20, 2025' },
    { name: 'Unit Test 3', dates: 'February 14-20, 2026' },
    { name: 'Annual Examination', dates: 'March 10-25, 2026' },
  ];

  const quickStats = [
    { value: '200+', label: 'Working Days' },
    { value: '25', label: 'Holidays' },
    { value: '5', label: 'Examinations' },
    { value: '20+', label: 'Events' },
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2 h-20 md:h-24" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDate(day);
      const isToday = new Date().getDate() === day && 
                      new Date().getMonth() === currentMonth.getMonth() && 
                      new Date().getFullYear() === currentMonth.getFullYear();
      days.push(
        <div
          key={day}
          className={`p-2 h-20 md:h-24 border border-border/50 bg-card hover:bg-muted/50 transition-colors rounded-lg ${isToday ? 'ring-2 ring-primary' : ''}`}
        >
          <div className={`font-medium text-sm mb-1 ${isToday ? 'text-primary' : 'text-foreground'}`}>{day}</div>
          <div className="space-y-1">
            {dayEvents.slice(0, 2).map((event, idx) => (
              <div
                key={idx}
                className={`text-xs px-1.5 py-0.5 rounded truncate text-white ${event.color}`}
              >
                {event.title}
              </div>
            ))}
            {dayEvents.length > 2 && (
              <div className="text-xs text-muted-foreground">+{dayEvents.length - 2} more</div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <Layout>
      <PageBanner
        title="Academic Calendar"
        subtitle="Important dates, events, and schedule for the academic year 2025-26"
        breadcrumbs={[
          { label: 'Academics', href: '/academics' },
          { label: 'Academic Calendar' },
        ]}
        backgroundImage={graduationImage}
      />

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {quickStats.map((stat, index) => (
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

      {/* Calendar Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Calendar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-card rounded-3xl shadow-xl overflow-hidden border border-border/50">
                {/* Calendar Header */}
                <div className="bg-gradient-to-r from-primary to-primary/80 p-6 flex items-center justify-between">
                  <button
                    onClick={prevMonth}
                    className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </h2>
                  <button
                    onClick={nextMonth}
                    className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 bg-muted/50">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-3 text-center font-medium text-muted-foreground text-sm">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 p-2">
                  {renderCalendar()}
                </div>

                {/* Legend */}
                <div className="p-4 border-t border-border/50 flex flex-wrap gap-4">
                  {[
                    { color: 'bg-red-500', label: 'Holiday' },
                    { color: 'bg-green-500', label: 'Event' },
                    { color: 'bg-orange-500', label: 'Examination' },
                    { color: 'bg-blue-500', label: 'Meeting' },
                    { color: 'bg-purple-500', label: 'Academic' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="text-xs text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Upcoming Events */}
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg">
                <h3 className="font-serif text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Bell className="w-4 h-4 text-primary" />
                  </div>
                  Upcoming Events
                </h3>
                <div className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${event.color}`} />
                      <div>
                        <p className="text-sm font-medium text-foreground">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Term Dates */}
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg">
                <h3 className="font-serif text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  Term Dates
                </h3>
                <div className="space-y-3">
                  {termDates.map((term, index) => (
                    <div key={index} className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <term.icon className="w-4 h-4 text-primary" />
                        <p className="font-medium text-foreground text-sm">{term.term}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{term.start} - {term.end}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exam Schedule */}
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg">
                <h3 className="font-serif text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Tag className="w-4 h-4 text-primary" />
                  </div>
                  Examination Schedule
                </h3>
                <div className="space-y-3">
                  {examSchedule.map((exam, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-xl">
                      <p className="text-sm font-medium text-foreground">{exam.name}</p>
                      <p className="text-xs text-muted-foreground">{exam.dates}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <Download className="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h3 className="font-serif text-3xl font-bold text-white mb-4">
              Download Full Calendar
            </h3>
            <p className="text-white/80 mb-8">
              Get the complete academic calendar for the year 2025-26 in PDF format for easy reference.
            </p>
            <button className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg">
              <Download size={18} />
              Download PDF Calendar
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AcademicCalendar;
