import React from 'react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import heroImage from '@/assets/hero-school.jpg';

const TermsOfUse: React.FC = () => {
  const sections = [
    {
      title: 'Acceptance of Terms',
      content:
        'By accessing and using the Prestige Academy website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website or services.',
    },
    {
      title: 'Use of Website',
      content:
        'This website is intended to provide information about Prestige Academy, our programs, and services. You agree to use this website only for lawful purposes and in a manner that does not infringe upon or restrict the use of this website by others.',
      list: [
        'Do not use the website in any way that causes damage to the website or impairs its availability.',
        'Do not use the website to transmit any harmful, offensive, or illegal content.',
        'Do not attempt to gain unauthorized access to our systems or networks.',
        'Do not use automated systems or software to extract data from this website.',
      ],
    },
    {
      title: 'Intellectual Property',
      content:
        'All content on this website, including text, graphics, logos, images, and software, is the property of Prestige Academy and is protected by copyright and intellectual property laws.',
      list: [
        'You may view and download content for personal, non-commercial use only.',
        'You may not reproduce, distribute, or create derivative works without written permission.',
        'The Prestige Academy name, logo, and all related trademarks are our exclusive property.',
      ],
    },
    {
      title: 'Student and Parent Responsibilities',
      content:
        'Students and parents using our online portals and services agree to:',
      list: [
        'Maintain the confidentiality of login credentials.',
        'Provide accurate and up-to-date information.',
        'Report any unauthorized use of accounts immediately.',
        'Comply with all school policies and guidelines.',
        'Respect the privacy of other students and staff members.',
      ],
    },
    {
      title: 'Fees and Payments',
      content:
        'All fees and charges are subject to our published fee structure. Payment terms are as follows:',
      list: [
        'Fees must be paid by the specified due dates.',
        'Late payments may incur additional charges as per school policy.',
        'Refund policies are outlined in our admission documentation.',
        'Fee structures may be revised with prior notice.',
      ],
    },
    {
      title: 'Limitation of Liability',
      content:
        'Prestige Academy strives to provide accurate information but does not guarantee that the website will be error-free or uninterrupted. We are not liable for any direct, indirect, or consequential damages arising from the use of our website or services.',
    },
    {
      title: 'Third-Party Links',
      content:
        'Our website may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of these external sites. Accessing third-party links is at your own risk.',
    },
    {
      title: 'Modifications to Terms',
      content:
        'Prestige Academy reserves the right to modify these Terms of Use at any time. Changes will be posted on this page with an updated revision date. Continued use of the website after changes constitutes acceptance of the new terms.',
    },
    {
      title: 'Governing Law',
      content:
        'These Terms of Use are governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.',
    },
    {
      title: 'Contact Information',
      content:
        'For questions regarding these Terms of Use, please contact us at legal@prestigeacademy.edu.in or call +91 98765 43210.',
    },
  ];

  return (
    <Layout>
      <PageBanner
        title="Terms of Use"
        subtitle="Guidelines for using our website and services"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Use', href: '/terms' },
        ]}
        backgroundImage={heroImage}
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground text-lg mb-8">
              Welcome to Prestige Academy. These Terms of Use govern your access to and use of our website, online portals, and related services. Please read them carefully before using our services.
            </p>
            <p className="text-sm text-muted-foreground mb-12">
              Effective date: January 1, 2024
            </p>

            <div className="space-y-8">
              {sections.map((section, index) => (
                <div key={index} className="bg-card rounded-xl p-8 border border-border">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                      {index + 1}
                    </span>
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground mb-4">{section.content}</p>
                  {section.list && (
                    <ul className="space-y-2 mt-4">
                      {section.list.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfUse;