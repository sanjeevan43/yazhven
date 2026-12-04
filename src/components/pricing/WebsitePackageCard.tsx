import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { type ReadyMadeWebsitePackage } from '../../data/pricingCalculatorConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WebsitePackageCardProps {
  pkg: ReadyMadeWebsitePackage;
  index: number;
}

export const WebsitePackageCard: React.FC<WebsitePackageCardProps> = ({ pkg, index }) => {
  const prefersReduced = useReducedMotion();
  const isPopular = Boolean(pkg.popular);

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReduced ? undefined : { y: -5 }}
      className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-shadow duration-300 ${
        isPopular
          ? 'bg-gradient-to-b from-[#1E1B4B] via-[#261E63] to-[#2E1065] text-white border-2 border-[#38BDF8] shadow-[0_20px_50px_-12px_rgba(124,58,237,0.34)]'
          : 'bg-white text-slate-900 border border-slate-200 shadow-xs hover:border-violet-400/70 hover:shadow-lg'
      }`}
    >
      {isPopular && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="absolute -top-3.5 left-1/2 -translate-x-1/2"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#7C3AED] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
            <Sparkles className="w-3 h-3" />
            Most Popular
          </span>
        </motion.div>
      )}

      <div className="space-y-5">
        <div className="space-y-1.5">
          <span
            className={`text-xs font-mono font-bold uppercase tracking-wider ${
              isPopular ? 'text-[#38BDF8]' : 'text-sky-600'
            }`}
          >
            {pkg.tier}
          </span>
          <h3
            className={`text-2xl font-extrabold tracking-tight ${
              isPopular ? 'text-white' : 'text-slate-900'
            }`}
          >
            {pkg.name}
          </h3>
        </div>

        <div
          className={`rounded-xl p-4 border ${
            isPopular
              ? 'bg-white/10 border-white/15'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <p
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isPopular ? 'text-[#38BDF8]' : 'text-slate-900'
            }`}
          >
            {pkg.priceRange}
          </p>
          <p
            className={`text-xs font-mono mt-1 ${
              isPopular ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            <span>{pkg.startingAt}</span> · One-Time Project Price
          </p>
        </div>

        <p
          className={`text-xs sm:text-sm leading-relaxed ${
            isPopular ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {pkg.suitableFor}
        </p>

        <div
          className={`pt-4 border-t space-y-3 ${
            isPopular ? 'border-white/15' : 'border-slate-100'
          }`}
        >
          <p
            className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
              isPopular ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Includes
          </p>
          <ul className="space-y-2.5">
            {pkg.includes.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-2.5 text-xs sm:text-[13px] ${
                  isPopular ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    isPopular ? 'text-[#38BDF8]' : 'text-violet-600'
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-8">
        <Button
          to={`/contact?service=${encodeURIComponent(pkg.name)}`}
          variant={isPopular ? 'cyan' : 'primary'}
          size="md"
          className="w-full font-bold"
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          {pkg.buttonLabel}
        </Button>
      </div>
    </motion.article>
  );
};

