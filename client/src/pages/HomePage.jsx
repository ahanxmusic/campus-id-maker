import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  QrCode,
  Download,
  ShieldCheck,
  Palette,
  Layers,
  CheckCircle2,
  FileCheck2,
  UserPlus,
  Sliders,
  Printer,
} from 'lucide-react';
import LiveIDCardPreview from '../components/LiveIDCardPreview';
import { INITIAL_CARD_DATA, ID_TEMPLATES, SAMPLE_FILL_DATA } from '../utils/cardDefaults';

const HERO_DEMO_CARD = {
  ...INITIAL_CARD_DATA,
  ...SAMPLE_FILL_DATA,
  fullName: 'Aarav Sharma',
  enrollmentNumber: 'NMU2024CSE0142',
  rollNumber: '24CSE1042',
  course: 'B.Tech (Honours)',
  department: 'Computer Science & Engineering',
  bloodGroup: 'O+',
  dateOfBirth: '2005-08-14',
  verificationToken: 'CID-DEMO-AARAV01',
  authorizedStampText: 'DEMO SAMPLE',
  isDemo: true,
  isOfficial: false,
};

export default function HomePage() {
  const [heroTemplate, setHeroTemplate] = useState('classic-navy');
  const activeTpl = ID_TEMPLATES.find((t) => t.id === heroTemplate) || ID_TEMPLATES[0];

  const demoCard = {
    ...HERO_DEMO_CARD,
    templateId: heroTemplate,
    customColors: activeTpl.defaultColors,
  };

  const features = [
    {
      icon: Sparkles,
      title: 'Instant Live Preview',
      desc: 'Watch every personal and academic field render in real time on a crisp 3D-flippable CR80 card.',
    },
    {
      icon: Download,
      title: 'CR80 PNG, PDF & Print',
      desc: 'Export print-ready high-DPI PNGs and exact 85.60 × 53.98 mm PDF documents with one click.',
    },
    {
      icon: QrCode,
      title: 'Dynamic QR Verification',
      desc: 'Every card carries a unique verification QR code showing only safe public validity status.',
    },
    {
      icon: Palette,
      title: 'Custom Templates & Colors',
      desc: 'Choose from four modern academic card layouts and tailor primary navy, accent, and photo shapes.',
    },
    {
      icon: Layers,
      title: 'Student Workspace',
      desc: 'Manage your profile, edit saved drafts, re-download past ID cards, or delete drafts anytime.',
    },
    {
      icon: ShieldCheck,
      title: 'Admin Control Center',
      desc: 'College administrators can search students, upload official logos, and activate or revoke IDs.',
    },
  ];

  const steps = [
    {
      step: '01',
      icon: UserPlus,
      title: 'Enter Student & Academic Details',
      desc: 'Fill in personal, course, enrollment, and emergency details with real-time validation and photo upload.',
    },
    {
      step: '02',
      icon: Sliders,
      title: 'Customize Design & Flip Preview',
      desc: 'Pick a SaaS campus template, fine-tune navy & sky-blue tones, and inspect both front and back sides.',
    },
    {
      step: '03',
      icon: Printer,
      title: 'Export CR80 & Verify via QR',
      desc: 'Save to your MongoDB dashboard, download high-res PNG or CR80 PDF, and verify status via QR scan.',
    },
  ];

  return (
    <div id="top" className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-slate-50 border-b border-slate-200/80">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 -left-24 w-80 h-80 bg-sky-200/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0F2557] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                Smart CR80 Campus Identity Platform
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F2557] tracking-tight leading-[1.12]">
                Create Your College ID Card in Seconds
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                A smarter way to generate professional student identity cards. Design front and
                back CR80 cards with live preview, instant QR verification, and high-resolution PDF
                &amp; PNG export.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/generator"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-lg shadow-blue-900/15 hover:-translate-y-0.5 transition-all"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/verify/CID-DEMO-AARAV01"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold bg-white text-[#0F2557] border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 shadow-xs transition-all"
                >
                  <QrCode className="w-4 h-4 text-blue-600" />
                  Try Demo QR Verification
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Exact 85.60 × 53.98 mm CR80
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Privacy-Safe QR Check
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Student &amp; Admin Portals
                </span>
              </div>
            </div>

            {/* Right Interactive Live ID Card Illustration */}
            <div className="lg:col-span-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Interactive Live Preview
                    </span>
                    <div className="text-xs text-slate-500">
                      Demo sample illustration • Click card or toggle side
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ID_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setHeroTemplate(tpl.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                          heroTemplate === tpl.id
                            ? 'bg-[#0F2557] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-blue-50'
                        }`}
                      >
                        {tpl.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <LiveIDCardPreview card={demoCard} showExportControls={false} compact />

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Sample record shown for demonstration only</span>
                  <Link
                    to="/generator"
                    className="font-semibold text-blue-600 hover:text-[#0F2557] inline-flex items-center gap-1"
                  >
                    Customize this card <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Platform Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2557] mt-2">
            Built for Modern Campuses &amp; Students
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Everything required to design, store, verify, and print institutional-grade college ID
            cards from a single responsive SaaS interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-200 transition-all group"
              >
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#0F2557] flex items-center justify-center mb-4 group-hover:bg-[#0F2557] group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F2557]">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white border-y border-slate-200/80 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              How It Works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2557] mt-2">
              Three Steps from Form to Print-Ready ID
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="relative rounded-2xl p-6 bg-slate-50 border border-slate-200/90 hover:border-blue-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#0F2557] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-id text-2xl font-extrabold text-blue-200">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F2557]">{s.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Platform Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-br from-[#0F2557] via-[#173373] to-[#1E3A8A] text-white p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-semibold">
                <FileCheck2 className="w-3.5 h-3.5" /> About Campus ID Maker
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Designed for Accuracy, Privacy, and Administrative Control
              </h2>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                Campus ID Maker streamlines student identity issuance by pairing an intuitive live
                card studio with persistent MongoDB record management and privacy-preserving QR
                verification. Public QR scans never leak sensitive student details like addresses,
                blood groups, or phone numbers—only verified identity status controlled exclusively
                by authorized college administrators.
              </p>
              <p className="text-xs text-blue-200/90 bg-white/10 rounded-xl px-4 py-2.5 border border-white/15">
                <strong>Authorization Notice:</strong> Self-generated cards and demonstration
                samples are clearly labeled as drafts/samples and are never presented as officially
                authorized college IDs unless activated by an institutional administrator.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                to="/generator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-white text-[#0F2557] hover:bg-blue-50 transition-all shadow-md"
              >
                Open ID Card Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold bg-blue-500/20 text-white border border-blue-300/30 hover:bg-blue-500/30 transition-all"
              >
                Student &amp; Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
