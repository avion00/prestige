import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
  backgroundImage?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

const PageBanner: React.FC<PageBannerProps> = ({
  title,
  subtitle,
  breadcrumbs = [],
  backgroundImage,
  ctaText,
  ctaLink,
  secondaryCtaText,
  secondaryCtaLink,
}) => {
  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center overflow-hidden">
      {/* Background Image */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1e3c]/95 via-[#0f1e3c]/85 to-[#0f1e3c]/70" />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 decorative-pattern opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      
      <div className="container mx-auto px-6 relative z-10 py-20">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
            <Link to="/" className="hover:text-secondary transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                <ChevronRight size={14} className="text-white/40" />
                {crumb.href ? (
                  <Link to={crumb.href} className="hover:text-secondary transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {/* Title */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
          {title}
        </h1>

        {/* Gold Accent Line */}
        <div className="w-24 h-1.5 bg-gradient-to-r from-secondary to-secondary/50 rounded-full mb-6" />

        {/* Subtitle */}
        {subtitle && (
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-8 leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* CTA Buttons */}
        {(ctaText || secondaryCtaText) && (
          <div className="flex flex-wrap gap-4">
            {ctaText && ctaLink && (
              <Link
                to={ctaLink}
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                {ctaText}
                <ArrowRight size={18} />
              </Link>
            )}
            {secondaryCtaText && secondaryCtaLink && (
              <Link
                to={secondaryCtaLink}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                {secondaryCtaText}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageBanner;
