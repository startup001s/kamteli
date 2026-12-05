import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Users,
  TrendingUp,
  ShieldCheck,
  Smartphone,
  Bell,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  DollarSign,
  RefreshCw,
  Award,
  Building2,
  ChevronDown,
  Menu,
  X,
  Sliders,
  Zap,
  Check,
  BarChart3,
  UserCheck,
  Briefcase,
} from 'lucide-react';

const PRESET_PROMPTS = [
  {
    id: 'retail',
    label: 'Saturday Retail Rush',
    prompt:
      'We expect 800 customers Saturday. Need at least 4 cashiers, 2 supervisors and 8 floor staff.',
    summary: '14 shifts filled in 1.4 seconds • $0 unplanned overtime • 100% skill-matched',
    alert: 'Forecast Alert: Saturday 5 PM – 8 PM expected to require 20% extra floor coverage.',
    shifts: [
      { role: 'Floor Supervisor', staff: 'Elena R. & Marcus T.', time: '09:00 AM – 06:00 PM', status: 'Certified Lead' },
      { role: 'Express Cashiers (4)', staff: 'Devon, Priya, Sam, Chloe', time: '10:00 AM – 07:00 PM', status: 'Zero Overtime' },
      { role: 'Sales Floor Team (8)', staff: 'Auto-matched 8 available staff', time: '11:00 AM – 08:30 PM', status: 'Peak Covered' },
    ],
  },
  {
    id: 'hospital',
    label: 'Hospital Night Ward',
    prompt:
      'Sunday night emergency ward: need 6 triage nurses, 2 charge nurses, and 3 patient coordinators with zero double-shifts.',
    summary: '11 clinical shifts balanced • Rest-period rules enforced • All licenses verified',
    alert: 'Forecast Alert: Sunday 9 PM – 1 AM admissions projected 18% above weekly average.',
    shifts: [
      { role: 'Charge Nurses (2)', staff: 'Nurse Sarah K. & David M.', time: '07:00 PM – 07:00 AM', status: 'ICU Certified' },
      { role: 'Triage Nurses (6)', staff: '6 rested staff auto-assigned', time: '07:00 PM – 07:00 AM', status: '12h Rest Verified' },
      { role: 'Coordinators (3)', staff: 'Maya, Jordan, Liam', time: '08:00 PM – 06:00 AM', status: 'Full Coverage' },
    ],
  },
  {
    id: 'warehouse',
    label: 'Warehouse Peak Dispatch',
    prompt:
      'Monday morning freight surge: 12 forklift operators, 4 dock leads, and 18 packers before 6 AM.',
    summary: '34 warehouse shifts built • Safety certifications checked • Labor budget under cap',
    alert: 'Forecast Alert: Inbound container wave peaks at 7:30 AM — 3 backup pickers staged.',
    shifts: [
      { role: 'Dock Leads (4)', staff: 'Carlos, Hannah, Andre, Mei', time: '05:30 AM – 02:00 PM', status: 'Safety Cleared' },
      { role: 'Forklift Certified (12)', staff: '12 licensed operators matched', time: '06:00 AM – 02:30 PM', status: 'License Active' },
      { role: 'Fulfillment Packers (18)', staff: 'Staggered wave arrival', time: '06:00 AM – 03:00 PM', status: '14% Cost Saved' },
    ],
  },
];

const INDUSTRIES = [
  {
    name: 'Hospitals & Clinics',
    headline: 'Never leave a ward short-staffed or violate mandatory nurse rest windows.',
    stat: '99.8% Shift Coverage',
  },
  {
    name: 'Restaurants & Hospitality',
    headline: 'Match Friday dinner rushes automatically without paying idle afternoon hours.',
    stat: '22% Lower Labor Waste',
  },
  {
    name: 'Warehouses & Logistics',
    headline: 'Put certified forklift operators on the exact docks where freight peaks.',
    stat: '300 Shifts Built in 3 Sec',
  },
  {
    name: 'Retail Chains',
    headline: 'Turn foot-traffic forecasts into balanced cashier and floor rosters effortlessly.',
    stat: '11 Hrs Saved Weekly / Mgr',
  },
  {
    name: 'Security Companies',
    headline: 'Guarantee 24/7 post coverage with instant mobile replacements when someone calls out.',
    stat: 'Zero Uncovered Posts',
  },
  {
    name: 'Call Centers',
    headline: 'Align agent staffing to exact call-volume spikes so hold times vanish.',
    stat: '34% Faster Answer Speed',
  },
  {
    name: 'Field-Service Teams',
    headline: 'Dispatch technicians based on verified skills, availability, and regional demand.',
    stat: '100% Skill-Matched Jobs',
  },
];

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Plain-English Schedule Creation',
    desc: 'Stop dragging boxes across giant spreadsheets. Tell Kamteli how many customers or orders you expect, and watch 300+ shifts assemble themselves in seconds.',
    badge: 'Flagship Engine',
    span: 'lg:col-span-2',
  },
  {
    icon: TrendingUp,
    title: 'Rush-Hour Demand Forecasting',
    desc: 'Kamteli studies your past busy periods and warns you days early: "Saturday from 5 PM to 8 PM will require 20% more staff."',
    badge: 'Predictive',
    span: 'lg:col-span-1',
  },
  {
    icon: ShieldCheck,
    title: 'Automatic Overtime Firewall',
    desc: 'Catches creeping 40-hour thresholds before a schedule is ever published—automatically swapping in straight-time staff to protect your payroll.',
    badge: 'Payroll Saver',
    span: 'lg:col-span-1',
  },
  {
    icon: Award,
    title: 'Precision Skill & License Matching',
    desc: 'Never accidentally schedule an uncertified worker on a specialized station. Kamteli pairs every shift with the exact training and credentials required.',
    badge: 'Zero Errors',
    span: 'lg:col-span-1',
  },
  {
    icon: RefreshCw,
    title: 'One-Tap Self-Service Shift Swaps',
    desc: 'When an employee has an emergency, they post their shift on their phone. Kamteli instantly offers it only to qualified, non-overtime coworkers.',
    badge: 'No Panic Texts',
    span: 'lg:col-span-1',
  },
  {
    icon: Smartphone,
    title: 'Employee Mobile Portal & Instant Alerts',
    desc: 'Staff check upcoming shifts, update weekly availability, and request time off from any phone—receiving automatic reminders before every shift.',
    badge: 'Team Favorite',
    span: 'lg:col-span-1',
  },
  {
    icon: Clock,
    title: 'Live Attendance & Time-Clock Sync',
    desc: 'See who clocked in on time, spot late arrivals the minute they happen, and connect actual hours worked directly to your payroll workflow.',
    badge: 'Real-Time',
    span: 'lg:col-span-1',
  },
  {
    icon: BarChart3,
    title: 'Live Labor-Cost Analytics',
    desc: 'Know your exact labor spend against daily revenue before the week even starts—turning guesswork into predictable profit margins.',
    badge: 'Executive View',
    span: 'lg:col-span-1',
  },
];

const FAQS = [
  {
    q: 'Do my managers need special technical training to use Kamteli?',
    a: 'Not at all. If your managers can send a text message or type a sentence like "We need 4 cashiers and 2 supervisors on Saturday," they already know how to run Kamteli. Most teams publish their first full schedule within 15 minutes of logging in.',
  },
  {
    q: 'What happens when someone calls in sick 30 minutes before their shift?',
    a: 'Instead of your manager frantically calling twenty people, Kamteli immediately identifies every qualified employee who is available, rested, and will not trigger overtime—and sends them a one-tap mobile alert to claim the open shift.',
  },
  {
    q: 'Can Kamteli handle strict labor rules, union breaks, and maximum weekly hours?',
    a: 'Yes. You set your company rules once—minimum rest hours between shifts, mandatory break lengths, overtime limits, and minor work restrictions—and Kamteli refuses to generate any schedule that breaks them.',
  },
  {
    q: 'How do frontline employees view their schedules and swap shifts?',
    a: 'Every employee gets access to the simple Kamteli Mobile Portal on their phone. They can set their weekly availability, submit vacation or leave requests, receive automatic shift reminders, and trade shifts with manager approval in seconds.',
  },
  {
    q: 'How does private testing / early access work?',
    a: 'We are onboarding a select group of shift-based businesses ahead of our full public launch. Request access with your work email below, and our team will set up a tailored workspace using your real team sizes and shift rules.',
  },
];

export default function App() {
  // Navigation & Interactive States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePromptId, setActivePromptId] = useState('retail');
  const [customPromptText, setCustomPromptText] = useState(PRESET_PROMPTS[0].prompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // ROI Calculator State
  const [staffCount, setStaffCount] = useState(85);
  const [avgHourlyRate, setAvgHourlyRate] = useState(21);

  // Early Access Form States (Hero + Bottom CTA)
  const [heroEmail, setHeroEmail] = useState('');
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroError, setHeroError] = useState('');

  const [footerEmail, setFooterEmail] = useState('');
  const [footerCompany, setFooterCompany] = useState('');
  const [footerSubmitted, setFooterSubmitted] = useState(false);
  const [footerError, setFooterError] = useState('');

  const activeScenario =
    PRESET_PROMPTS.find((item) => item.id === activePromptId) || PRESET_PROMPTS[0];

  const handleSelectScenario = (scenario) => {
    setIsGenerating(true);
    setActivePromptId(scenario.id);
    setCustomPromptText(scenario.prompt);
    setTimeout(() => {
      setIsGenerating(false);
    }, 350);
  };

  const handleRunCustomPrompt = (e) => {
    e.preventDefault();
    if (!customPromptText.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 450);
  };

  // Calculations for ROI Simulator
  const weeklyHoursSaved = Math.round(staffCount * 0.16 + 6);
  const annualOvertimeSaved = Math.round(staffCount * avgHourlyRate * 18.5);
  const totalAnnualImpact = annualOvertimeSaved + weeklyHoursSaved * 38 * 52;

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(heroEmail)) {
      setHeroError('Please enter a valid business email address.');
      return;
    }
    setHeroError('');
    setHeroSubmitted(true);
  };

  const handleFooterSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(footerEmail)) {
      setFooterError('Please enter a valid business email address.');
      return;
    }
    setFooterError('');
    setFooterSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* TOP EXECUTIVE ANNOUNCEMENT BAR */}
      <div className="bg-slate-950 text-slate-200 text-xs sm:text-sm py-2.5 px-4 text-center border-b border-slate-800">
        <span className="inline-flex items-center gap-2 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Private Testing Now Open for Multi-Shift Teams (20 to 5,000+ Staff) —{' '}
          <a
            href="#early-access"
            className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold"
          >
            Claim Your Pilot Spot
          </a>
        </span>
      </div>

      {/* STICKY NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-amber-400 shadow-sm group-hover:bg-slate-800 transition">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Kamteli
              </span>
              <span className="hidden sm:inline-block ml-2 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                Early Access
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#live-demo" className="hover:text-slate-900 transition">
              Live Schedule Builder
            </a>
            <a href="#industries" className="hover:text-slate-900 transition">
              Industries
            </a>
            <a href="#capabilities" className="hover:text-slate-900 transition">
              Platform Features
            </a>
            <a href="#savings-calculator" className="hover:text-slate-900 transition">
              Overtime Calculator
            </a>
            <a href="#faq" className="hover:text-slate-900 transition">
              FAQ
            </a>
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#early-access"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
            >
              Request Early Access
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
            <a
              href="#live-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-slate-700"
            >
              Live Schedule Builder
            </a>
            <a
              href="#industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-slate-700"
            >
              Industries Served
            </a>
            <a
              href="#capabilities"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-slate-700"
            >
              Platform Features
            </a>
            <a
              href="#savings-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-slate-700"
            >
              Overtime Savings Calculator
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-slate-700"
            >
              Questions & Answers
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl mt-2"
            >
              Join Private Testing
            </a>
          </div>
        )}
      </header>

      {/* =====================================================================
          SECTION 1: ASYMMETRIC HERO + INSTANT ROSTER GENERATOR SANDBOX
      ====================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100 pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Bold Non-Tech Promise & Email Capture */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold">
                <Zap className="w-4 h-4 text-emerald-600" />
                300-Shift Schedules Built in Under 3 Seconds
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.1]">
                Stop Losing Nights to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                  Shift Spreadsheets.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
                Tell Kamteli how busy your floor will be in plain English. Our smart scheduling
                platform instantly builds balanced, overtime-free rosters, predicts rush hours
                days ahead, and fills last-minute call-outs automatically.
              </p>

              {/* Hero Email Capture Form */}
              <div className="pt-2 max-w-xl">
                {!heroSubmitted ? (
                  <form onSubmit={handleHeroSubmit} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                        placeholder="Enter your work email (e.g. alex@company.com)"
                        className="flex-1 px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm text-base"
                        required
                      />
                      <button
                        type="submit"
                        className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base shadow-md transition flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        Request Early Access
                        <ArrowRight className="w-4 h-4 text-amber-400" />
                      </button>
                    </div>
                    {heroError && (
                      <p className="text-sm text-red-600 font-medium">{heroError}</p>
                    )}
                    <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Private pilot access
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Zero IT setup required
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Custom built for your shifts
                      </span>
                    </p>
                  </form>
                ) : (
                  <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3.5 shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-emerald-950 text-base">
                        You are on the private testing priority list!
                      </p>
                      <p className="text-sm text-emerald-800 mt-1">
                        Our production team will reach out to <span className="font-semibold">{heroEmail}</span> shortly to set up your custom scheduling workspace.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bold Impact Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-950">94%</p>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Less manager scheduling time
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">0 hrs</p>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Accidental overtime leaks
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">72 hrs</p>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Early rush-hour warnings
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive "Plain-English Shift Command Card" */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900 rounded-3xl p-5 sm:p-7 shadow-2xl border border-slate-800 text-white">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Kamteli Instant Roster Engine
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Live Preview
                  </span>
                </div>

                {/* Scenario Quick Switcher */}
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Try a Real Manager Instruction:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_PROMPTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectScenario(item)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer ${
                          activePromptId === item.id
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Plain English Input Box */}
                <form onSubmit={handleRunCustomPrompt} className="mt-4">
                  <div className="bg-slate-950 border border-slate-700/80 rounded-2xl p-3.5 focus-within:border-amber-400 transition">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                      Manager Request (Plain English)
                    </label>
                    <textarea
                      rows={2}
                      value={customPromptText}
                      onChange={(e) => setCustomPromptText(e.target.value)}
                      className="w-full bg-transparent text-sm sm:text-base text-white resize-none focus:outline-none leading-relaxed"
                    />
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/80">
                      <span className="text-xs text-slate-400">
                        Checks availability, skills, leave & labor rules
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-lg transition cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Generate Schedule
                      </button>
                    </div>
                  </div>
                </form>

                {/* Generated Schedule Output */}
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {isGenerating ? 'Balancing staff & checking overtime...' : activeScenario.summary}
                    </span>
                  </div>

                  {/* Rush Hour Forecast Alert Banner */}
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-start gap-2.5">
                    <TrendingUp className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-amber-200 font-medium">
                      {activeScenario.alert}
                    </p>
                  </div>

                  {/* Shift Cards */}
                  <div
                    className={`space-y-2 transition-opacity duration-200 ${
                      isGenerating ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    {activeScenario.shifts.map((shift, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-sm font-bold text-white">{shift.role}</p>
                          <p className="text-xs text-slate-300">{shift.staff}</p>
                        </div>
                        <div className="flex items-center gap-2 sm:text-right">
                          <span className="text-xs font-medium text-slate-300 bg-slate-900 px-2.5 py-1 rounded-md">
                            {shift.time}
                          </span>
                          <span className="text-[11px] font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-md">
                            {shift.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: INTERACTIVE MULTI-INDUSTRY OPERATIONS SPOTLIGHT
      ====================================================================== */}
      <section id="industries" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              Built For Shift-Driven Workplaces
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              One Smart Command Center for Every Frontline Industry
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Select your industry below to see how Kamteli eliminates your biggest daily staffing headache.
            </p>
          </div>

          {/* Industry Selector Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {INDUSTRIES.map((ind, idx) => (
              <button
                key={ind.name}
                type="button"
                onClick={() => setSelectedIndustry(idx)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  selectedIndustry === idx
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          {/* Selected Industry Spotlight Card */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-4 h-4" />
                {INDUSTRIES[selectedIndustry].name}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                {INDUSTRIES[selectedIndustry].headline}
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
              <div className="px-5 py-3.5 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-xs text-slate-300 uppercase font-semibold">Verified Impact</p>
                <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                  {INDUSTRIES[selectedIndustry].stat}
                </p>
              </div>
              <a
                href="#early-access"
                className="px-6 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition inline-flex items-center gap-2"
              >
                Test With Your Team
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: BEFORE VS. AFTER — ENDING WEEKLY SCHEDULING CHAOS
      ====================================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
              Why Traditional Scheduling Fails
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Replace 14 Hours of Spreadsheet Panic With Total Operational Calm
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* The Old Manual Way */}
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-rose-200/80 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-5">
                <AlertTriangle className="w-4 h-4" />
                The Old Spreadsheet & Group-Text Way
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-6">
                Constant Firefighting & Hidden Overtime
              </h3>
              <ul className="space-y-4 text-slate-600">
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Hours wasted every week</strong> cross-checking paper time-off notes, sticky notes, and messy spreadsheets.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Surprise Friday overtime</strong> because nobody noticed an employee crossed 40 hours across two departments.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Understaffed rush hours</strong> that frustrate customers and burn out your best frontline workers.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Frantic phone trees</strong> every time someone calls in sick or requests a last-minute shift swap.
                  </span>
                </li>
              </ul>
            </div>

            {/* The Kamteli Way */}
            <div className="bg-slate-900 text-white rounded-3xl p-7 sm:p-9 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-5">
                <CheckCircle2 className="w-4 h-4" />
                The Kamteli Automated Way
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-6">
                Self-Building Schedules That Protect Every Dollar
              </h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">300+ shifts built in seconds</strong> from one plain-English target—balanced across every role and location.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Proactive rush-hour alerts</strong> tell you days early when Saturday evening needs 20% extra hands on deck.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Built-in overtime & labor rule protection</strong> blocks costly scheduling mistakes before rosters go live.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Instant mobile shift swaps & alerts</strong> keep every employee updated on their phone without manager stress.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: PREDICTIVE DEMAND & RUSH-HOUR FORECASTING ENGINE
      ====================================================================== */}
      <section id="live-demo" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
                <TrendingUp className="w-4 h-4" />
                Smart Demand Forecaster
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
                See Tomorrow’s Rush Hour Before the First Customer Arrives
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Most businesses only realize they are understaffed when lines are out the door.
                Kamteli reads your historical busy patterns and tells you the exact hours you need
                extra coverage—and when you can trim slow shifts to save payroll.
              </p>

              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  Real Kamteli Forecast Insight
                </p>
                <p className="text-base font-bold text-slate-900">
                  “Saturday from 5 PM to 8 PM is likely to require 20% more staff based on your last
                  6 weeks of evening traffic.”
                </p>
              </div>
            </div>

            {/* Visual Hourly Coverage Chart Card */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-950">
                      Saturday Staffing vs. Predicted Customer Surge
                    </h3>
                    <p className="text-sm text-slate-500">
                      Kamteli automatically flexes shift coverage to match peak demand
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                    <ShieldCheck className="w-4 h-4" />
                    +20% Peak Auto-Covered
                  </span>
                </div>

                {/* Responsive Bar Visualization */}
                <div className="mt-6 grid grid-cols-6 gap-3 sm:gap-5 items-end h-56 pt-6">
                  {[
                    { hour: '11 AM', load: '45%', staff: '8 Staff', peak: false },
                    { hour: '1 PM', load: '68%', staff: '11 Staff', peak: false },
                    { hour: '3 PM', load: '55%', staff: '9 Staff', peak: false },
                    { hour: '5 PM', load: '95%', staff: '16 Staff (+20%)', peak: true },
                    { hour: '7 PM', load: '100%', staff: '17 Staff (+20%)', peak: true },
                    { hour: '9 PM', load: '50%', staff: '8 Staff', peak: false },
                  ].map((slot) => (
                    <div key={slot.hour} className="flex flex-col items-center h-full justify-end">
                      <span
                        className={`text-[10px] sm:text-xs font-extrabold mb-2 text-center ${
                          slot.peak ? 'text-amber-600' : 'text-slate-600'
                        }`}
                      >
                        {slot.staff}
                      </span>
                      <div
                        style={{ height: slot.load }}
                        className={`w-full rounded-t-xl transition-all duration-500 ${
                          slot.peak
                            ? 'bg-gradient-to-t from-amber-500 to-orange-400 shadow-md'
                            : 'bg-slate-800'
                        }`}
                      />
                      <span className="mt-2.5 text-xs font-bold text-slate-700">{slot.hour}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <span className="w-3 h-3 rounded-sm bg-slate-800" /> Standard Shift Coverage
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <span className="w-3 h-3 rounded-sm bg-amber-500" /> Auto-Boosted Surge Window
                    </span>
                  </div>
                  <span className="font-bold text-emerald-700">
                    Result: Zero long lines & zero idle payroll
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: COMPLETE BENTO GRID OF ALL 11 WORKFORCE CAPABILITIES
      ====================================================================== */}
      <section id="capabilities" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              Everything Under One Roof
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Every Tool You Need to Run a Clockwork Shift Operation
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              From employee availability and leave tracking to live attendance and labor-cost analytics—Kamteli replaces five disconnected tools with one effortless system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const IconComponent = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`${feat.span} bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-300 transition flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                        {feat.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-950 mb-2.5">{feat.title}</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Complete Checklist Strip for Leave, Availability & Notifications */}
          <div className="mt-8 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold text-slate-800">
            <span className="inline-flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600" /> Employee Availability Sync
            </span>
            <span className="inline-flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-600" /> Paid & Unpaid Leave Management
            </span>
            <span className="inline-flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-600" /> Instant SMS & Mobile Shift Alerts
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" /> Time-Clock & Attendance Integration
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: INTERACTIVE OVERTIME & PAYROLL SAVINGS CALCULATOR
      ====================================================================== */}
      <section id="savings-calculator" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 rounded-3xl p-7 sm:p-12 text-white shadow-2xl border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Sliders */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <Sliders className="w-4 h-4" />
                  Interactive ROI Estimator
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  See How Much Overtime & Admin Time You Reclaim
                </h2>
                <p className="text-slate-300 text-base">
                  Adjust the sliders to match your workforce size and average hourly wage.
                </p>

                {/* Slider 1: Number of Shift Employees */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-300">Shift-Based Employees</span>
                    <span className="text-amber-400 text-lg">{staffCount} Staff</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="1000"
                    step="5"
                    value={staffCount}
                    onChange={(e) => setStaffCount(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>15 staff</span>
                    <span>500 staff</span>
                    <span>1,000+ staff</span>
                  </div>
                </div>

                {/* Slider 2: Average Hourly Wage */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-300">Average Hourly Pay Rate</span>
                    <span className="text-amber-400 text-lg">${avgHourlyRate}/hr</span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="65"
                    step="1"
                    value={avgHourlyRate}
                    onChange={(e) => setAvgHourlyRate(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>$12/hr</span>
                    <span>$35/hr</span>
                    <span>$65/hr</span>
                  </div>
                </div>
              </div>

              {/* Right Results Display */}
              <div className="lg:col-span-6">
                <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Estimated Annual Operational Savings
                    </p>
                    <p className="text-4xl sm:text-5xl font-extrabold text-emerald-400 mt-1">
                      ${totalAnnualImpact.toLocaleString()}
                      <span className="text-base font-medium text-slate-400"> / year</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                    <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                        <DollarSign className="w-4 h-4" />
                        Overtime Cut
                      </div>
                      <p className="text-2xl font-extrabold text-white mt-1">
                        ${annualOvertimeSaved.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Saved from automatic overtime blocking
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                      <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase">
                        <Clock className="w-4 h-4" />
                        Manager Time Freed
                      </div>
                      <p className="text-2xl font-extrabold text-white mt-1">
                        {weeklyHoursSaved} hrs / wk
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Returned to floor leadership & coaching
                      </p>
                    </div>
                  </div>

                  <a
                    href="#early-access"
                    className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-center block transition"
                  >
                    Lock In These Savings — Join Private Beta
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: 3-STEP EFFORTLESS ONBOARDING TIMELINE
      ====================================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              Fast, Pain-Free Rollout
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Go From Messy Spreadsheets to Automated Schedules in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Import Your Team & Rules',
                desc: 'Upload your staff list, roles, certifications, and overtime rules in minutes—or let our onboarding specialists configure everything for you.',
              },
              {
                step: '02',
                title: 'Type Your Staffing Target',
                desc: 'Enter expected customer volume or required headcount per role in plain English. Kamteli builds a balanced, rule-compliant roster immediately.',
              },
              {
                step: '03',
                title: 'Publish & Let Shifts Run Themselves',
                desc: 'Staff get instant mobile notifications, swap approved shifts automatically, and you watch labor costs stay right on budget.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative"
              >
                <span className="text-4xl font-extrabold text-amber-500/30">{item.step}</span>
                <h3 className="text-xl font-extrabold text-slate-950 mt-3 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: EXECUTIVE FAQ ACCORDION (NON-TECH ANSWERS)
      ====================================================================== */}
      <section id="faq" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              Straightforward Answers
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Common Questions From Operations & HR Leaders
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-slate-950 text-base sm:text-lg hover:bg-slate-100/70 transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-200/70 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: PRIVATE TESTING / EARLY ACCESS CONVERSION & FOOTER
      ====================================================================== */}
      <section id="early-access" className="py-20 bg-slate-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-2xl text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-5">
              <Users className="w-4 h-4" />
              Limited Private Pilot Onboarding
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              Ready to Never Build a Manual Shift Schedule Again?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Join our private testing program today. Submit your business email below and we will
              prepare a custom Kamteli scheduling environment tailored to your locations and team size.
            </p>

            {/* Primary Bottom Early Access Form */}
            <div className="mt-8 max-w-xl mx-auto">
              {!footerSubmitted ? (
                <form onSubmit={handleFooterSubmit} className="space-y-3 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={footerCompany}
                      onChange={(e) => setFooterCompany(e.target.value)}
                      placeholder="Company / Location Name"
                      className="px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm sm:text-base"
                    />
                    <input
                      type="email"
                      value={footerEmail}
                      onChange={(e) => setFooterEmail(e.target.value)}
                      placeholder="Work Email Address *"
                      required
                      className="px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm sm:text-base"
                    />
                  </div>
                  {footerError && (
                    <p className="text-sm text-rose-400 font-medium">{footerError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base sm:text-lg shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Join Private Testing & Request Early Access
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-left flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      Early Access Request Confirmed
                    </h3>
                    <p className="text-sm sm:text-base text-emerald-200 mt-1">
                      Thank you{footerCompany ? `, ${footerCompany}` : ''}! Our production team will be reaching out to{' '}
                      <span className="font-bold underline">{footerEmail}</span> shortly to get your team started.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Bottom Bar */}
          <footer className="mt-16 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-amber-400">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-base">Kamteli</span>
              <span className="text-slate-500">— Workforce Scheduling & Operations</span>
            </div>
            <p>© {new Date().getFullYear()} Kamteli Inc. (kamteli.com). All rights reserved.</p>
          </footer>
        </div>
      </section>
    </div>
  );
}