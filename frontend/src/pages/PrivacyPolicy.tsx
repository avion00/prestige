import React from 'react';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import heroImage from '@/assets/hero-school.jpg';

const PrivacyPolicy: React.FC = () => {
  const sections = [
    {
      title: 'Information We Collect',
      content: [
        'Personal information (name, email, phone number, address) provided during admission inquiries or registration.',
        'Academic records and student performance data.',
        'Payment and billing information for fee transactions.',
        'Website usage data through cookies and analytics tools.',
        'Communication records including emails, messages, and feedback.',
      ],
    },
    {
      title: 'How We Use Your Information',
      content: [
        'To process admissions and maintain student records.',
        'To communicate important updates, events, and announcements.',
        'To improve our educational services and website experience.',
        'To process payments and maintain financial records.',
        'To comply with legal and regulatory requirements.',
      ],
    },
    {
      title: 'Information Sharing',
      content: [
        'We do not sell, trade, or rent personal information to third parties.',
        'Information may be shared with authorized educational bodies and government agencies as required by law.',
        'We may share data with trusted service providers who assist in school operations under strict confidentiality agreements.',
      ],
    },
    {
      title: 'Data Security',
      content: [
        'We implement industry-standard security measures to protect your data.',
        'Access to personal information is restricted to authorized personnel only.',
        'Regular security audits are conducted to ensure data protection.',
        'Secure encryption is used for all sensitive data transmissions.',
      ],
    },
    {
      title: 'Your Rights',
      content: [
        'Access and review your personal information held by us.',
        'Request corrections to inaccurate or incomplete data.',
        'Opt-out of non-essential communications.',
        'Request deletion of your data subject to legal retention requirements.',
      ],
    },
    {
      title: 'Cookies Policy',
      content: [
        'Our website uses cookies to enhance user experience.',
        'Cookies help us understand website usage patterns and improve functionality.',
        'You can manage cookie preferences through your browser settings.',
      ],
    },
    {
      title: 'Contact Us',
      content: [
        'For privacy-related inquiries, contact our Data Protection Officer at privacy@prestigeacademy.edu.in',
        'Address: 123 Education Lane, Whitefield, Bangalore, Karnataka 560066',
        'Phone: +91 98765 43210',
      ],
    },
  ];

  return (
    <Layout>
      <PageBanner
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy', href: '/privacy' },
        ]}
        backgroundImage={heroImage}
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground text-lg mb-8">
              At Prestige Academy, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard the data you provide to us.
            </p>
            <p className="text-sm text-muted-foreground mb-12">
              Last updated: January 1, 2024
            </p>

            <div className="space-y-12">
              {sections.map((section, index) => (
                <div key={index} className="bg-card rounded-xl p-8 border border-border">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                      {index + 1}
                    </span>
                    {section.title}
                  </h2>
                  <ul className="space-y-3">
                    {section.content.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;