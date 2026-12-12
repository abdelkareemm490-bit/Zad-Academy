import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  ACADEMIC_LEVELS,
  SERVICE_ITEMS,
  SITE_COPY,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/translations';
import { UAE_AND_GCC_UNIVERSITIES } from '../data/universitiesData';
import type {
  AcademicLevel,
  Language,
  OrderFormValues,
  OrderValidationErrors,
  ServiceId,
} from '../types';
import {
  buildDirectWhatsAppUrl,
  buildWhatsAppOrderUrl,
  formatOrderWhatsAppMessage,
  validateOrderForm,
} from '../utils/whatsapp';

interface OrderBuilderSectionProps {
  lang: Language;
  preselectedService: ServiceId | '';
  preselectedUniversity: string;
  preselectedMajor: string;
}

export function OrderBuilderSection({
  lang,
  preselectedService,
  preselectedUniversity,
  preselectedMajor,
}: OrderBuilderSectionProps) {
  const copy = SITE_COPY[lang].order;

  const [values, setValues] = useState<OrderFormValues>({
    studentName: '',
    university: preselectedUniversity,
    major: preselectedMajor,
    serviceId: preselectedService,
    academicLevel: '',
    deadline: '',
    notes: '',
  });
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, serviceId: preselectedService }));
      setErrors((prev) => ({ ...prev, serviceId: undefined }));
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedUniversity) {
      setValues((prev) => ({ ...prev, university: preselectedUniversity }));
      setSubmittedUrl(null);
    }
  }, [preselectedUniversity]);

  useEffect(() => {
    if (preselectedMajor) {
      setValues((prev) => ({ ...prev, major: preselectedMajor }));
      setSubmittedUrl(null);
    }
  }, [preselectedMajor]);

  const hasAnyInput = Boolean(
    values.studentName.trim() ||
      values.university?.trim() ||
      values.major?.trim() ||
      values.serviceId ||
      values.academicLevel ||
      values.deadline ||
      values.notes.trim()
  );

  const liveMessage = formatOrderWhatsAppMessage(values, lang);
  const directWhatsappUrl = buildDirectWhatsAppUrl(lang);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateOrderForm(values, lang);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const whatsappUrl = buildWhatsAppOrderUrl(values, lang);
    setSubmittedUrl(whatsappUrl);

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="order" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left / Start Info & Live WhatsApp Preview */}
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-[#1B36F4]">{copy.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0D1321] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {copy.subheading}
            </p>

            {/* Direct WhatsApp Info Card */}
            <div className="mt-8 rounded-2xl bg-[#0D1321] p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#FFB800]">
                    {copy.directTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {copy.directDesc}
                  </p>
                </div>
                <ShieldCheck
                  className="h-6 w-6 shrink-0 text-[#FFB800]"
                  aria-hidden="true"
                />
              </div>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-5 inline-flex items-center gap-2 text-lg font-extrabold text-white transition-colors hover:text-[#FFB800] tabular-nums"
              >
                <MessageCircle className="h-5 w-5 text-[#FFB800]" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>

            {/* Live Formatted Message Preview */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F6F8FC] p-5">
              <p className="text-xs font-bold text-slate-500">
                {copy.previewTitle}
              </p>
              {hasAnyInput ? (
                <pre
                  data-testid="whatsapp-preview"
                  className="mt-3 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#0D1321]"
                >
                  {liveMessage}
                </pre>
              ) : (
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  {copy.previewPlaceholder}
                </p>
              )}
            </div>
          </div>

          {/* Right / End Interactive Order Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F6F8FC] p-6 sm:p-8">
              {submittedUrl ? (
                <div
                  data-testid="order-confirmation"
                  role="status"
                  className="rounded-xl border border-[#1B36F4]/25 bg-white p-6 sm:p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B36F4] text-white">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#0D1321]">
                    {copy.readyHeading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {copy.readySubheading}
                  </p>

                  <pre className="mt-5 whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-[#F6F8FC] p-4 font-sans text-xs leading-relaxed text-[#0D1321]">
                    {liveMessage}
                  </pre>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-launch-link"
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FFB800] px-6 text-sm font-extrabold text-[#0D1321] transition-colors hover:bg-[#E5A600]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.openWhatsappNow}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-[#0D1321] transition-colors hover:bg-slate-50"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#1B36F4]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      )}
                      <span>{copied ? copy.copiedMessage : copy.copyMessage}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-xl px-4 text-sm font-bold text-slate-600 transition-colors hover:text-[#0D1321]"
                    >
                      {copy.editDetails}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Student Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-student-name"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.studentName}
                      </label>
                      <input
                        id="order-student-name"
                        name="studentName"
                        type="text"
                        required
                        value={values.studentName}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            studentName: e.target.value,
                          }));
                          if (errors.studentName) {
                            setErrors((prev) => ({ ...prev, studentName: undefined }));
                          }
                        }}
                        placeholder={copy.fields.studentNamePlaceholder}
                        aria-invalid={Boolean(errors.studentName)}
                        aria-describedby={
                          errors.studentName ? 'order-student-name-error' : undefined
                        }
                        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0D1321] placeholder:text-slate-400 focus:border-[#1B36F4]"
                      />
                      {errors.studentName && (
                        <p
                          id="order-student-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-600"
                        >
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    {/* University (with UAE & GCC autocomplete datalist) */}
                    <div>
                      <label
                        htmlFor="order-university"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.university}
                      </label>
                      <input
                        id="order-university"
                        name="university"
                        type="text"
                        list="uae-gcc-universities-list"
                        value={values.university ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            university: e.target.value,
                          }))
                        }
                        placeholder={copy.fields.universityPlaceholder}
                        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0D1321] placeholder:text-slate-400 focus:border-[#1B36F4]"
                      />
                      <datalist id="uae-gcc-universities-list">
                        {UAE_AND_GCC_UNIVERSITIES.map((uni) => (
                          <option key={uni.id} value={uni.name[lang]} />
                        ))}
                      </datalist>
                    </div>

                    {/* Major / Faculty */}
                    <div>
                      <label
                        htmlFor="order-major"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.major}
                      </label>
                      <input
                        id="order-major"
                        name="major"
                        type="text"
                        value={values.major ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            major: e.target.value,
                          }))
                        }
                        placeholder={copy.fields.majorPlaceholder}
                        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0D1321] placeholder:text-slate-400 focus:border-[#1B36F4]"
                      />
                    </div>

                    {/* Service Category */}
                    <div>
                      <label
                        htmlFor="order-service"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.serviceCategory}
                      </label>
                      <select
                        id="order-service"
                        name="serviceId"
                        required
                        value={values.serviceId}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            serviceId: e.target.value as ServiceId | '',
                          }));
                          if (errors.serviceId) {
                            setErrors((prev) => ({ ...prev, serviceId: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.serviceId)}
                        aria-describedby={
                          errors.serviceId ? 'order-service-error' : undefined
                        }
                        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0D1321] focus:border-[#1B36F4]"
                      >
                        <option value="">{copy.fields.servicePlaceholder}</option>
                        {SERVICE_ITEMS.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title[lang]}
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <p
                          id="order-service-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-600"
                        >
                          {errors.serviceId}
                        </p>
                      )}
                    </div>

                    {/* Academic Level */}
                    <div>
                      <label
                        htmlFor="order-academic-level"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.academicLevel}
                      </label>
                      <select
                        id="order-academic-level"
                        name="academicLevel"
                        required
                        value={values.academicLevel}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            academicLevel: e.target.value as AcademicLevel | '',
                          }));
                          if (errors.academicLevel) {
                            setErrors((prev) => ({
                              ...prev,
                              academicLevel: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.academicLevel)}
                        aria-describedby={
                          errors.academicLevel ? 'order-level-error' : undefined
                        }
                        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0D1321] focus:border-[#1B36F4]"
                      >
                        <option value="">{copy.fields.academicLevelPlaceholder}</option>
                        {ACADEMIC_LEVELS.map((level) => (
                          <option key={level.id} value={level.id}>
                            {level.label[lang]}
                          </option>
                        ))}
                      </select>
                      {errors.academicLevel && (
                        <p
                          id="order-level-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-600"
                        >
                          {errors.academicLevel}
                        </p>
                      )}
                    </div>

                    {/* Deadline Date */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-deadline"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.deadline}
                      </label>
                      <input
                        id="order-deadline"
                        name="deadline"
                        type="date"
                        required
                        value={values.deadline}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            deadline: e.target.value,
                          }));
                          if (errors.deadline) {
                            setErrors((prev) => ({ ...prev, deadline: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.deadline)}
                        aria-describedby={
                          errors.deadline ? 'order-deadline-error' : undefined
                        }
                        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0D1321] focus:border-[#1B36F4]"
                      />
                      {errors.deadline && (
                        <p
                          id="order-deadline-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-600"
                        >
                          {errors.deadline}
                        </p>
                      )}
                    </div>

                    {/* Project Notes */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-notes"
                        className="mb-1.5 block text-sm font-bold text-[#0D1321]"
                      >
                        {copy.fields.notes}
                      </label>
                      <textarea
                        id="order-notes"
                        name="notes"
                        rows={4}
                        value={values.notes}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder={copy.fields.notesPlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-[#0D1321] placeholder:text-slate-400 focus:border-[#1B36F4]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#FFB800] px-6 text-base font-extrabold text-[#0D1321] shadow-sm transition-colors duration-150 hover:bg-[#E5A600]"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{copy.submitCta}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
