import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import principalImage from '@/assets/principal.jpg';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Parent of Class 10 Student',
    content: "Prestige Academy has transformed my daughter's approach to learning. The teachers are incredibly supportive, and the facilities are world-class. We couldn't be happier with our choice. The holistic development programs have truly helped her grow as a person.",
    image: principalImage,
    rating: 5,
  },
  {
    id: 2,
    name: 'Rahul Menon',
    role: 'Alumni, Batch of 2020',
    content: 'The foundation I received at Prestige Academy prepared me exceptionally well for IIT. The STEM program and dedicated faculty made all the difference in my academic journey. I will always be grateful for the opportunities I had here.',
    image: principalImage,
    rating: 5,
  },
  {
    id: 3,
    name: 'Dr. Anita Krishnan',
    role: 'Parent & Pediatrician',
    content: 'What sets this school apart is its focus on holistic development. My son has grown not just academically but also in confidence, creativity, and character. The values instilled here will stay with him for life.',
    image: principalImage,
    rating: 5,
  },
  {
    id: 4,
    name: 'Arjun Reddy',
    role: 'Alumni, Batch of 2018',
    content: 'The sports facilities and coaching at Prestige are exceptional. I was able to pursue my passion for cricket while maintaining academic excellence. The school truly believes in developing well-rounded individuals.',
    image: principalImage,
    rating: 5,
  },
  {
    id: 5,
    name: 'Mrs. Lakshmi Nair',
    role: 'Parent of Class 8 Student',
    content: "The communication between teachers and parents is excellent. Regular updates, parent-teacher meetings, and the school app keep us informed about our child's progress. It's a true partnership in education.",
    image: principalImage,
    rating: 5,
  },
  {
    id: 6,
    name: 'Vikram Joshi',
    role: 'Alumni, Batch of 2019',
    content: 'The cultural programs at Prestige helped me discover my passion for music. Today, I\'m pursuing music professionally, and it all started with the encouragement I received from my teachers here.',
    image: principalImage,
    rating: 5,
  },
];

const TestimonialsSection: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const goToPrevious = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="section-padding bg-muted relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10" ref={containerRef}>
        <SectionHeading
          title="What Our Community Says"
          subtitle="Hear from parents and alumni about their Prestige Academy experience"
          centered
        />

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="bg-card rounded-3xl p-8 md:p-12 shadow-strong relative overflow-hidden"
              >
                {/* Quote decoration */}
                <Quote className="absolute top-6 left-6 w-16 h-16 text-secondary/10" />
                <Quote className="absolute bottom-6 right-6 w-12 h-12 text-secondary/10 rotate-180" />

                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className="flex-shrink-0">
                    <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-secondary/30 shadow-lg">
                      <img
                        src={testimonials[current].image}
                        alt={testimonials[current].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="text-center md:text-left flex-1">
                    {/* Rating */}
                    <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                      ))}
                    </div>

                    <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                      "{testimonials[current].content}"
                    </p>

                    <div>
                      <p className="font-serif text-2xl font-bold text-foreground">
                        {testimonials[current].name}
                      </p>
                      <p className="text-secondary font-medium">{testimonials[current].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToPrevious}
              className="w-14 h-14 rounded-full bg-card shadow-medium flex items-center justify-center hover:bg-muted transition-colors border border-border"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === current ? 'bg-secondary w-10' : 'bg-muted-foreground/30 w-2.5 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToNext}
              className="w-14 h-14 rounded-full bg-card shadow-medium flex items-center justify-center hover:bg-muted transition-colors border border-border"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
