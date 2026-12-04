import React, { useState } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { ProductCard } from '../components/ui/ProductCard';
import { productsData } from '../data/products';
import { Sparkles } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const ProductsPage: React.FC = () => {
  usePageMeta(
    'Software Tools & AI Products',
    'Explore Yazhven Technologies software products: Web-AI Engine (WebGPU/WebLLM), OmniFlow CSV Mapper, Apexon VS Code extension, and telemetry engines.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Products', path: '/products' }]),
        buildWebPageSchema({
          title: 'Software Tools & AI Products | Yazhven Technologies',
          description:
            'Explore Yazhven Technologies software products: Web-AI Engine (WebGPU/WebLLM), OmniFlow CSV Mapper, Apexon VS Code extension, and telemetry engines.',
          path: '/products',
          type: 'CollectionPage',
        }),
      ],
    },
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI & Machine Learning', 'Enterprise Data Tools', 'Developer Tools', 'Mobile & IoT Systems'];

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter((p) => p.category === selectedCategory);

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        {/* Page Header */}
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Product Ecosystem
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Software Tools &amp; <span className="text-violet-600">AI Products</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Proprietary frameworks, client-side AI engines, and productivity extensions built by Yazhven Technologies. Open for demonstration and production deployment.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Category Filter Tabs */}
        <FadeUp className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1E1B4B] text-[#38BDF8] shadow-xs'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 hover:border-violet-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeUp>

        {/* Products Grid */}
        <h2 className="sr-only">Product Catalog</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <FadeUp key={product.id} delay={idx * 0.06}>
              <ProductCard product={product} />
            </FadeUp>
          ))}
        </div>

        {/* Status Classification Note */}
        <FadeUp className="bg-[#1E1B4B] text-slate-300 p-6 sm:p-7 rounded-xl border border-violet-500/30 text-xs sm:text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-white">
            <Sparkles className="w-4 h-4 text-[#38BDF8]" />
            <span>Product Lifecycle Transparency:</span>
          </div>
          <p className="leading-relaxed">
            All Yazhven products are clearly labeled with truthful operational status:{' '}
            <strong className="text-[#38BDF8]">Available</strong> (tested and ready for deployment),{' '}
            <strong className="text-white">In Development</strong> (actively being built in our sprint cycles), or{' '}
            <strong className="text-amber-400">Concept</strong> (architectural prototypes and exploratory designs).
          </p>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
