import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Lock,
  LogOut,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { PROFILE } from '../data/portfolioData';
import {
  isOwnerUser,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import {
  fetchUserInquiries,
  submitInquiryToFirestore,
} from '../services/portfolioService';
import type { ClientInquiry, InquiryType } from '../types/portfolio';

interface ContactFooterSectionProps {
  user: User | null;
  authReady: boolean;
  onOpenAdmin: () => void;
}

const INQUIRY_TYPES: { value: InquiryType; label: string }[] = [
  { value: 'internship', label: 'Internship / Graduate Role' },
  { value: 'web-project', label: 'Web / Software Project' },
  { value: 'consulting', label: 'IT Infrastructure & Support' },
  { value: 'ignit3-partnership', label: 'IGNIT3 Brand Partnership' },
  { value: 'general', label: 'General Collaboration' },
];

const STATUS_LABELS: Record<ClientInquiry['status'], string> = {
  new: 'Received',
  reviewed: 'Under Review',
  replied: 'Replied',
  archived: 'Archived',
};

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  user,
  authReady,
  onOpenAdmin,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>('web-project');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [myInquiries, setMyInquiries] = useState<ClientInquiry[]>([]);

  const isAdmin = isOwnerUser(user);

  const formspreeEndpoint = (
    import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined
  )?.trim();

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setMyInquiries([]);
      return;
    }
    if (!senderName && user.displayName) {
      setSenderName(user.displayName);
    }
    if (!senderEmail && user.email) {
      setSenderEmail(user.email);
    }
    let active = true;
    fetchUserInquiries(user.uid)
      .then((items) => {
        if (active) setMyInquiries(items);
      })
      .catch(() => {
        if (active) setMyInquiries([]);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const validateFields = (): string | null => {
    if (senderName.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!senderEmail.includes('@') || senderEmail.trim().length < 5) {
      return 'Please provide a valid email address.';
    }
    if (message.trim().length < 10) {
      return 'Please share at least 10 characters about your project or opportunity.';
    }
    return null;
  };

  const formatAuthOrFirebaseError = (error: unknown): string => {
    const raw = error instanceof Error ? error.message : String(error);
    if (raw.includes('auth/popup-blocked')) {
      return 'Your browser blocked the Google sign-in popup. Allow popups or click "Open Email App" below to send directly.';
    }
    if (
      raw.includes('auth/popup-closed-by-user') ||
      raw.includes('auth/cancelled-popup-request')
    ) {
      return 'Google sign-in was cancelled. Click "Open Email App" below if you prefer to send without signing in.';
    }
    if (raw.includes('auth/unauthorized-domain')) {
      return 'Google Sign-In is not yet authorized on this custom domain in Firebase Console. Use "Open Email App" below to reach Musa directly.';
    }
    if (raw.startsWith('{')) {
      return 'Unable to save to the Firestore inbox right now. Please click "Open Email App" below to send directly.';
    }
    return 'Could not submit inquiry right now. Please click "Open Email App" below to send directly.';
  };

  const handleInquirySubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setSubmitSuccess(false);

    const validationError = validateFields();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      // If Formspree is configured, submit directly without requiring Google Sign-In
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: senderName.trim(),
            email: senderEmail.trim(),
            organization: organization.trim() || 'N/A',
            topic: inquiryType,
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Formspree delivery failed');
        }
        // Also mirror to Firestore if visitor is already signed in
        if (user && user.emailVerified) {
          await user.getIdToken();
          await submitInquiryToFirestore({
            senderUid: user.uid,
            senderName,
            senderEmail,
            organization,
            inquiryType,
            message,
          });
          const updated = await fetchUserInquiries(user.uid);
          setMyInquiries(updated);
        }
        setSubmitSuccess(true);
        setMessage('');
        setOrganization('');
        return;
      }

      let activeUser = user;
      if (!activeUser) {
        activeUser = await signInWithGoogle();
      }
      if (!activeUser.emailVerified) {
        setFormError(
          'Your Google account email must be verified to send a Firestore inquiry. You can use "Open Email App" below instead.'
        );
        return;
      }

      await activeUser.getIdToken();
      await submitInquiryToFirestore({
        senderUid: activeUser.uid,
        senderName,
        senderEmail,
        organization,
        inquiryType,
        message,
      });

      setSubmitSuccess(true);
      setMessage('');
      setOrganization('');
      const updated = await fetchUserInquiries(activeUser.uid);
      setMyInquiries(updated);
    } catch (error) {
      setFormError(formatAuthOrFirebaseError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleOwnerSignIn = async () => {
    setFormError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      setFormError(formatAuthOrFirebaseError(error));
    }
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${
        INQUIRY_TYPES.find((t) => t.value === inquiryType)?.label || 'Contact'
      }${organization ? ` — ${organization}` : ''}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName || 'Visitor'}\nEmail: ${
        senderEmail || ''
      }\nOrganization: ${organization || 'N/A'}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="bg-[#0A0A0A] text-white pt-20 pb-12 border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          {/* Left column: Direct contact & links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="font-mono text-xs text-[#FF4D00] mb-3">
                Get in Touch
              </p>
              <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-white text-balance mb-5">
                Solving problems through code and resilient design.
              </h2>
              <p className="text-sm lg:text-base text-white/70 leading-relaxed max-w-md">
                Serving as Head of IT at Enactus UMP and advancing into final-year
                Application Development. Open to internships, full-stack client
                builds, and IGNIT3 partnerships.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white/10 hover:bg-[#FF4D00] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white text-[#111111] hover:bg-[#FF4D00] hover:text-white rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>

              <ul className="divide-y divide-white/10 border-t border-white/10 pt-2">
                <li>
                  <a
                    href={PROFILE.skyframeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-[#FF4D00] font-medium hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <img
                        src={PROFILE.skyframeLogo}
                        alt="Skyframe Studios"
                        className="w-5 h-5 rounded-md bg-white object-contain p-0.5 shrink-0"
                      />
                      <span>Skyframe Studios · IT Solutions Studio</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.phoneHref}
                    className="py-3.5 flex items-center justify-between text-sm text-white/85 hover:text-[#FF4D00] transition-colors"
                  >
                    <span>Phone · {PROFILE.phone}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-white/85 hover:text-[#FF4D00] transition-colors"
                  >
                    <span>GitHub · github.com/musa-mdaka</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-white/85 hover:text-[#FF4D00] transition-colors"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-white/85 hover:text-[#FF4D00] transition-colors"
                  >
                    <span>Instagram · @musa.mdaka</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column: Verified Firebase Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#141414] border border-white/10 p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Send an Inquiry
                  </h3>
                  <p className="text-xs text-white/65 mt-1">
                    {formspreeEndpoint
                      ? 'Enquiries are delivered directly to Musa’s email via Formspree, or via your email app.'
                      : 'Verified enquiries go to Musa’s Firestore Studio Admin inbox (sign in as owner below to view), or send directly via email.'}
                  </p>
                </div>

                {authReady && user && (
                  <div className="flex items-center gap-2">
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={onOpenAdmin}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#FF4D00] text-white rounded-md hover:bg-[#E04300] transition-colors cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Studio Admin</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void signOutUser()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 text-white/80 hover:text-white rounded-md transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-xs text-white/75 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      maxLength={100}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 text-sm bg-black/50 border border-white/15 rounded-lg text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF4D00]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block font-mono text-xs text-white/75 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      maxLength={160}
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-black/50 border border-white/15 rounded-lg text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF4D00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-org"
                      className="block font-mono text-xs text-white/75 mb-1.5"
                    >
                      Organization (Optional)
                    </label>
                    <input
                      id="inquiry-org"
                      type="text"
                      maxLength={120}
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company, University, or Brand"
                      className="w-full px-3.5 py-2.5 text-sm bg-black/50 border border-white/15 rounded-lg text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF4D00]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block font-mono text-xs text-white/75 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="inquiry-type"
                      value={inquiryType}
                      onChange={(e) =>
                        setInquiryType(e.target.value as InquiryType)
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-black/50 border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#FF4D00]"
                    >
                      {INQUIRY_TYPES.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className="bg-[#141414] text-white"
                        >
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="inquiry-message"
                      className="font-mono text-xs text-white/75"
                    >
                      Project or Opportunity Details
                    </label>
                    <span className="font-mono text-xs text-white/45 tabular-nums">
                      {message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share timelines, scope, or internship details..."
                    className="w-full px-3.5 py-2.5 text-sm bg-black/50 border border-white/15 rounded-lg text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF4D00]"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-xs text-amber-300 bg-amber-950/50 border border-amber-500/30 rounded-lg px-3.5 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                {submitSuccess && (
                  <p
                    role="status"
                    className="text-xs text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 rounded-lg px-3.5 py-2.5"
                  >
                    Inquiry saved to Musa’s inbox. You can track its status below.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FF4D00] text-white rounded-lg hover:bg-[#E04300] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? 'Sending...'
                        : formspreeEndpoint
                        ? 'Send Inquiry'
                        : user
                        ? 'Send to Studio Inbox'
                        : 'Sign in & Send to Inbox'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleMailtoFallback}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-white/10 text-white hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </button>
                </div>
              </form>

              {/* Signed-in sender's own submitted inquiries */}
              {user && myInquiries.length > 0 && (
                <div className="mt-7 pt-6 border-t border-white/10">
                  <div className="font-mono text-xs text-white/60 mb-3">
                    Your Submitted Inquiries ({myInquiries.length})
                  </div>
                  <div className="space-y-2.5">
                    {myInquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-white truncate">
                            {inq.message}
                          </div>
                          <div className="font-mono text-[11px] text-white/50 mt-0.5">
                            {new Date(inq.createdAtMs).toLocaleDateString()} ·{' '}
                            {inq.inquiryType}
                          </div>
                        </div>
                        <span className="font-mono text-xs text-[#FF4D00] shrink-0">
                          {STATUS_LABELS[inq.status]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quiet bottom legal & owner login row */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} Musa Mdaka · Benoni &amp; Mbombela,
            South Africa
          </div>

          <div className="flex items-center gap-5">
            {isAdmin ? (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#FF4D00] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Studio Admin</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleOwnerSignIn()}
                className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Owner Sign-In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
