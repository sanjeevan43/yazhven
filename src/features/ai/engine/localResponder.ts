import { yazhvenKnowledge } from '../knowledge/yazhvenKnowledge';

/**
 * Generates an instant, truthful response grounded strictly in Yazhven's
 * knowledge base while WebGPU weights warm up or on non-WebGPU browsers.
 */
export function generateInstantLocalResponse(query: string): string {
  const q = query.toLowerCase();

  if (
    q.includes('web-ai') ||
    q.includes('webllm') ||
    q.includes('webgpu') ||
    q.includes('local') ||
    q.includes('in-browser')
  ) {
    return `${yazhvenKnowledge.products[0].description} All inference executes locally on your device via WebGPU and IndexedDB cache with zero external API calls.`;
  }

  if (q.includes('omniflow') || q.includes('mapping') || q.includes('spreadsheet')) {
    const omniflow = yazhvenKnowledge.products.find((p) => p.name.includes('OmniFlow'));
    if (omniflow) {
      return `${omniflow.name} (${omniflow.category}, ${omniflow.status}): ${omniflow.description}`;
    }
  }

  if (q.includes('service') || q.includes('offer') || q.includes('build')) {
    const titles = yazhvenKnowledge.services.map((s) => s.title).join(', ');
    return `Yazhven Technologies offers ${titles}. Reach out via our Contact page (/contact) or ${yazhvenKnowledge.contact.email} to scope your architecture.`;
  }

  if (q.includes('product') || q.includes('tool')) {
    const summary = yazhvenKnowledge.products
      .slice(0, 3)
      .map((p) => `${p.name} (${p.status})`)
      .join(', ');
    return `Yazhven's product ecosystem includes ${summary}. Visit /products to inspect full technical specifications.`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('portfolio')) {
    const titles = yazhvenKnowledge.portfolio
      .slice(0, 3)
      .map((p) => p.title)
      .join(', ');
    return `Selected Yazhven engineering case studies include ${titles}. Browse full architecture breakdowns on the Work page (/work).`;
  }

  if (q.includes('tech') || q.includes('stack') || q.includes('react') || q.includes('3d')) {
    return `Yazhven builds with ${yazhvenKnowledge.technologies.frontend.slice(0, 4).join(', ')}, plus ${yazhvenKnowledge.technologies.aiAnd3D.slice(0, 4).join(', ')} for AI and 3D systems.`;
  }

  if (q.includes('contact') || q.includes('start') || q.includes('hire') || q.includes('email')) {
    return `You can start a project on our Contact page (${yazhvenKnowledge.contact.enquiryUrl}) or email ${yazhvenKnowledge.contact.email} (${yazhvenKnowledge.contact.hours}).`;
  }

  return `${yazhvenKnowledge.company.name}: ${yazhvenKnowledge.company.positioning} Ask about our services, products, 3D/WebGPU architecture, or reach us at ${yazhvenKnowledge.contact.email}.`;
}

