import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const PricingCard = ({ title, description, priceRange, features = [], isRecommended = false }: { title: string; description: string; priceRange: string; features?: string[]; isRecommended?: boolean }) => {
  return (
    <article
      className={`relative flex h-full w-full min-w-0 flex-col rounded-2xl border p-5 text-left shadow-sm transition-[border-color,box-shadow] duration-300 sm:p-6 lg:p-7 ${
        isRecommended
          ? 'border-primary bg-gradient-to-br from-primary/10 via-card to-card shadow-lg'
          : 'border-border bg-card hover:border-primary/40 hover:shadow-lg'
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mb-4 flex min-h-[1.75rem] items-center">
        {isRecommended ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Icon name="Sparkles" size={13} /> Recommended
          </span>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Project package</span>
        )}
      </div>

      <div className="min-w-0 border-b border-border pb-6">
        <h3 className="mb-3 break-words text-2xl font-bold font-heading leading-7 tracking-tight text-foreground sm:min-h-[3.5rem]">{title}</h3>
        <p className="mb-5 break-words text-sm leading-6 text-muted-foreground sm:min-h-[4.5rem]">{description}</p>
        <p className="whitespace-nowrap font-bold leading-tight tracking-tight text-primary" style={{ fontSize: 'clamp(1.625rem, 3vw, 2.125rem)' }}>{priceRange}</p>
        <p className="mt-2 text-xs font-medium text-muted-foreground">USD · per project</p>
      </div>

      <ul className="my-6 min-w-0 flex-1 space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex min-w-0 items-start gap-3">
            <Icon name="CheckCircle2" size={18} className="mt-1 shrink-0 text-success" />
            <span className="min-w-0 flex-1 break-words text-sm leading-6 text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        aria-label={`Discuss the ${title} package`}
        className={`mt-auto inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
          isRecommended
            ? 'border-primary bg-primary text-primary-foreground hover:opacity-90'
            : 'border-border bg-background text-foreground hover:border-primary/50 hover:bg-primary/5'
        }`}
      >
        <span>Get Started</span><Icon name="ArrowRight" size={17} className="shrink-0" />
      </Link>
    </article>
  );
};

export default PricingCard;
