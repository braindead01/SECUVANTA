import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { api } from '../api/axios';
import { SectionHeading } from '../components/SectionHeading';

export default function Contact() {
  const [params] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { service: params.get('service') || 'Full-Stack Development' },
  });

  const onSubmit = async (data) => {
    setServerError('');
    try {
      await api.post('/inquiries', data);
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Unable to submit inquiry. Please try again.');
    }
  };

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello SECUVANTA, I would like to discuss a software project.'
  )}`;

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        badge="Contact"
        title="Start a Conversation"
        subtitle="Share your requirements and our team will get back to you promptly."
      />

      {submitted ? (
        <div className="glass rounded-3xl p-10 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
          <h3 className="mt-4 text-2xl font-bold text-white">Inquiry Received!</h3>
          <p className="mt-2 text-slate-400">
            Thank you for reaching out to SECUVANTA. We will review your project details shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="glass grid gap-5 rounded-3xl p-8 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Full Name *</label>
            <input
              {...register('name', { required: 'Name is required' })}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Email *</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Phone</label>
            <input
              {...register('phone')}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Company</label>
            <input
              {...register('company')}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Service *</label>
            <select
              {...register('service', { required: true })}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option>Website Development</option>
              <option>Full-Stack Development</option>
              <option>E-Commerce Development</option>
              <option>Custom Software Development</option>
              <option>Mobile Application Development</option>
              <option>UI/UX Design</option>
              <option>API Integration</option>
              <option>AI-Powered Solutions</option>
              <option>Website Maintenance</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Project Budget *</label>
            <select
              {...register('budget', { required: true })}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="Under $1,000">Under $1,000</option>
              <option value="$1,000 – $5,000">$1,000 – $5,000</option>
              <option value="$5,000 – $15,000">$5,000 – $15,000</option>
              <option value="$15,000+">$15,000+</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Project Description *</label>
            <textarea
              rows={5}
              {...register('description', { required: 'Description is required', minLength: 10 })}
              className="w-full rounded-lg border border-white/10 bg-[#050816] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
            {errors.description && <p className="mt-1 text-xs text-red-400">Please enter at least 10 characters.</p>}
          </div>
          {serverError && <p className="text-sm text-red-400 md:col-span-2">{serverError}</p>}
          <div className="flex flex-wrap items-center gap-4 md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
