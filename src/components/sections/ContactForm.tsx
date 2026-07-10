import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, MessageCircle, Loader2, AlertTriangle } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { whatsappLink, WEB3FORMS_KEY, isEmailDeliveryEnabled } from '@/lib/constants';
import { trackLead } from '@/lib/analytics';
import { useLang } from '@/hooks/useLang';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function ContactForm() {
  const { t } = useTranslation();
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);

  const schema = z.object({
    name: z.string().min(2, t('contact.errors.nameMin')),
    company: z.string().optional(),
    phone: z.string().min(8, t('contact.errors.phoneMin')),
    email: z.string().email(t('contact.errors.emailInvalid')),
    service: z.string().optional(),
    message: z.string().min(10, t('contact.errors.messageMin')),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setSendError(false);

    const isEn = lang === 'en';
    const summary = isEn
      ? `New quote request:\n\nName: ${data.name}\nCompany: ${data.company || '-'}\nPhone: ${data.phone}\nEmail: ${data.email}\nService: ${data.service || '-'}\n\n${data.message}`
      : `Nova solicitação de orçamento:\n\nNome: ${data.name}\nEmpresa: ${data.company || '-'}\nTelefone: ${data.phone}\nE-mail: ${data.email}\nServiço: ${data.service || '-'}\n\n${data.message}`;

    // Keep the prefilled WhatsApp link ready as a fallback/complement.
    setWaLink(whatsappLink(lang, summary));

    // Deliver by email through Web3Forms (no backend needed) when configured.
    if (isEmailDeliveryEnabled()) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `${isEn ? 'New quote request' : 'Nova solicitação de orçamento'} — ${data.name}`,
            from_name: 'Vertex Studio',
            replyto: data.email,
            // Individual fields make the email easy to read.
            Nome: data.name,
            Empresa: data.company || '-',
            Telefone: data.phone,
            'E-mail': data.email,
            Serviço: data.service || '-',
            Mensagem: data.message,
          }),
        });
        const json = (await res.json()) as { success?: boolean };
        if (!json.success) throw new Error('web3forms error');
      } catch {
        // Email failed — surface the error and let the visitor use WhatsApp.
        setSendError(true);
        return;
      }
    } else {
      // No email key yet: brief pause, then hand off to WhatsApp.
      await new Promise((r) => setTimeout(r, 700));
    }

    trackLead(data.service || undefined);
    setSubmitted(true);
    reset();
  };

  const [waLink, setWaLink] = useState(() => whatsappLink(lang));

  return (
    <div className="card-surface relative overflow-hidden p-6 sm:p-8">
      <div aria-hidden className="absolute inset-0 bg-card-glow" />
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex flex-col items-center gap-4 py-10 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-green-400">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h3 className="font-display text-xl font-bold text-white">
              {t('contact.form.success')}
            </h3>
            <p className="max-w-sm text-sm text-muted">{t('contact.form.successHint')}</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                {t('cta.talkWhatsapp')}
              </Button>
              <Button variant="ghost" onClick={() => setSubmitted(false)}>
                {t('contact.form.sendAnother')}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex flex-col gap-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('contact.form.name')} error={errors.name?.message} required>
                <input
                  type="text"
                  autoComplete="name"
                  placeholder={t('contact.form.namePlaceholder')}
                  className={inputClass(!!errors.name)}
                  {...register('name')}
                />
              </Field>
              <Field label={t('contact.form.company')}>
                <input
                  type="text"
                  autoComplete="organization"
                  placeholder={t('contact.form.companyPlaceholder')}
                  className={inputClass(false)}
                  {...register('company')}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('contact.form.phone')} error={errors.phone?.message} required>
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder={t('contact.form.phonePlaceholder')}
                  className={inputClass(!!errors.phone)}
                  {...register('phone')}
                />
              </Field>
              <Field label={t('contact.form.email')} error={errors.email?.message} required>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder={t('contact.form.emailPlaceholder')}
                  className={inputClass(!!errors.email)}
                  {...register('email')}
                />
              </Field>
            </div>

            <Field label={t('contact.form.service')}>
              <select className={cn(inputClass(false), 'appearance-none')} defaultValue="" {...register('service')}>
                <option value="" disabled>
                  {t('contact.form.servicePlaceholder')}
                </option>
                {SERVICES.map((s) => (
                  <option key={s.key} value={t(`services.items.${s.key}.title`)} className="bg-surface">
                    {t(`services.items.${s.key}.title`)}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t('contact.form.message')} error={errors.message?.message} required>
              <textarea
                rows={5}
                placeholder={t('contact.form.messagePlaceholder')}
                className={cn(inputClass(!!errors.message), 'resize-none')}
                {...register('message')}
              />
            </Field>

            {sendError && (
              <div className="flex flex-col gap-3 rounded-xl border border-red-400/40 bg-red-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-start gap-2 text-sm text-red-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  {t('contact.form.error')}
                </p>
                <Button
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                  variant="secondary"
                  className="shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('cta.talkWhatsapp')}
                </Button>
              </div>
            )}

            <Button type="submit" size="lg" disabled={isSubmitting} className="mt-1 w-full">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t('contact.form.sending')}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {t('contact.form.submit')}
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    'w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-subtle transition-colors focus:outline-none focus:ring-1',
    hasError
      ? 'border-red-400/50 focus:border-red-400 focus:ring-red-400/40'
      : 'border-white/10 focus:border-primary/50 focus:ring-primary/40'
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-muted">
        {label}
        {required && <span className="ml-0.5 text-primary">*</span>}
      </span>
      {children}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </label>
  );
}
