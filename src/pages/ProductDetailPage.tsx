import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, Github } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, StaggerGrid, StaggerItem } from '../components/animation';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { productsData } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildProductSchemas } from '../lib/seoSchema';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = productsData.find((p) => p.slug === slug);

  usePageMeta(
    product ? product.name : 'Product Not Found',
    product
      ? `${product.tagline} — ${product.shortDescription}`
      : 'The requested product slug could not be located in our verified product catalog.',
    product
      ? { ogType: 'product', structuredData: buildProductSchemas(product) }
      : { robots: 'noindex, nofollow' },
  );

  if (!product) {
    return (
      <PageContainer>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
          <Badge variant="cyan" dot size="md">
            Product Catalog
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Product Not Found
          </h1>
          <p className="text-sm text-slate-600">
            The requested product slug could not be located in our verified product catalog.
          </p>
          <div>
            <Button to="/products" variant="cyan" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back to Product Catalog
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  const relatedProducts = productsData.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <PageContainer>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <Link to="/" className="hover:text-violet-700 font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-violet-700 font-medium">
              Products
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-900">{product.name}</span>
          </nav>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold text-sky-600 hover:text-violet-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Products</span>
          </Link>
        </div>

        {/* Product Hero Header */}
        <PageHeroReveal className="bg-white rounded-xl p-8 sm:p-12 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="neutral" size="md">
              {product.category}
            </Badge>

            <Badge
              variant={
                product.status === 'Available'
                  ? 'cyan'
                  : product.status === 'In Development'
                  ? 'neutral'
                  : 'amber'
              }
              dot
              size="md"
            >
              Status: {product.status}
            </Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              {product.name}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-sky-600">
              {product.tagline}
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {product.fullDescription}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
            {product.demoUrl && (
              <Button
                to={product.demoUrl}
                isExternal={!product.demoUrl.startsWith('/')}
                variant="cyan"
                size="md"
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                Launch Demo
              </Button>
            )}

            {product.repoUrl && (
              <Button
                to={product.repoUrl}
                isExternal={true}
                variant="outline"
                size="md"
                leftIcon={<Github className="w-4 h-4" />}
              >
                View Repository
              </Button>
            )}

            <Button
              to={`/contact?product=${encodeURIComponent(product.name)}`}
              variant="secondary"
              size="md"
            >
              Enquire About Commercial Licensing
            </Button>
          </div>
        </PageHeroReveal>

        {/* Feature Highlights Grid */}
        <FadeUp className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Key Features &amp; Architecture
          </h2>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.features.map((feature, idx) => (
              <StaggerItem
                key={idx}
                className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs flex items-start gap-3"
              >
                <div className="h-6 w-6 rounded-sm bg-sky-50 flex items-center justify-center text-violet-600 flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {feature}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </FadeUp>

        {/* Technologies Used */}
        <FadeUp className="bg-[#1E1B4B] text-white p-6 sm:p-8 rounded-xl border border-violet-500/30 space-y-4">
          <h2 className="text-lg font-bold text-white">
            Technology Stack &amp; Libraries
          </h2>
          <div className="flex flex-wrap gap-2">
            {product.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-xs font-mono font-medium px-3 py-1.5 rounded-sm bg-[#251E54] border border-violet-500/30 text-[#38BDF8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeUp>

        {/* Related Products */}
        <FadeUp className="space-y-5 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">More Products from Yazhven</h2>
            <Link to="/products" className="text-xs font-bold text-sky-600 hover:underline">
              All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                to={`/products/${rel.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-400/70 transition-colors space-y-2"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-sky-600">
                  {rel.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-600">
                  {rel.name}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">{rel.tagline}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-600 pt-1">
                  Inspect <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
