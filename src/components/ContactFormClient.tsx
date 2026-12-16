'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/src/data/mockData';

interface ContactFormClientProps {
  unboxed?: boolean;
  heading?: string;
  subheading?: string;
  defaultTopic?: string;
}

export default function ContactFormClient({
  unboxed = false,
  heading = 'Contact Prof. Alistair R. Vance',
  subheading = 'Book purchases, institutional orders, seminar invitations, and editorial correspondence.',
  defaultTopic = 'Book Order',
}: ContactFormClientProps) {
  const searchParams = useSearchParams();
  const bookParam = searchParams.get('book') || '';

  const [prevBookParam, setPrevBookParam] = useState(bookParam);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(bookParam ? 'Book Order' : defaultTopic);
  const [message, setMessage] = useState(
    bookParam
      ? `Hello Prof. Vance,\n\nI would like to inquire about purchasing a copy of "${bookParam}". Please share payment and shipping details.\n`
      : ''
  );
  const [submitted, setSubmitted] = useState(false);

  if (bookParam !== prevBookParam) {
    setPrevBookParam(bookParam);
    if (bookParam) {
      setTopic('Book Order');
      setMessage(
        `Hello Prof. Vance,\n\nI would like to inquire about purchasing a copy of "${bookParam}". Please share payment and shipping details.\n`
      );
      setSubmitted(false);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.editorialEmail}?subject=${encodeURIComponent(
    `[Khursheed Wani Journal · ${topic}] Inquiry from ${name || 'Reader'}`
  )}&body=${encodeURIComponent(message)}`;

  const wrapperClass = unboxed
    ? 'space-y-6'
    : 'bg-primary-50 border border-background-200 rounded-lg p-6 sm:p-8 space-y-5';

  if (submitted) {
    return (
      <div className={wrapperClass}>
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-accent-100 text-accent-800">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-bold text-text-900">
          Inquiry Prepared for the Editorial Desk
        </h2>
        <p className="text-base text-text-800 leading-relaxed">
          Thank you, <strong>{name}</strong>. Send your prepared message directly through your email client so our team can reply promptly with full assistance.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={mailtoHref}
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send via Email ({SITE_CONFIG.editorialEmail})</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
            className="btn-base border border-background-300 bg-background-50 hover:bg-background-100 text-text-900"
          >
            Write Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={wrapperClass}>
      <div className="space-y-1 pb-3 border-b border-background-200">
        <h2 className="text-xl font-bold text-text-900">{heading}</h2>
        <p className="text-xs text-text-700">{subheading}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-bold text-text-900">
            Full Name &amp; Title
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. Jane Smith"
            className="w-full h-11 px-3.5 rounded-md border border-background-300 bg-background-50 focus:bg-primary-50 text-base text-text-950"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-bold text-text-900">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="j.smith@university.edu"
            className="w-full h-11 px-3.5 rounded-md border border-background-300 bg-background-50 focus:bg-primary-50 text-base text-text-950"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="block text-xs font-bold text-text-900">
          Inquiry Subject
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full h-11 px-3.5 rounded-md border border-background-300 bg-background-50 focus:bg-primary-50 text-base text-text-950"
        >
          <option value="Manuscript Editing & Services">
            Manuscript Editing, Proofreading &amp; Formatting
          </option>
          <option value="Figure & Table Services">
            Figure Formatting &amp; Table Services
          </option>
          <option value="Similarity Review Report">
            Turnitin Similarity Review &amp; Plagiarism Check
          </option>
          <option value="Book Order">Book Purchase / Print Edition Order</option>
          <option value="Library Bulk">University Library / Course Bulk Order</option>
          <option value="Journal Inquiry">Journal &amp; OJS Editorial Inquiry</option>
          <option value="Lecture Invitation">Seminar, Lecture or Advisory Invitation</option>
          <option value="General">General Correspondence</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-bold text-text-900">
          Message &amp; Manuscript / Delivery Details
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify manuscript field, target journal, service needed, or book inquiry details..."
          className="w-full p-3.5 rounded-md border border-background-300 bg-background-50 focus:bg-primary-50 text-base text-text-950"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <a
          href={`mailto:${SITE_CONFIG.editorialEmail}`}
          className="text-xs font-bold text-accent-800 hover:underline break-all"
        >
          Or email {SITE_CONFIG.editorialEmail} directly
        </a>
        <button
          type="submit"
          className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Submit Inquiry</span>
        </button>
      </div>
    </form>
  );
}
