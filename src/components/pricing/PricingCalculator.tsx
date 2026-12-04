import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  Check,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  CALCULATOR_FEATURE_CATEGORIES,
  CALCULATOR_MAINTENANCE_OPTIONS,
  CALCULATOR_PROJECT_TYPES,
} from '../../data/pricingCalculatorConfig';
import {
  buildCustomQuoteQuery,
  calculatePricingEstimate,
  clampFeatureQuantity,
  DEFAULT_CALCULATOR_SELECTION,
  formatINR,
  type CalculatorSelection,
} from '../../lib/pricingCalculator';
import { AnimatedPriceNumber } from './AnimatedPriceNumber';
import { Button } from '../ui/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const PricingCalculator: React.FC = () => {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  const [selection, setSelection] = useState<CalculatorSelection>(DEFAULT_CALCULATOR_SELECTION);

  const estimate = useMemo(() => calculatePricingEstimate(selection), [selection]);

  const handleSelectProjectType = (projectTypeId: string) => {
    setSelection((prev) => ({
      ...prev,
      projectTypeId,
    }));
  };

  const handleToggleFeature = (featureId: string, hasQuantity?: boolean) => {
    setSelection((prev) => {
      const exists = prev.selectedFeatureIds.includes(featureId);
      if (exists) {
        return {
          ...prev,
          selectedFeatureIds: prev.selectedFeatureIds.filter((id) => id !== featureId),
        };
      }
      const currentQty = prev.quantities[featureId] ?? 1;
      return {
        ...prev,
        selectedFeatureIds: [...prev.selectedFeatureIds, featureId],
        quantities: hasQuantity
          ? { ...prev.quantities, [featureId]: Math.max(1, currentQty) }
          : prev.quantities,
      };
    });
  };

  const handleQuantityChange = (featureId: string, delta: number, maxQty = 25) => {
    setSelection((prev) => {
      const current = prev.quantities[featureId] ?? 1;
      const next = clampFeatureQuantity(current + delta, maxQty);
      if (next <= 0) {
        return {
          ...prev,
          selectedFeatureIds: prev.selectedFeatureIds.filter((id) => id !== featureId),
          quantities: { ...prev.quantities, [featureId]: 1 },
        };
      }
      const nextSelected = prev.selectedFeatureIds.includes(featureId)
        ? prev.selectedFeatureIds
        : [...prev.selectedFeatureIds, featureId];
      return {
        ...prev,
        selectedFeatureIds: nextSelected,
        quantities: { ...prev.quantities, [featureId]: next },
      };
    });
  };

  const handleSelectMaintenance = (maintenanceId: string) => {
    setSelection((prev) => ({
      ...prev,
      maintenanceId,
    }));
  };

  const handleResetAll = () => {
    setSelection(DEFAULT_CALCULATOR_SELECTION);
  };

  const handleRemoveAllFeatures = () => {
    setSelection((prev) => ({
      ...prev,
      selectedFeatureIds: [],
      maintenanceId: CALCULATOR_MAINTENANCE_OPTIONS[0].id,
    }));
  };

  const handleGetCustomQuote = () => {
    const query = buildCustomQuoteQuery(estimate);
    navigate(`/contact?${query}`);
  };

  return (
    <div className="space-y-8">
      {/* Sticky Quick Summary Bar for Mobile */}
      <div className="lg:hidden sticky top-20 z-30 rounded-xl border border-violet-500/35 bg-[#1E1B4B]/95 px-4 py-3 text-white shadow-lg backdrop-blur-md flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            Estimated Price
          </p>
          <p className="text-lg font-extrabold text-[#38BDF8]">
            <AnimatedPriceNumber
              value={estimate.estimatedTotal}
              suffix={estimate.hasThirdPartyOnwards ? '+' : ''}
            />
          </p>
        </div>
        <a
          href="#calculator-summary"
          className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#38BDF8] to-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>View Summary ({estimate.lineItems.length})</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Feature Selection Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* A. Select Project Type */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600">
                  Step A · Required
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Select Project Type
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500">Choose 1 base option</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Select Project Type">
              {CALCULATOR_PROJECT_TYPES.map((type) => {
                const isSelected = selection.projectTypeId === type.id;
                return (
                  <label
                    key={type.id}
                    className={`relative flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-all ${
                      isSelected
                        ? 'border-violet-600 bg-sky-50/70 ring-1 ring-violet-600/25'
                        : 'border-slate-200 bg-white hover:border-violet-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="calculator-project-type"
                      value={type.id}
                      checked={isSelected}
                      onChange={() => handleSelectProjectType(type.id)}
                      className="sr-only"
                    />
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{type.name}</span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-xs font-bold shrink-0 ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {formatINR(type.basePrice)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {type.description}
                    </p>
                  </label>
                );
              })}
            </div>
          </div>

          {/* B–F. Feature Checkboxes */}
          {CALCULATOR_FEATURE_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4"
            >
              <div className="border-b border-slate-100 pb-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600">
                  Category {category.stepLabel}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {category.features.map((feature) => {
                  const isChecked = selection.selectedFeatureIds.includes(feature.id);
                  const qty = selection.quantities[feature.id] ?? 1;
                  const inputId = `calc-feature-${feature.id}`;

                  return (
                    <div
                      key={feature.id}
                      className={`rounded-xl border p-3.5 sm:p-4 transition-all ${
                        isChecked
                          ? 'border-violet-600 bg-sky-50/50 shadow-2xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <label
                          htmlFor={inputId}
                          className="flex items-start gap-3 cursor-pointer flex-1 select-none"
                        >
                          <input
                            id={inputId}
                            type="checkbox"
                            checked={isChecked}
                            onChange={() =>
                              handleToggleFeature(feature.id, feature.hasQuantity)
                            }
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              isChecked
                                ? 'border-[#7C3AED] bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white'
                                : 'border-slate-300 bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                          </span>
                          <div className="space-y-0.5">
                            <span className="text-sm font-bold text-slate-900 block">
                              {feature.label}
                            </span>
                            <span className="text-xs text-slate-600 block">
                              {feature.description}
                            </span>
                          </div>
                        </label>

                        <div className="text-right shrink-0 space-y-2">
                          <span className="inline-block font-mono text-xs sm:text-sm font-bold text-violet-700">
                            {formatINR(feature.price)}
                            {feature.priceSuffix ? ` ${feature.priceSuffix}` : ''}
                          </span>

                          {feature.hasQuantity && (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                aria-label={`Decrease ${feature.label} quantity`}
                                onClick={() =>
                                  handleQuantityChange(
                                    feature.id,
                                    -1,
                                    feature.maxQuantity ?? 25,
                                  )
                                }
                                disabled={!isChecked}
                                className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:border-violet-500 disabled:opacity-40"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span
                                data-testid={`qty-${feature.id}`}
                                className="min-w-[1.75rem] text-center font-mono text-xs font-bold text-slate-900"
                              >
                                {isChecked ? qty : 0}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase ${feature.label} quantity`}
                                onClick={() =>
                                  handleQuantityChange(
                                    feature.id,
                                    1,
                                    feature.maxQuantity ?? 25,
                                  )
                                }
                                className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:border-violet-500"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* G. Support and Maintenance */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600">
                  Category G · Single Selection
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Support and Maintenance
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500">Select 1 duration</span>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              role="radiogroup"
              aria-label="Support and Maintenance"
            >
              {CALCULATOR_MAINTENANCE_OPTIONS.map((option) => {
                const isSelected = selection.maintenanceId === option.id;
                return (
                  <label
                    key={option.id}
                    className={`cursor-pointer rounded-xl border p-4 transition-all ${
                      isSelected
                        ? 'border-violet-600 bg-sky-50/70 ring-1 ring-violet-600/25'
                        : 'border-slate-200 bg-white hover:border-violet-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="calculator-maintenance"
                      value={option.id}
                      checked={isSelected}
                      onChange={() => handleSelectMaintenance(option.id)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{option.label}</span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {option.price === 0 ? option.badge ?? 'Included' : formatINR(option.price)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {option.description}
                    </p>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Pricing Summary Panel */}
        <div id="calculator-summary" className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border-2 border-violet-400/40 bg-gradient-to-b from-[#1E1B4B] to-[#131126] text-white p-6 sm:p-7 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
                  Live Estimate Breakdown
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  Your Custom Solution
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRemoveAllFeatures}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-amber-300 hover:text-amber-300 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Remove all</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Selected Base Project */}
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Selected Project Type
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  {estimate.projectType.name}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#38BDF8]">
                {formatINR(estimate.basePrice)}
              </span>
            </div>

            {/* Itemized Features List */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Selected Features ({estimate.lineItems.length})</span>
                <span>Subtotal: {formatINR(estimate.featuresSubtotal)}</span>
              </div>

              <div className="max-h-64 overflow-y-auto pr-1 space-y-2">
                {estimate.lineItems.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-white/20 bg-white/5 p-4 text-center text-xs text-slate-300">
                    Select checkboxes on the left to customize your solution.
                  </p>
                ) : (
                  <AnimatePresence initial={false}>
                    {estimate.lineItems.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, x: -8 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <button
                            type="button"
                            onClick={() => handleToggleFeature(item.id)}
                            aria-label={`Remove ${item.label}`}
                            className="text-slate-500 hover:text-rose-400 transition-colors shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-slate-200 truncate">
                            {item.label}
                            {item.quantity > 1 ? ` × ${item.quantity}` : ''}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-[#38BDF8] shrink-0">
                          {formatINR(item.totalPrice)}
                          {item.priceSuffix === 'onwards' ? '+' : ''}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Maintenance & Totals */}
            <div className="space-y-2.5 border-t border-white/15 pt-4 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Subtotal (Base + Features)</span>
                <span className="font-mono font-semibold text-white">
                  {formatINR(estimate.subtotalBeforeMaintenance)}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Maintenance: {estimate.maintenance.label}</span>
                <span className="font-mono font-semibold text-[#38BDF8]">
                  {estimate.maintenanceCost === 0
                    ? 'Included'
                    : formatINR(estimate.maintenanceCost)}
                </span>
              </div>
            </div>

            {/* Estimated Total Highlight */}
            <div className="rounded-xl border border-[#38BDF8]/40 bg-white/10 p-5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  Estimated Price
                </span>
                <span className="text-[11px] font-mono text-[#38BDF8]">Estimate Only</span>
              </div>
              <p
                data-testid="calculator-estimated-total"
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#38BDF8]"
              >
                <AnimatedPriceNumber
                  value={estimate.estimatedTotal}
                  suffix={estimate.hasThirdPartyOnwards ? '+' : ''}
                />
              </p>
            </div>

            <Button
              type="button"
              onClick={handleGetCustomQuote}
              variant="cyan"
              size="lg"
              className="w-full font-bold"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Get My Custom Quote
            </Button>

            <div className="flex items-start gap-2 rounded-lg border border-white/15 bg-white/5 p-3 text-[11px] text-slate-300 leading-relaxed">
              <Info className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
              <p>
                Final pricing may vary depending on project requirements, technical complexity and additional integrations. Our team will confirm the final quotation after reviewing your requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

