import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import { ChevronRight } from 'lucide-react';
import heroImage from '@/assets/hero-school.jpg';

const Sitemap: React.FC = () => {
  const sitemapData = [
    {
      title: 'Home',
      href: '/',
      children: [],
    },
    {
      title: 'About Us',
      href: '/about',
      children: [
        { label: 'Vision & Mission', href: '/about/vision-mission' },
        { label: 'Leadership', href: '/about/leadership' },
        { label: "Principal's Message", href: '/about/principal-message' },
        { label: 'Infrastructure', href: '/about/infrastructure' },
      ],
    },
    {
      title: 'Academics',
      href: '/academics',
      children: [
        { label: 'Departments', href: '/academics/departments' },
        { label: 'Learning Programs', href: '/academics/learning-programs' },
        { label: 'Academic Calendar', href: '/academics/calendar' },
      ],
    },
    {
      title: 'Admissions',
      href: '/admissions',
      children: [
        { label: 'Fee Structure', href: '/admissions/fees' },
        { label: 'Documents Required', href: '/admissions/documents' },
        { label: 'FAQs', href: '/admissions/faqs' },
      ],
    },
    {
      title: 'Student Life',
      href: '/student-life',
      children: [],
    },
    {
      title: 'News & Events',
      href: '/news',
      children: [
        { label: 'News', href: '/news' },
        { label: 'Events', href: '/events' },
      ],
    },
    {
      title: 'Gallery',
      href: '/gallery',
      children: [],
    },
    {
      title: 'Contact',
      href: '/contact',
      children: [],
    },
    {
      title: 'Legal',
      href: '#',
      children: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Use', href: '/terms' },
      ],
    },
  ];

  return (
    <Layout>
      <PageBanner
        title="Sitemap"
        subtitle="Navigate through all pages of our website"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Sitemap', href: '/sitemap' },
        ]}
        backgroundImage={heroImage}
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sitemapData.map((section, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-shadow duration-300"
                >
                  <Link
                    to={section.href}
                    className="font-serif text-xl font-semibold text-foreground hover:text-primary transition-colors flex items-center gap-2 mb-4"
                  >
                    {section.title}
                    <ChevronRight size={18} className="text-secondary" />
                  </Link>
                  {section.children.length > 0 && (
                    <ul className="space-y-2 pl-4 border-l-2 border-secondary/30">
                      {section.children.map((child, idx) => (
                        <li key={idx}>
                          <Link
                            to={child.href}
                            className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 py-1"
                          >
                            <span className="w-2 h-0.5 bg-secondary/50" />
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Navigation */}
            <div className="mt-16 p-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl border border-border">
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 text-center">
                Quick Navigation
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { label: 'Apply Now', href: '/admissions' },
                  { label: 'Contact Us', href: '/contact' },
                  { label: 'Virtual Tour', href: '/gallery' },
                  { label: 'Fee Structure', href: '/admissions/fees' },
                  { label: 'Academic Calendar', href: '/academics/calendar' },
                ].map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="px-6 py-3 bg-background border border-border rounded-full text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Sitemap;