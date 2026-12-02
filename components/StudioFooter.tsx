/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useLenis } from 'lenis/react';
import { PageId } from '../types';
import {
  INSTAGRAM_URL,
  SERVICES,
  STUDIO_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/studioData';
import { XetaForgeEmblem } from './XetaForgeLogo';
import { NavNavigateOptions } from './MegaMenuNavbar';

interface StudioFooterProps {
  onNavigate: (page: PageId, options?: NavNavigateOptions) => void;
}

type LegalDoc = 'privacy' | 'terms' | null;

const WhatsAppGlyph: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2a9.94 9.94 0 0 0-8.48 15.16L2.5 21.5l4.46-1.03A9.95 9.95 0 1 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.45-.14-1.02-.34-1.76-.66-3.1-1.34-5.12-4.46-5.27-4.67-.15-.21-1.26-1.67-1.26-3.19 0-1.52.8-2.26 1.08-2.57.28-.31.61-.39.81-.39h.59c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.16.13.34.02.55-.11.21-.16.34-.32.53-.16.18-.34.41-.48.55-.16.16-.33.33-.14.65.19.32.85 1.4 1.82 2.27 1.25 1.11 2.31 1.46 2.63 1.62.32.16.51.13.7-.08.19-.21.81-.94 1.03-1.26.22-.32.43-.27.72-.16.3.11 1.88.89 2.2 1.05.32.16.53.24.61.37.08.13.08.77-.16 1.45Z" />
  </svg>
);

export const StudioFooter: React.FC<StudioFooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!legalDoc) return;
    lenis?.stop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [legalDoc, lenis]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    setEmail('');
    setStatusMessage({
      type: 'success',
      text: 'Subscribed! Watch your inbox for Xeta Forge updates.',
    });
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="relative mt-auto bg-[#08090C] text-[#D4D7DF] border-t border-white/10 overflow-hidden">
        {/* Subtle Top Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(21,94,239,0.16),transparent_72%)]"
        />

        {/* Main 4-Column Footer Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Column 1: Brand, Tagline, Contact & Follow */}
            <div className="lg:col-span-4 space-y-6">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-3.5 text-left group cursor-pointer"
              >
                <XetaForgeEmblem className="w-10 h-10 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                <div className="flex flex-col">
                  <span className="font-sans text-base font-bold tracking-[0.18em] text-white uppercase leading-none">
                    XETA
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#60A5FA] uppercase mt-1.5">
                    XETA FORGE STUDIO
                  </span>
                </div>
              </button>

              <p className="text-[13.5px] leading-relaxed text-[#9CA3AF] max-w-xs">
                XETA FORGE — Building Smart Websites, Helpful AI &amp; Custom
                Digital Solutions.
              </p>

              <ul className="space-y-3 text-[13px] text-[#A9B0BC]">
                <li>
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>{STUDIO_EMAIL}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>{WHATSAPP_DISPLAY}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>Serving clients worldwide</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>Mon – Fri, 9:00 AM – 6:00 PM (PKT, UTC+5)</span>
                </li>
              </ul>

              <div className="pt-1 space-y-3">
                <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8E95A2]">
                  FOLLOW US
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="w-10 h-10 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 shadow-[0_6px_16px_-6px_rgba(37,211,102,0.55)]"
                  >
                    <WhatsAppGlyph className="w-5 h-5" />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow on Instagram"
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 text-white flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 shadow-[0_6px_16px_-6px_rgba(221,42,123,0.45)]"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    aria-label="Email Xeta Forge"
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#155EEF] to-[#3B82F6] hover:brightness-110 text-white flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 shadow-[0_6px_16px_-6px_rgba(21,94,239,0.6)]"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        contactScope: 'Free Discovery Call',
                      })
                    }
                    aria-label="Book a Free Chat"
                    className="w-10 h-10 rounded-xl bg-[#11141B] border border-[#3B82F6]/35 hover:border-[#3B82F6] text-white flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Column 2: SERVICES */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-white mb-5">
                SERVICES
              </h3>
              <ul className="space-y-3.5 text-[13.5px] text-[#9CA3AF]">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('services', {
                          service: svc,
                          sectionId: `service-${svc.id}`,
                        })
                      }
                      className="text-left hover:text-white transition-colors cursor-pointer"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: COMPANY */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-white mb-5">
                COMPANY
              </h3>
              <ul className="space-y-3.5 text-[13.5px] text-[#9CA3AF]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    All Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('process')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Our Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('about', { sectionId: 'about-principles' })
                    }
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Our Principles
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('process', { sectionId: 'process-promises' })
                    }
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Client Promises
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: WORK WITH US + NEWSLETTER */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-white mb-5">
                  WORK WITH US
                </h3>
                <ul className="space-y-3.5 text-[13.5px] text-[#9CA3AF]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          contactScope: 'New Website or Online Portal',
                        })
                      }
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Get a Quote
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          contactScope: 'Free Discovery Call',
                        })
                      }
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Book a Meeting
                    </button>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      WhatsApp Inquiry
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-white">
                  NEWSLETTER
                </h3>
                <p className="text-[13px] text-[#9CA3AF]">
                  Tech insights &amp; Xeta Forge updates. No spam.
                </p>
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="pt-1"
                >
                  <div className="flex items-center rounded-full bg-[#111318] border border-white/12 focus-within:border-[#3B82F6]/65 pl-4 pr-1.5 py-1.5 transition-colors">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (statusMessage) setStatusMessage(null);
                      }}
                      placeholder="you@email.com"
                      aria-label="Email address for newsletter"
                      className="w-full min-w-0 bg-transparent text-xs sm:text-[13px] text-white placeholder:text-[#6B7280] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="w-8 h-8 rounded-full bg-[#155EEF] hover:bg-[#1D4ED8] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  {statusMessage && (
                    <p
                      className={`mt-2 text-xs flex items-center gap-1.5 ${
                        statusMessage.type === 'success'
                          ? 'text-[#6EE7B7]'
                          : 'text-[#FCA5A5]'
                      }`}
                    >
                      {statusMessage.type === 'success' && (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{statusMessage.text}</span>
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="relative z-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 sm:pl-16 lg:pl-20 pr-5 sm:pr-20 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7D8490]">
            <div>
              © {new Date().getFullYear()} XETA FORGE. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>

        {/* Bottom-Left Scroll-to-Top & Quick WhatsApp Buttons */}
        <div className="hidden sm:flex flex-col items-center gap-2.5 absolute bottom-3 left-4 z-20">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-9 h-9 rounded-full bg-[#161922] border border-white/15 hover:border-[#3B82F6]/60 text-[#D4D7DF] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer shadow-lg"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-[0_6px_18px_-4px_rgba(37,211,102,0.55)]"
          >
            <WhatsAppGlyph className="w-5 h-5" />
          </a>
        </div>
      </footer>

      {/* Privacy / Terms Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 bg-[#08090C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            data-lenis-prevent
            className="w-full max-w-lg rounded-[24px] bg-[#FBF7F0] text-[#262A24] border border-[#4E6D51]/25 shadow-2xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#4E6D51]">
                  XETA FORGE
                </div>
                <h2
                  id="legal-modal-title"
                  className="font-heading text-2xl sm:text-3xl font-semibold text-[#262A24] mt-0.5"
                >
                  {legalDoc === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms & Conditions'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full btn-cream flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {legalDoc === 'privacy' ? (
              <div className="text-sm text-[#4D5549] leading-relaxed space-y-3">
                <p>
                  Xeta Forge collects only the details you choose to share when
                  submitting a project inquiry or subscribing to updates—such as
                  your name, company, email address, and project notes.
                </p>
                <p>
                  We never sell or share your business records, spreadsheets, or
                  training examples with third parties. Inquiries can be updated
                  or removed anytime by contacting{' '}
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="text-[#155EEF] font-semibold underline"
                  >
                    {STUDIO_EMAIL}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="text-sm text-[#4D5549] leading-relaxed space-y-3">
                <p>
                  Every website, mobile app, analytics dashboard, automation,
                  and custom AI setup delivered by Xeta Forge follows an agreed
                  written plan and milestone preview prior to final launch.
                </p>
                <p>
                  Upon completion, full source code, accounts, logins, and setup
                  guides belong directly to your business with no hidden lock-in.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default StudioFooter;
