import {
  CALCULATOR_FEATURE_CATEGORIES,
  CALCULATOR_MAINTENANCE_OPTIONS,
  CALCULATOR_PROJECT_TYPES,
  type CalculatorFeature,
  type CalculatorProjectType,
  type MaintenanceOption,
} from '../data/pricingCalculatorConfig';

export interface CalculatorSelection {
  projectTypeId: string;
  selectedFeatureIds: string[];
  quantities: Record<string, number>;
  maintenanceId: string;
}

export interface CalculatorLineItem {
  id: string;
  label: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  priceSuffix?: string;
}

export interface PricingEstimateResult {
  projectType: CalculatorProjectType;
  basePrice: number;
  lineItems: CalculatorLineItem[];
  featuresSubtotal: number;
  maintenance: MaintenanceOption;
  maintenanceCost: number;
  subtotalBeforeMaintenance: number;
  estimatedTotal: number;
  hasThirdPartyOnwards: boolean;
}

const featureMap = new Map<string, CalculatorFeature>();
for (const category of CALCULATOR_FEATURE_CATEGORIES) {
  for (const feature of category.features) {
    featureMap.set(feature.id, feature);
  }
}

export const DEFAULT_CALCULATOR_SELECTION: CalculatorSelection = {
  projectTypeId: CALCULATOR_PROJECT_TYPES[0].id,
  selectedFeatureIds: [],
  quantities: {
    'additional-page': 1,
  },
  maintenanceId: CALCULATOR_MAINTENANCE_OPTIONS[0].id,
};

/**
 * Formats a numeric rupee amount with Indian locale grouping (e.g. ₹16,000).
 */
export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${new Intl.NumberFormat('en-IN').format(safe)}`;
}

/**
 * Clamps a feature quantity cleanly between 0 and maxQuantity (default 25).
 */
export function clampFeatureQuantity(value: number, maxQuantity = 25): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(maxQuantity, Math.floor(value)));
}

/**
 * Pure, deterministic pricing calculator evaluation:
 * Base Price + Selected Feature Costs + Quantity Costs + Maintenance Cost = Estimated Total.
 */
export function calculatePricingEstimate(
  selection: CalculatorSelection,
): PricingEstimateResult {
  const projectType =
    CALCULATOR_PROJECT_TYPES.find((pt) => pt.id === selection.projectTypeId) ??
    CALCULATOR_PROJECT_TYPES[0];

  const maintenance =
    CALCULATOR_MAINTENANCE_OPTIONS.find((m) => m.id === selection.maintenanceId) ??
    CALCULATOR_MAINTENANCE_OPTIONS[0];

  // Deduplicate selected feature IDs to prevent duplicate charges
  const uniqueFeatureIds = Array.from(new Set(selection.selectedFeatureIds));
  const lineItems: CalculatorLineItem[] = [];
  let featuresSubtotal = 0;
  let hasThirdPartyOnwards = false;

  for (const featureId of uniqueFeatureIds) {
    const feature = featureMap.get(featureId);
    if (!feature) continue;

    const quantity = feature.hasQuantity
      ? clampFeatureQuantity(selection.quantities[feature.id] ?? 1, feature.maxQuantity ?? 25)
      : 1;

    if (quantity <= 0) continue;

    const totalPrice = feature.price * quantity;
    featuresSubtotal += totalPrice;
    if (feature.priceSuffix === 'onwards') {
      hasThirdPartyOnwards = true;
    }

    lineItems.push({
      id: feature.id,
      label: feature.label,
      quantity,
      unitPrice: feature.price,
      totalPrice,
      priceSuffix: feature.priceSuffix,
    });
  }

  const basePrice = projectType.basePrice;
  const maintenanceCost = maintenance.price;
  const subtotalBeforeMaintenance = basePrice + featuresSubtotal;
  const estimatedTotal = subtotalBeforeMaintenance + maintenanceCost;

  return {
    projectType,
    basePrice,
    lineItems,
    featuresSubtotal,
    maintenance,
    maintenanceCost,
    subtotalBeforeMaintenance,
    estimatedTotal,
    hasThirdPartyOnwards,
  };
}

/**
 * Maps estimated total to the nearest ContactPage budget range dropdown option.
 */
export function mapEstimateToBudgetOption(estimatedTotal: number): string {
  if (estimatedTotal <= 10000) return '₹6,000 – ₹10,000';
  if (estimatedTotal <= 20000) return '₹15,000 – ₹20,000';
  if (estimatedTotal <= 40000) return '₹25,000 – ₹40,000';
  if (estimatedTotal <= 80000) return '₹50,000 – ₹80,000+';
  return 'Custom Quotation';
}

/**
 * Produces a concise human-readable custom quote breakdown for ContactPage prefill.
 */
export function formatCustomQuoteSummary(estimate: PricingEstimateResult): string {
  const featureLines =
    estimate.lineItems.length > 0
      ? estimate.lineItems
          .map((item) => {
            const qtyLabel = item.quantity > 1 ? ` (x${item.quantity})` : '';
            const suffix = item.priceSuffix ? ` ${item.priceSuffix}` : '';
            return `- ${item.label}${qtyLabel}: ${formatINR(item.totalPrice)}${suffix}`;
          })
          .join('\n')
      : '- No extra add-on features selected';

  return [
    'Custom Package Estimate Summary:',
    `Project Type: ${estimate.projectType.name} (Base: ${formatINR(estimate.basePrice)})`,
    'Selected Features:',
    featureLines,
    `Support & Maintenance: ${estimate.maintenance.label} (${
      estimate.maintenanceCost === 0 ? 'Included' : formatINR(estimate.maintenanceCost)
    })`,
    `Estimated Total: ${formatINR(estimate.estimatedTotal)}${
      estimate.hasThirdPartyOnwards ? '+' : ''
    }`,
    '',
    'Additional project notes:',
  ].join('\n');
}

/**
 * Builds query string parameters sent to /contact?....
 */
export function buildCustomQuoteQuery(estimate: PricingEstimateResult): string {
  const params = new URLSearchParams();
  params.set('service', estimate.projectType.name);
  params.set('budget', mapEstimateToBudgetOption(estimate.estimatedTotal));
  params.set('basePrice', String(estimate.basePrice));
  params.set('maintenance', `${estimate.maintenance.label} (${estimate.maintenanceCost === 0 ? 'Included' : formatINR(estimate.maintenanceCost)})`);
  params.set('quoteTotal', `${formatINR(estimate.estimatedTotal)}${estimate.hasThirdPartyOnwards ? '+' : ''}`);
  params.set(
    'features',
    estimate.lineItems
      .map((item) =>
        item.quantity > 1
          ? `${item.label} x${item.quantity} (${formatINR(item.totalPrice)})`
          : `${item.label} (${formatINR(item.totalPrice)})`,
      )
      .join(' | '),
  );
  params.set('quoteSummary', formatCustomQuoteSummary(estimate));
  return params.toString();
}

