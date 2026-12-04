import { yazhvenKnowledge } from '../knowledge/yazhvenKnowledge';

export function buildRelevantContext(query: string): string {
  const q = query.toLowerCase();
  const contextParts: string[] = [];

  // Always include core company identity
  contextParts.push(`COMPANY: ${yazhvenKnowledge.company.name} - ${yazhvenKnowledge.company.tagline}`);
  contextParts.push(`POSITIONING: ${yazhvenKnowledge.company.positioning}`);
  contextParts.push(`MISSION: ${yazhvenKnowledge.company.mission}`);

  // Services matching
  if (
    q.includes('service') ||
    q.includes('offer') ||
    q.includes('hire') ||
    q.includes('build') ||
    q.includes('web') ||
    q.includes('mobile') ||
    q.includes('ai') ||
    q.includes('app') ||
    q.includes('design') ||
    q.includes('backend') ||
    q.includes('api')
  ) {
    const servicesList = yazhvenKnowledge.services
      .map(s => `- ${s.title}: ${s.description} Deliverables: ${s.keyDeliverables.join(', ')}`)
      .join('\n');
    contextParts.push(`SERVICES:\n${servicesList}`);
  }

  // Products matching
  if (
    q.includes('product') ||
    q.includes('engine') ||
    q.includes('web-ai') ||
    q.includes('omniflow') ||
    q.includes('sentinel') ||
    q.includes('transitsync') ||
    q.includes('neuraledge')
  ) {
    const productsList = yazhvenKnowledge.products
      .map(p => `- ${p.name} (${p.category}, Status: ${p.status}): ${p.description} [Tech: ${p.technologies.join(', ')}]`)
      .join('\n');
    contextParts.push(`PRODUCTS:\n${productsList}`);
  }

  // Portfolio / Projects matching
  if (
    q.includes('project') ||
    q.includes('work') ||
    q.includes('case study') ||
    q.includes('portfolio') ||
    q.includes('aurafleet') ||
    q.includes('transit') ||
    q.includes('booking')
  ) {
    const portfolioList = yazhvenKnowledge.portfolio
      .map(p => `- ${p.title} (${p.category}): Solution: ${p.solution} [Tech: ${p.technologies.join(', ')}]`)
      .join('\n');
    contextParts.push(`PORTFOLIO WORK:\n${portfolioList}`);
  }

  // Technologies matching
  if (
    q.includes('tech') ||
    q.includes('stack') ||
    q.includes('react') ||
    q.includes('typescript') ||
    q.includes('webgpu') ||
    q.includes('webllm') ||
    q.includes('python') ||
    q.includes('swift') ||
    q.includes('three') ||
    q.includes('database') ||
    q.includes('sql')
  ) {
    contextParts.push(`TECHNOLOGIES:
- Frontend: ${yazhvenKnowledge.technologies.frontend.join(', ')}
- Mobile: ${yazhvenKnowledge.technologies.mobile.join(', ')}
- AI & 3D: ${yazhvenKnowledge.technologies.aiAnd3D.join(', ')}
- Backend & Cloud: ${yazhvenKnowledge.technologies.backendAndCloud.join(', ')}`);
  }

  // Process matching
  if (
    q.includes('process') ||
    q.includes('how you work') ||
    q.includes('method') ||
    q.includes('lifecycle') ||
    q.includes('sprint') ||
    q.includes('timeline')
  ) {
    const processList = yazhvenKnowledge.developmentProcess
      .map(p => `- Step ${p.step}: ${p.title} — ${p.description}`)
      .join('\n');
    contextParts.push(`DEVELOPMENT PROCESS:\n${processList}`);
  }

  // Contact matching
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('reach') ||
    q.includes('start a project') ||
    q.includes('quote') ||
    q.includes('enquiry') ||
    q.includes('location')
  ) {
    contextParts.push(`CONTACT CHANNELS:
- Email: ${yazhvenKnowledge.contact.email}
- Project Enquiry Form: ${yazhvenKnowledge.contact.enquiryUrl}
- Location: ${yazhvenKnowledge.contact.officeLocation}
- Business Hours: ${yazhvenKnowledge.contact.hours}`);
  }

  return contextParts.join('\n\n');
}
