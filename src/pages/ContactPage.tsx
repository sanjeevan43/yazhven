import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ContactFormData, ContactFormErrors, SubmissionResponse } from '../types';
import { validateContactForm } from '../lib/validation';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';
import {
  getPhoneEnquiryHref,
  getWhatsAppEnquiryUrl,
  trackConversionEvent,
  trackFormAbandonment,
} from '../lib/conversion';
import { getExperimentCopy, recordExperimentImpression } from '../lib/abTesting';

type EnquiryMode = 'enquiry' | 'quotation' | 'consultation';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact Us',
    'Start a project or technical consultation with Yazhven Technologies—websites, web & mobile apps, custom software, UI/UX, and AI solutions.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Contact Us', path: '/contact' }]),
        buildWebPageSchema({
          title: 'Contact Us | Yazhven Technologies',
          description:
            'Start a project or technical consultation with Yazhven Technologies—websites, web & mobile apps, custom software, UI/UX, and AI solutions.',
          path: '/contact',
          type: 'ContactPage',
        }),
      ],
    },
  );
  const [searchParams] = useSearchParams();
  const attachedQuoteTotal = searchParams.get('quoteTotal');
  const attachedBasePrice = searchParams.get('basePrice');
  const attachedMaintenance = searchParams.get('maintenance');
  const attachedFeatures = searchParams.get('features');
  const initialModeParam = searchParams.get('mode');
  const resolvedInitialMode: EnquiryMode =
    initialModeParam === 'quotation' || initialModeParam === 'consultation'
      ? initialModeParam
      : 'enquiry';

  const [enquiryMode, setEnquiryMode] = useState<EnquiryMode>(resolvedInitialMode);
  const contactIntroExperiment = getExperimentCopy('contact-form-intro');

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: 'Professional Website',
    budget: '₹15,000 – ₹20,000',
    message: '',
    privacyConsent: false,
    website: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);

  const hasStartedFormRef = useRef(false);
  const submittedRef = useRef(false);
  const touchedFieldsRef = useRef<Set<string>>(new Set());
  const projectTypeRef = useRef(formData.projectType);
  const enquiryModeRef = useRef<EnquiryMode>(enquiryMode);

  useEffect(() => {
    projectTypeRef.current = formData.projectType;
    enquiryModeRef.current = enquiryMode;
  }, [formData.projectType, enquiryMode]);

  useEffect(() => {
    recordExperimentImpression('contact-form-intro', contactIntroExperiment.variant);
  }, [contactIntroExperiment.variant]);

  useEffect(() => {
    const touchedSet = touchedFieldsRef.current;
    return () => {
      if (hasStartedFormRef.current && !submittedRef.current) {
        void trackFormAbandonment(
          projectTypeRef.current,
          touchedSet.size,
          enquiryModeRef.current,
        );
      }
    };
  }, []);

  // Pre-fill project type, city context, and custom calculator breakdown if specified in query string
  useEffect(() => {
    const serviceParam = searchParams.get('service');
    const cityParam = searchParams.get('city');
    const budgetParam = searchParams.get('budget');
    const quoteSummaryParam = searchParams.get('quoteSummary');
    const projectParam = searchParams.get('project');
    const productParam = searchParams.get('product');

    if (quoteSummaryParam) {
      setFormData((prev) => ({
        ...prev,
        projectType: serviceParam || prev.projectType,
        budget: budgetParam || prev.budget,
        message: quoteSummaryParam,
      }));
    } else if (serviceParam) {
      const cityNote = cityParam ? ` for ${cityParam}` : '';
      setFormData((prev) => ({
        ...prev,
        projectType: serviceParam,
        budget: budgetParam || prev.budget,
        message: `Hello Yazhven team, I am interested in inquiring about ${serviceParam}${cityNote}.`,
      }));
    } else if (projectParam) {
      setFormData((prev) => ({
        ...prev,
        message: `Hello Yazhven team, I saw the case study for ${projectParam} and would like to discuss a similar architecture.`,
      }));
    } else if (productParam) {
      setFormData((prev) => ({
        ...prev,
        message: `Hello Yazhven team, I am interested in learning more about licensing or integrating ${productParam}.`,
      }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({ ...prev, [name]: val }));
    setSubmitError(null);

    if (name !== 'website') {
      touchedFieldsRef.current.add(name);
      if (!hasStartedFormRef.current) {
        hasStartedFormRef.current = true;
        void trackConversionEvent('form_start', {
          service_type: formData.projectType,
          enquiry_mode: enquiryMode,
        });
      }
    }

    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Project Enquiry: ${formData.projectType} (${formData.name})`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.phone ? `Phone: ${formData.phone}` : null,
        formData.company ? `Company: ${formData.company}` : null,
        `Service: ${formData.projectType}`,
        `Budget: ${formData.budget || 'Not specified'}`,
        '',
        formData.message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:contact@yazhven.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const now = Date.now();
    if (lastSubmittedAt > 0 && now - lastSubmittedAt < 5000) {
      setSubmitError('Please wait a few seconds before submitting another enquiry.');
      return;
    }

    const { isValid, errors: validationErrors } = validateContactForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setSubmissionResult({
          success: false,
          mode: 'unavailable',
          message:
            'Automated form delivery backend (/api/contact) is not active in this static preview environment. Deploy with Vercel Serverless and RESEND_API_KEY configured, or send directly via email below.',
        });
        return;
      }

      const data: SubmissionResponse = await response.json();

      if (!response.ok) {
        setSubmitError(data.error || 'Failed to submit enquiry. Please verify your fields.');
        return;
      }

      setLastSubmittedAt(Date.now());
      submittedRef.current = true;
      setSubmissionResult(data);
      if (data.mode === 'delivered') {
        void trackConversionEvent('generate_lead', {
          service_type: formData.projectType,
          budget_range: formData.budget || 'unspecified',
          city_region: searchParams.get('city') || 'India',
          enquiry_mode: enquiryMode,
          experiment_variant: contactIntroExperiment.variant,
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          projectType: 'Professional Website',
          budget: '₹15,000 – ₹20,000',
          message: '',
          privacyConsent: false,
          website: '',
        });
      }
    } catch {
      setSubmissionResult({
        success: false,
        mode: 'unavailable',
        message:
          'Unable to reach the /api/contact serverless endpoint. To enable live inbox delivery, configure RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL in your deployment environment, or use the direct email option below.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        {/* Page Header */}
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Start a Project
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Let’s Build <span className="text-violet-600">Something Great</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Reach out to discuss your software engineering specifications, mobile platforms, or in-browser AI integration. We reply within one business day.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Information */}
          <FadeUp direction="right" className="lg:col-span-5 space-y-6">
            <div className="bg-white p-7 sm:p-8 rounded-xl border border-slate-200 shadow-xs space-y-6">
              <h2 className="text-xl font-bold text-slate-900">
                Direct Contact Channels
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-md bg-[#1E1B4B] flex items-center justify-center text-[#38BDF8] flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      Email Address
                    </h3>
                    <a
                      href="mailto:contact@yazhven.com"
                      onClick={() =>
                        void trackConversionEvent('email_click', {
                          cta_location: 'contact_direct_card',
                        })
                      }
                      className="text-sm sm:text-base font-semibold text-slate-900 hover:text-violet-700 transition-colors"
                    >
                      contact@yazhven.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-md bg-[#1E1B4B] flex items-center justify-center text-[#38BDF8] flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      Consultation Callbacks
                    </h3>
                    {(() => {
                      const phoneHref = getPhoneEnquiryHref();
                      if (phoneHref) {
                        return (
                          <a
                            href={phoneHref}
                            onClick={() =>
                              void trackConversionEvent('phone_click', {
                                cta_location: 'contact_direct_card',
                              })
                            }
                            className="text-sm font-semibold text-violet-700 hover:underline"
                          >
                            Call Engineering Desk Directly
                          </a>
                        );
                      }
                      return (
                        <p className="text-sm font-semibold text-slate-900">
                          Scheduled via enquiry callback
                        </p>
                      );
                    })()}
                    <p className="text-xs text-slate-500">Include your phone number for direct calls</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-md bg-[#1E1B4B] flex items-center justify-center text-[#38BDF8] flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      Business Hours
                    </h3>
                    <p className="text-sm font-semibold text-slate-900">
                      Monday – Friday: 9:00 AM – 6:00 PM IST
                    </p>
                    <p className="text-xs text-slate-500">Serving global clients across all timezones</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-md bg-[#1E1B4B] flex items-center justify-center text-[#38BDF8] flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      Headquarters
                    </h3>
                    <p className="text-sm font-semibold text-slate-900">
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                {(() => {
                  const whatsappUrl = getWhatsAppEnquiryUrl(
                    `Hello Yazhven Technologies, I would like to discuss ${formData.projectType}.`,
                  );
                  if (!whatsappUrl) return null;
                  return (
                    <div className="pt-2 border-t border-slate-100">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          void trackConversionEvent('whatsapp_click', {
                            service_type: formData.projectType,
                          })
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat Directly on WhatsApp</span>
                      </a>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* In-Browser AI Assistant Shortcut Box */}
            <div className="bg-[#1E1B4B] text-white p-6 sm:p-7 rounded-xl border border-violet-500/30 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#38BDF8]">
                <Sparkles className="w-4 h-4" />
                <span>Instant Answers via Yazhven AI</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Want immediate technical answers before submitting? Chat with our in-browser AI assistant running WebGPU locally on your device.
              </p>
              <Button to="/assistant" variant="cyan" size="sm">
                Open AI Assistant
              </Button>
            </div>
          </FadeUp>

          {/* Right Column: Project Enquiry Form */}
          <FadeUp direction="left" delay={0.08} className="lg:col-span-7">
            <div className="bg-white p-7 sm:p-10 rounded-xl border border-slate-200 shadow-xs">
              {submissionResult ? (
                <div className="py-6 space-y-6 text-center">
                  <div
                    className={`h-14 w-14 rounded-full flex items-center justify-center mx-auto ${
                      submissionResult.mode === 'delivered'
                        ? 'bg-emerald-100 text-emerald-600'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {submissionResult.mode === 'delivered' ? (
                      <CheckCircle2 className="w-7 h-7" />
                    ) : (
                      <AlertCircle className="w-7 h-7" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-slate-900">
                      {submissionResult.mode === 'delivered'
                        ? 'Enquiry Delivered'
                        : 'Backend Email Integration Required'}
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      {submissionResult.message}
                    </p>
                  </div>

                  {submissionResult.mode !== 'delivered' && (
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-left text-xs text-slate-600 space-y-2 max-w-md mx-auto">
                      <strong className="text-slate-900 block">Required Backend Configuration:</strong>
                      <p>
                        Set <code>RESEND_API_KEY</code> and <code>CONTACT_RECIPIENT_EMAIL</code> in your Vercel environment variables so <code>/api/contact</code> sends real transactional emails.
                      </p>
                      <div className="pt-1">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-2 rounded-md bg-[#1E1B4B] px-3.5 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#251E54]"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Send Enquiry via Email Client</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <Button
                      onClick={() => setSubmissionResult(null)}
                      variant="outline"
                      size="md"
                    >
                      Back to Form
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-bold text-slate-900">
                      {contactIntroExperiment.text}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                      <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
                      Spam Protected
                    </span>
                  </div>

                  {/* Quick Enquiry Mode Selector (reduces friction for Quote / Consultation intent) */}
                  <div role="group" aria-label="Enquiry type" className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'enquiry' as EnquiryMode, label: 'Project Enquiry' },
                      { id: 'quotation' as EnquiryMode, label: 'Request Quotation' },
                      { id: 'consultation' as EnquiryMode, label: 'Book Consultation' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={enquiryMode === opt.id}
                        onClick={() => {
                          setEnquiryMode(opt.id);
                          void trackConversionEvent('cta_click', {
                            cta_label: opt.label,
                            cta_location: 'contact_mode_selector',
                          });
                        }}
                        className={`rounded-md border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          enquiryMode === opt.id
                            ? 'border-violet-600 bg-violet-50 text-violet-800'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Hidden Honeypot Spam Trap */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Company Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website || ''}
                      onChange={handleChange}
                    />
                  </div>

                  {attachedQuoteTotal && (
                    <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-4 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold uppercase tracking-wider text-violet-800">
                          Custom Calculator Estimate Attached
                        </span>
                        <span className="rounded bg-[#1E1B4B] px-2.5 py-0.5 font-mono font-bold text-[#38BDF8]">
                          Est. {attachedQuoteTotal}
                        </span>
                      </div>
                      <div className="text-slate-700 space-y-1">
                        <p>
                          <strong>Project Type:</strong> {formData.projectType}
                          {attachedBasePrice ? ` (Base ₹${Number(attachedBasePrice).toLocaleString('en-IN')})` : ''}
                        </p>
                        {attachedFeatures && (
                          <p>
                            <strong>Selected Features:</strong> {attachedFeatures}
                          </p>
                        )}
                        {attachedMaintenance && (
                          <p>
                            <strong>Support &amp; Maintenance:</strong> {attachedMaintenance}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-md bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-700 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-slate-900">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Maya Patel"
                        className={`w-full px-4 py-2.5 rounded-md border text-sm text-slate-900 focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-rose-400 bg-rose-50/50'
                            : 'border-slate-200 bg-slate-50 focus:border-violet-600'
                        }`}
                      />
                      {errors.name && (
                        <p id="name-error" role="alert" className="text-[11px] text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-slate-900">
                        Business Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="maya@company.com"
                        className={`w-full px-4 py-2.5 rounded-md border text-sm text-slate-900 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-rose-400 bg-rose-50/50'
                            : 'border-slate-200 bg-slate-50 focus:border-violet-600'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="text-[11px] text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone and Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-slate-900">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        value={formData.phone || ''}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`w-full px-4 py-2.5 rounded-md border text-sm text-slate-900 focus:outline-none transition-colors ${
                          errors.phone
                            ? 'border-rose-400 bg-rose-50/50'
                            : 'border-slate-200 bg-slate-50 focus:border-violet-600'
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" role="alert" className="text-[11px] text-rose-600">{errors.phone}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-xs font-bold text-slate-900">
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company || ''}
                        onChange={handleChange}
                        placeholder="Company name (optional)"
                        className="w-full px-4 py-2.5 rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-violet-600"
                      />
                    </div>
                  </div>

                  {/* Project Type and Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="projectType" className="text-xs font-bold text-slate-900">
                        Service Selection <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-violet-600"
                      >
                        <option value="Basic Website">Basic Website (₹6,000 – ₹10,000)</option>
                        <option value="Professional Website">Professional Website (₹15,000 – ₹20,000)</option>
                        <option value="Premium Website">Premium Website (₹25,000 – ₹30,000)</option>
                        <option value="Basic Business Website">Basic Business Website (Custom Calculator)</option>
                        <option value="Professional Business Website">Professional Business Website (Custom Calculator)</option>
                        <option value="E-commerce Website">E-commerce Website (Custom Calculator)</option>
                        <option value="Web Application">Web Application (Custom Calculator)</option>
                        <option value="Custom Website">Custom Website (Custom Calculator)</option>
                        <option value="Basic Web Application">Basic Web Application (₹15,000–₹20,000)</option>
                        <option value="Professional Web Application">Professional Web Application (₹25,000–₹40,000)</option>
                        <option value="Premium Web Application">Premium Web Application (₹50,000–₹80,000)</option>
                        <option value="Enterprise Solutions">Enterprise Solutions (Custom Quotation)</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Web Application Development">Web Application Development</option>
                        <option value="Mobile Application Development">Mobile Application Development</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="E-commerce Development">E-commerce Development</option>
                        <option value="AI & Automation Solutions">AI &amp; Automation Solutions</option>
                        <option value="Cloud & Deployment Solutions">Cloud &amp; Deployment Solutions</option>
                        <option value="Website Maintenance & Support">Website Maintenance &amp; Support</option>
                        <option value="Technical Consultation">Technical Consultation</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="budget" className="text-xs font-bold text-slate-900">
                        Estimated Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-violet-600"
                      >
                        <option value="₹6,000 – ₹10,000">₹6,000 – ₹10,000 (Basic Website)</option>
                        <option value="₹15,000 – ₹20,000">₹15,000 – ₹20,000 (Professional Website / Basic Web App)</option>
                        <option value="₹25,000 – ₹40,000">₹25,000 – ₹40,000 (Premium Website / Pro Web App)</option>
                        <option value="₹50,000 – ₹80,000+">₹50,000 – ₹80,000+ (Premium / Enterprise App)</option>
                        <option value="Custom Quotation">Custom Quotation (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-slate-900">
                      Project Requirements &amp; Goals <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share details about your target audience, core features, timeline expectations, and any existing tech stack..."
                      className={`w-full px-4 py-2.5 rounded-md border text-sm text-slate-900 focus:outline-none transition-colors ${
                        errors.message
                          ? 'border-rose-400 bg-rose-50/50'
                          : 'border-slate-200 bg-slate-50 focus:border-violet-600'
                      }`}
                    />
                    {errors.message && (
                      <p id="message-error" role="alert" className="text-[11px] text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  {/* Privacy Consent Checkbox */}
                  <div className="space-y-1 pt-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="privacyConsent"
                        name="privacyConsent"
                        type="checkbox"
                        required
                        aria-invalid={Boolean(errors.privacyConsent)}
                        aria-describedby={errors.privacyConsent ? 'privacy-error' : undefined}
                        checked={formData.privacyConsent}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 rounded-xs border-slate-300 text-violet-600 focus:ring-violet-500"
                      />
                      <span className="text-xs text-slate-600 leading-normal">
                        I agree to allow Yazhven Technologies to process my contact details solely for answering this enquiry. We never share or sell personal information.
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p id="privacy-error" role="alert" className="text-[11px] text-rose-600 pl-7">{errors.privacyConsent}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="cyan"
                      size="lg"
                      isLoading={isSubmitting}
                      className="w-full"
                      rightIcon={<Send className="w-4 h-4" />}
                    >
                      Send Project Enquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </PageContainer>
  );
};
