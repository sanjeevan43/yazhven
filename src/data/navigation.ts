export interface NavLink {
  name: string;
  href: string;
  isExternal?: boolean;
  highlight?: boolean;
}

export const mainNavLinks: NavLink[] = [
  { name: 'Services', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'Work', href: '/work' },
  { name: 'About', href: '/about' },
  { name: 'AI Assistant', href: '/assistant', highlight: true },
  { name: 'Contact', href: '/contact' },
];

export const secondaryNavGroups = {
  services: [
    { name: 'All Services Overview', href: '/services' },
    { name: 'Website Development', href: '/services/website-development' },
    { name: 'Web Application Development', href: '/services/web-application-development' },
    { name: 'Mobile Application Development', href: '/services/mobile-application-development' },
    { name: 'Custom Software Development', href: '/services/custom-software-development' },
    { name: 'UI/UX Design', href: '/services/ui-ux-design' },
    { name: 'E-commerce Development', href: '/services/ecommerce-development' },
    { name: 'AI & Automation Solutions', href: '/services/ai-automation-solutions' },
    { name: 'Cloud & Deployment Solutions', href: '/services/cloud-deployment-solutions' },
    { name: 'Website Maintenance & Support', href: '/services/website-maintenance-support' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Process', href: '/process' },
    { name: 'Technologies', href: '/technologies' },
    { name: 'Industries We Serve', href: '/industries' },
    { name: 'Our Team', href: '/team' },
    { name: 'Careers', href: '/careers' },
  ],
  resources: [
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Pricing & Packages', href: '/pricing' },
    { name: 'Client Testimonials', href: '/testimonials' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog & Insights', href: '/blog' },
    { name: 'Client Portal (Preview)', href: '/client-portal' },
  ],
};

export const footerQuickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Our Process', href: '/process' },
  { name: 'Technologies', href: '/technologies' },
  { name: 'Industries We Serve', href: '/industries' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Pricing & Packages', href: '/pricing' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Blog & Insights', href: '/blog' },
  { name: 'Careers', href: '/careers' },
];

export const footerServiceLinks = [
  { name: 'Website Development', href: '/services/website-development' },
  { name: 'Web Application Development', href: '/services/web-application-development' },
  { name: 'Mobile Application Development', href: '/services/mobile-application-development' },
  { name: 'Custom Software Development', href: '/services/custom-software-development' },
  { name: 'UI/UX Design', href: '/services/ui-ux-design' },
  { name: 'E-commerce Development', href: '/services/ecommerce-development' },
  { name: 'AI & Automation Solutions', href: '/services/ai-automation-solutions' },
  { name: 'Cloud & Deployment Solutions', href: '/services/cloud-deployment-solutions' },
  { name: 'Website Maintenance & Support', href: '/services/website-maintenance-support' },
];

export const footerLegalLinks = [
  { name: 'Our Team', href: '/team' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Client Portal', href: '/client-portal' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms & Conditions', href: '/terms-and-conditions' },
  { name: 'Cookie Policy', href: '/cookie-policy' },
];

export const companySocials = [
  { name: 'GitHub', url: 'https://github.com/sanjeevan-code', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sanjeeva-moorthy-m-845917379', icon: 'Linkedin' },
  { name: 'Email', url: 'mailto:contact@yazhven.com', icon: 'Mail' },
];
