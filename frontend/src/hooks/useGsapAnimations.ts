import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapFadeIn = (options?: { delay?: number; duration?: number; y?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    gsap.fromTo(
      ref.current,
      { 
        opacity: 0, 
        y: options?.y || 60 
      },
      {
        opacity: 1,
        y: 0,
        duration: options?.duration || 0.8,
        delay: options?.delay || 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, [options?.delay, options?.duration, options?.y]);
  
  return ref;
};

export const useGsapStagger = (childSelector: string, options?: { stagger?: number; y?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    const children = ref.current.querySelectorAll(childSelector);
    
    gsap.fromTo(
      children,
      { 
        opacity: 0, 
        y: options?.y || 40 
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: options?.stagger || 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, [childSelector, options?.stagger, options?.y]);
  
  return ref;
};

export const useGsapParallax = (speed: number = 0.5) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    gsap.to(ref.current, {
      yPercent: -30 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }, [speed]);
  
  return ref;
};

export const useGsapTextReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    const text = ref.current;
    
    gsap.fromTo(
      text,
      { 
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0 
      },
      {
        clipPath: 'inset(0 0% 0 0)',
        opacity: 1,
        duration: 1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: text,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);
  
  return ref;
};

export const useGsapScale = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    gsap.fromTo(
      ref.current,
      { 
        scale: 0.8, 
        opacity: 0 
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);
  
  return ref;
};

export const useGsapRotate = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    gsap.to(ref.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'linear',
    });
  }, []);
  
  return ref;
};

export const useGsapFloat = (options?: { amplitude?: number; duration?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    gsap.to(ref.current, {
      y: options?.amplitude || 15,
      duration: options?.duration || 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, [options?.amplitude, options?.duration]);
  
  return ref;
};

export const useGsapCounter = (end: number, options?: { duration?: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    const obj = { val: 0 };
    
    gsap.to(obj, {
      val: end,
      duration: options?.duration || 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = Math.floor(obj.val).toLocaleString() + (options?.suffix || '');
        }
      },
    });
  }, [end, options?.duration, options?.suffix]);
  
  return ref;
};

export const useGsapMagneticHover = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    const el = ref.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(el, {
        x: x * 0.1,
        y: y * 0.1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    };
    
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  
  return ref;
};
