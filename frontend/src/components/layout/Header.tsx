import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight, Phone, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

const navItems: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About the School", href: "/about", description: "Our story and values" },
      { label: "Vision & Mission", href: "/about/vision-mission", description: "What drives us forward" },
      { label: "Principal's Message", href: "/about/principal-message", description: "Words from our leader" },
      { label: "Leadership", href: "/about/leadership", description: "Meet our management" },
      { label: "Infrastructure", href: "/about/infrastructure", description: "World-class facilities" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Curriculum", href: "/academics", description: "Our academic framework" },
      { label: "Departments", href: "/academics/departments", description: "Subject excellence" },
      { label: "Programs", href: "/academics/programs", description: "Learning pathways" },
      { label: "Calendar", href: "/academics/calendar", description: "Important dates" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "How to Apply", href: "/admissions", description: "Start your journey" },
      { label: "Fee Structure", href: "/admissions/fees", description: "Investment in future" },
      { label: "Documents", href: "/admissions/documents", description: "Required paperwork" },
      { label: "FAQs", href: "/admissions/faqs", description: "Common questions" },
    ],
  },
  {
    label: "Student Life",
    href: "/student-life",
    children: [
      { label: "Clubs & Activities", href: "/student-life", description: "Beyond classroom" },
      { label: "Events", href: "/student-life/events", description: "Celebrations & programs" },
      { label: "Gallery", href: "/gallery", description: "Moments captured" },
    ],
  },
  {
    label: "News",
    href: "/news",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const isExactActive = (href: string) => location.pathname === href;
  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(href + "/");
  const isParentActive = (item: NavItem) => {
    if (item.children) {
      return item.children.some((child) => isExactActive(child.href));
    }
    return isActive(item.href);
  };

  return (
    <header className="w-full relative z-50">
      {/* Slim Top Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 h-10 flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone size={14} />
              <span className="hidden sm:inline">+91 98765 43210</span>
            </a>
            <a
              href="mailto:info@prestigeacademy.edu.in"
              className="hidden md:flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <Mail size={14} />
              <span>info@prestigeacademy.edu.in</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline text-primary-foreground/80">Empowering Future Leaders Since 1985</span>
            <Link
              to="/admissions"
              className="bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-xs font-bold hover:bg-secondary/90 transition-colors"
            >
              APPLY NOW
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={cn(
          "bg-white transition-all duration-300 sticky top-0 z-50",
          isScrolled ? "shadow-strong" : "shadow-soft",
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-medium group-hover:shadow-strong transition-all duration-300 group-hover:scale-105 overflow-hidden">
                  <img src="/Prestige.png" alt="Prestige Academy Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-primary tracking-tight">Prestige</h1>
                <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase">Academy</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.href}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2.5 font-medium text-sm rounded-lg transition-all duration-200",
                      isParentActive(item)
                        ? "text-primary bg-primary/5"
                        : "text-foreground/80 hover:text-primary hover:bg-primary/5",
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-200 ml-0.5",
                          activeDropdown === item.label && "rotate-180",
                        )}
                      />
                    )}
                    {isParentActive(item) && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-secondary rounded-full"
                      />
                    )}
                  </Link>

                  {/* Mega Dropdown */}
                  {item.children && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 pt-2"
                        >
                          <div className="bg-white rounded-xl shadow-strong border border-border/50 overflow-hidden min-w-[280px]">
                            <div className="p-2">
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  to={child.href}
                                  className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group/item",
                                    isExactActive(child.href) ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                                  )}
                                >
                                  <div className="flex-1">
                                    <p
                                      className={cn(
                                        "font-medium text-sm",
                                        isExactActive(child.href) ? "text-primary-foreground" : "text-foreground",
                                      )}
                                    >
                                      {child.label}
                                    </p>
                                    {child.description && (
                                      <p
                                        className={cn(
                                          "text-xs mt-0.5",
                                          isExactActive(child.href)
                                            ? "text-primary-foreground/70"
                                            : "text-muted-foreground",
                                        )}
                                      >
                                        {child.description}
                                      </p>
                                    )}
                                  </div>
                                  <ChevronRight
                                    size={14}
                                    className={cn(
                                      "opacity-0 -translate-x-2 transition-all group-hover/item:opacity-100 group-hover/item:translate-x-0",
                                      isExactActive(child.href) ? "text-primary-foreground" : "text-muted-foreground",
                                    )}
                                  />
                                </Link>
                              ))}
                            </div>
                            <div className="bg-muted/50 px-4 py-3 border-t border-border/50">
                              <Link
                                to={item.href}
                                className="flex items-center gap-2 text-xs font-semibold text-primary hover:text-secondary transition-colors"
                              >
                                View All {item.label}
                                <ArrowRight size={12} />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-primary-foreground font-semibold px-5 py-2.5 rounded-lg shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <span className="text-sm">Get Started</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={24} className="text-foreground" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={24} className="text-foreground" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-border bg-white overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
                {navItems.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center gap-2">
                      <Link
                        to={item.href}
                        onClick={() => !item.children && setIsMobileMenuOpen(false)}
                        className={cn(
                          "flex-1 px-4 py-3 rounded-lg font-medium transition-colors",
                          isParentActive(item)
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground hover:bg-muted",
                        )}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                          className={cn(
                            "p-3 rounded-lg transition-colors",
                            isParentActive(item) ? "text-primary bg-primary/10" : "text-foreground hover:bg-muted",
                          )}
                        >
                          <ChevronDown
                            size={18}
                            className={cn(
                              "transition-transform duration-200",
                              openDropdown === item.label && "rotate-180",
                            )}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.children && openDropdown === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-4 mt-1 space-y-1 border-l-2 border-secondary pl-4 py-2">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={cn(
                                  "block px-4 py-2.5 rounded-lg text-sm transition-colors",
                                  isActive(child.href)
                                    ? "bg-primary text-primary-foreground font-medium"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                <div className="pt-4 space-y-2">
                  <Link
                    to="/admissions"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-accent text-primary-foreground font-semibold px-6 py-3.5 rounded-lg shadow-medium transition-all"
                  >
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
