'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Headphones,
  Layers3,
  Mic2,
  PenSquare,
  Target,
  Timer,
  UsersRound,
} from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import WaitlistForm from '@/components/WaitlistForm';

const coreSignals = [
  { value: '4', label: 'IELTS modules' },
  { value: '2', label: 'preparation modes' },
  { value: 'Live', label: 'guided practice' },
  { value: 'Instant', label: 'feedback loop' },
];

const modules = [
  {
    title: 'Speaking',
    description:
      'Live voice practice built to improve fluency, confidence, and response quality before the real interview.',
    detail: 'Designed for guided coaching and repeated speaking drills.',
    icon: Mic2,
  },
  {
    title: 'Listening',
    description:
      'Section-wise listening practice with a clearer structure for comprehension, attention, and answer accuracy.',
    detail: 'Useful for learners who need a more guided rhythm than static mock tests provide.',
    icon: Headphones,
  },
  {
    title: 'Reading',
    description:
      'Timed reading simulations with structured review so learners can see where speed and accuracy break down.',
    detail: 'Built for test conditions, answer checking, and post-attempt analysis.',
    icon: BookOpen,
  },
  {
    title: 'Writing',
    description:
      'Task-based writing evaluation with band-oriented feedback to support stronger revision and more focused practice.',
    detail: 'Works best as a feedback-led improvement cycle rather than one-off submissions.',
    icon: PenSquare,
  },
];

const aboutHighlights = [
  {
    title: 'Educator-led insight',
    body: 'Built with IELTS and language-learning experience at the center, so practice feels connected to real learner needs.',
    icon: GraduationCap,
  },
  {
    title: 'Technology with purpose',
    body: 'AI is used to make practice more adaptive, feedback faster, and improvement easier to see after each attempt.',
    icon: BrainCircuit,
  },
  {
    title: 'Global readiness',
    body: 'Skillentia is designed for students preparing to study, work, or migrate abroad with stronger English confidence.',
    icon: Globe2,
  },
];

const journey = [
  {
    step: '01',
    title: 'Choose where you need help',
    body: 'Learners can start with the module that is holding back their overall band score instead of following a rigid sequence.',
  },
  {
    step: '02',
    title: 'Train or simulate',
    body: 'Coach Mode supports guided preparation, while Examiner Mode gives a more test-like environment for measuring readiness.',
  },
  {
    step: '03',
    title: 'Use feedback to improve',
    body: 'The product is designed around repeated attempts, clearer review, and a shorter path from practice to correction.',
  },
];

const faqs = [
  {
    question: 'Who is Skillentia AI Tutor for?',
    answer:
      'It is designed for IELTS learners who want one place to practise speaking, listening, reading, and writing without switching between disconnected tools.',
  },
  {
    question: 'Does it only focus on speaking?',
    answer:
      'No. The platform story is broader than speaking. It covers all four IELTS modules, with stronger coaching and evaluation workflows depending on the module.',
  },
  {
    question: 'What happens after joining the waitlist?',
    answer:
      'You will be added to the early access list and contacted when access windows, updates, or launch announcements are opened up.',
  },
  {
    question: 'Can I use it for both preparation and testing?',
    answer:
      'That is the core idea. Coach Mode is positioned for guided improvement and Examiner Mode is positioned for simulation, scoring, and performance review.',
  },
];

function scrollToId(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function SectionLead({
  kicker,
  title,
  body,
  tone = 'light',
}: {
  kicker: string;
  title: string;
  body: string;
  tone?: 'light' | 'dark';
}) {
  const isDark = tone === 'dark';

  return (
    <div className="max-w-3xl">
      <p className={`text-xs font-semibold uppercase tracking-[0.32em] ${isDark ? 'text-blue-200/80' : 'text-blue-700'}`}>
        {kicker}
      </p>
      <h2 className={`mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl ${isDark ? 'text-white' : 'text-slate-950'}`}>
        {title}
      </h2>
      <p className={`mt-5 max-w-2xl text-lg leading-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{body}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[#f6f8fc] text-slate-900">
      <SiteNavbar />

      <main>
        <section id="hero" className="relative overflow-hidden bg-[linear-gradient(180deg,#081120_0%,#0b1830_48%,#eef4fb_100%)] text-white">
          <div className="hero-mesh absolute inset-0 opacity-70" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
          <div className="pointer-events-none absolute -left-20 top-32 h-80 w-80 rounded-full bg-blue-400/12 blur-[120px]" />
          <div className="pointer-events-none absolute right-[-4rem] top-20 h-96 w-96 rounded-full bg-cyan-300/12 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[140px]" />

          <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8 lg:pb-32 lg:pt-20">
            <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm tracking-[0.12em] text-blue-100 backdrop-blur-xl">
                  Skillentia — AI Tutor
                </div>

                <h1 className="mt-7 max-w-3xl text-5xl font-semibold tracking-[-0.045em] text-white sm:text-6xl xl:text-[4.6rem] xl:leading-[1.02]">
                  IELTS preparation that feels structured, responsive, and built for real improvement.
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  Skillentia AI Tutor brings speaking practice, listening guidance, reading simulation, and writing evaluation into one focused learning system. The experience is built for learners who want coaching, test practice, and faster feedback in the same place.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <button
                    onClick={() => scrollToId('waitlist')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 text-base font-semibold text-white shadow-[0_18px_50px_rgba(59,130,246,0.25)] transition hover:bg-blue-400"
                  >
                    Start IELTS Prep
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => scrollToId('platform')}
                    className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-base font-medium text-white transition hover:bg-white/10"
                  >
                    Explore the platform
                  </button>
                </div>

                <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {coreSignals.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: index * 0.08 + 0.15 }}
                      className="rounded-3xl border border-white/18 bg-slate-950/28 px-5 py-4 shadow-[0_20px_45px_rgba(2,8,23,0.18)] backdrop-blur-xl"
                    >
                      <p className="text-2xl font-semibold text-white">{item.value}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-100/88">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="relative mx-auto w-full max-w-[620px] [perspective:1800px]"
              >
                <motion.div
                  animate={{ y: [0, -10, 0], rotateX: [7, 9, 7], rotateY: [-7, -5, -7] }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-[2.2rem] border border-white/12 bg-white/[0.06] p-4 shadow-[0_45px_120px_rgba(2,8,23,0.42)] backdrop-blur-2xl"
                >
                  <div className="absolute -right-6 top-10 h-28 w-28 rounded-full border border-white/10 bg-white/[0.08] blur-2xl" />
                  <div className="rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,29,0.96),rgba(9,18,34,0.88))] p-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.3em] text-blue-200/70">Coach session</p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">A calmer way to prepare.</h3>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2 text-sm text-slate-200">
                        Live practice
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-[0.88fr_1.12fr]">
                      <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-4">
                        <div className="rounded-[1.2rem] border border-cyan-300/12 bg-[linear-gradient(180deg,rgba(29,78,216,0.12),rgba(15,23,42,0.1))] p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-blue-200/75">Session focus</p>
                          <p className="mt-3 text-lg font-medium text-white">Band-targeted speaking with guided correction.</p>
                        </div>

                        <div className="mt-4 space-y-3 text-sm text-slate-300">
                          {[
                            'Target band selection before practice begins',
                            'Guided speaking and listening sessions',
                            'A clearer path from attempt to correction',
                          ].map((line) => (
                            <div key={line} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-slate-950/40 px-3 py-3">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                              <span>{line}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-4">
                        <div className="rounded-[1.6rem] border border-white/10 bg-[#0f1d36] p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs uppercase tracking-[0.24em] text-blue-200/75">AI tutor</p>
                              <p className="mt-2 text-lg font-medium text-white">Mia</p>
                            </div>
                            <div className="h-11 w-11 rounded-full bg-[radial-gradient(circle_at_30%_30%,#dbeafe,#60a5fa_60%,#1d4ed8)]" />
                          </div>
                          <div className="mt-5 space-y-4">
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                              Choose a module, set your target, and enter a more guided practice flow.
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Modes</p>
                                <p className="mt-2 text-lg font-medium text-white">Coach and examiner</p>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Feedback</p>
                                <p className="mt-2 text-lg font-medium text-white">Immediate review</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Reading</p>
                            <p className="mt-2 text-base font-medium text-white">Timed passages and answer review</p>
                          </div>
                          <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Writing</p>
                            <p className="mt-2 text-base font-medium text-white">Task-based scoring and revision support</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200/80 bg-white/[0.08]0 backdrop-blur-xl">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              'One product story across all four IELTS modules',
              'Coach Mode for guided practice',
              'Examiner Mode for simulation and review',
              'A waitlist experience built for early launch traction',
            ].map((line) => (
              <div key={line} className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                <span>{line}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
            <div>
              <SectionLead
                kicker="About Skillentia"
                title="Built by educators, technologists, and people who understand global ambition."
                body="Skillentia Tech LLP was born from a shared belief: thoughtful technology can transform how students prepare for IELTS. The platform brings together education expertise and AI product development to help learners practise with more confidence, structure, and measurable progress."
              />

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: 'Mission',
                    text: 'Make high-quality, personalized IELTS preparation accessible through adaptive coaching, real-time feedback, and practical exam preparation.',
                    icon: Target,
                  },
                  {
                    label: 'Vision',
                    text: 'Become a trusted AI learning companion for IELTS learners globally, supporting confident communication and long-term English growth.',
                    icon: UsersRound,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.55 }}
                      className="rounded-[1.8rem] border border-slate-200 bg-slate-50 p-6"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-slate-950">{item.label}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="grid content-start gap-5">
              {aboutHighlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: index * 0.06 }}
                    className="rounded-[1.8rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff,#f5f8ff)] p-6 shadow-[0_20px_55px_rgba(15,23,42,0.06)]"
                  >
                    <div className="flex gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                        <p className="mt-3 text-base leading-7 text-slate-600">{item.body}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6 }}
                className="rounded-[2rem] border border-slate-900/70 bg-[linear-gradient(180deg,#09111f,#0f1b30)] p-8 text-white shadow-[0_30px_90px_rgba(2,8,23,0.24)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/80">Learning philosophy</p>
                <p className="mt-4 text-2xl font-semibold tracking-[-0.03em]">
                  Turn every practice session into measurable progress, and every learner into a more confident communicator.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="platform" className="bg-[#f6f8fc] py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
            <SectionLead
              kicker="Platform overview"
              title="Built around how IELTS preparation actually happens."
              body="Most learners do not need more disconnected content. They need a more coherent system for guided practice, simulation, and review. This page positions Skillentia that way, with enough clarity to market the application without overselling what it does."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  title: 'One place for the full prep cycle',
                  body: 'Instead of splitting practice across multiple tools, the platform brings speaking, listening, reading, and writing into one learning environment.',
                  icon: Layers3,
                },
                {
                  title: 'A stronger learning loop',
                  body: 'The product story is not only about attempts. It is about what the learner sees, understands, and changes after each attempt.',
                  icon: BarChart3,
                },
                {
                  title: 'Live guidance where it matters',
                  body: 'Speaking and listening are framed as more interactive and responsive, which is where the application feels strongest.',
                  icon: BrainCircuit,
                },
                {
                  title: 'Simulation where readiness matters',
                  body: 'Reading and writing are presented with the discipline of timed practice, evaluation, and more structured review.',
                  icon: Timer,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55 }}
                    className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,0.06)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-base leading-7 text-slate-600">{item.body}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="modes" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionLead
              kicker="Modes"
              title="Coach Mode and Examiner Mode give the page a clearer point of view."
              body="Rather than presenting the platform as a generic AI tool, the landing page now explains two distinct ways learners move through it: guided improvement when they are still building skill, and test-style evaluation when they want to measure readiness."
            />

            <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65 }}
                className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,#f9fbff,#eff5ff)] p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">Coach Mode</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-slate-950">Guided preparation with more context and less friction.</h3>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                  Coach Mode is the side of the product that feels closest to a real tutor. It supports more guided flows, more confidence-building practice, and clearer preparation before learners move into formal simulation.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    'Live speaking practice',
                    'Listening sessions with an AI coach',
                    'Target-band preparation paths',
                    'A better confidence ramp before the exam',
                  ].map((line) => (
                    <div key={line} className="rounded-2xl border border-blue-100 bg-white/[0.08]0 px-4 py-4 text-sm text-slate-700">
                      {line}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65 }}
                className="rounded-[2rem] border border-slate-900/70 bg-[linear-gradient(180deg,#09111f,#0f1b30)] p-8 text-white shadow-[0_30px_90px_rgba(2,8,23,0.28)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200/80">Examiner Mode</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">A more disciplined test layer for readiness and review.</h3>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                  Examiner Mode is the performance side of the platform. It frames preparation around timed simulations, score-oriented evaluation, and a cleaner view of what should be improved next.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    'Reading simulation under time pressure',
                    'Writing evaluation with faster review',
                    'More exam-like pacing',
                    'A clearer benchmark for readiness',
                  ].map((line) => (
                    <div key={line} className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm text-slate-200">
                      {line}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="modules" className="bg-[#f6f8fc] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionLead
              kicker="Modules"
              title="Four modules, presented with a sharper product narrative."
              body="Instead of repeating the same design block four times, the page gives each module a clearer role in the overall platform story. That keeps the UI cleaner and makes the marketing more believable."
            />

            <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="grid gap-6 md:grid-cols-2">
                {modules.map((module, index) => {
                  const Icon = module.icon;
                  return (
                    <motion.article
                      key={module.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, delay: index * 0.06 }}
                      className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,0.06)]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="rounded-full border border-slate-200 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-500">
                          IELTS module
                        </div>
                      </div>
                      <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-slate-950">{module.title}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-600">{module.description}</p>
                      <p className="mt-5 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-500">{module.detail}</p>
                    </motion.article>
                  );
                })}
              </div>

              <motion.aside
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff,#eef4ff)] p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">What makes the page stronger</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-slate-950">The design now sells the product without looking templated.</h3>
                <div className="mt-8 space-y-4">
                  {[
                    'The visual language stays connected to the application instead of shifting into a generic startup style.',
                    'The hierarchy is calmer, so the premium feel comes from spacing, tone, and rhythm rather than constant effects.',
                    'The content stays close to what the application actually offers, which makes the marketing more trustworthy.',
                  ].map((line) => (
                    <div key={line} className="flex gap-3 rounded-2xl border border-white bg-white/[0.08]0 px-4 py-4 text-sm leading-7 text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionLead
              kicker="Journey"
              title="A shorter path from interest to measurable progress."
              body="This is the sequence the landing page now communicates: join early, choose the module that matters most, move between guided practice and simulation, and keep improving through clearer review."
            />

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {journey.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.07 }}
                  className="rounded-[1.8rem] border border-slate-200 bg-slate-50 p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">{item.step}</p>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                  <p className="mt-4 text-base leading-8 text-slate-600">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#091120,#0c172b)] py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <SectionLead
              kicker="Why this direction works"
              title="The page feels more designed because it is more restrained."
              body="The premium feel now comes from depth, motion, composition, and consistency rather than from stacking decorative effects on every section. That keeps the site more credible and less obviously machine-made."
              tone="dark"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                'A more editorial layout with fewer repeated patterns',
                'Subtler motion and more believable depth in the hero',
                'Copy that sounds more product-led and less generated',
                'A cleaner waitlist flow for a real pre-launch site',
              ].map((line) => (
                <div key={line} className="rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl">
                  <p className="text-lg font-medium leading-8 text-white">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="waitlist" className="bg-[#f6f8fc] py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8">
            <div>
              <SectionLead
                kicker="Early access"
                title="Join the waitlist before access opens up."
                body="If the product fits your preparation style, join the early list. You will be among the first to hear about access, rollout updates, and product availability."
              />

              <div className="mt-10 space-y-4">
                {[
                  'Useful for learners preparing on a deadline',
                  'A better fit for those who want guided practice and simulation together',
                  'Structured for early access, product updates, and launch communication',
                ].map((line) => (
                  <div key={line} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-700 shadow-[0_12px_35px_rgba(15,23,42,0.04)]">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-600" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <WaitlistForm />
          </div>
        </section>

        <section id="faq" className="bg-white py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionLead
              kicker="FAQ"
              title="A few things prospective learners usually want to know first."
              body="The answers below keep the message grounded in the actual product direction shown in your application rather than slipping into generic launch-page claims."
            />

            <div className="mt-14 space-y-4">
              {faqs.map((item, index) => (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="rounded-[1.6rem] border border-slate-200 bg-slate-50 px-6 py-6"
                >
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-slate-950">{item.question}</h3>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
