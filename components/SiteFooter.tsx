export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-400">Skillentia</p>
          <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-slate-950">AI Tutor</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
            A standalone waitlist site for an IELTS preparation product built around coaching, simulation, and faster feedback across speaking, listening, reading, and writing.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          <p>Early access landing page for launch and waitlist capture.</p>
          <p className="mt-2">Copyright @2026 Skillentia Tech LLP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
