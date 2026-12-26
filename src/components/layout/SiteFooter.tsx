import Link from "next/link";
import { SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="relative mt-20 border-t border-line/80 bg-[#050c17]/95">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-cyan/40 to-transparent" />
      <div className="qca-shell py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="group flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo.png"
                alt="Quantum Cyber Academy Brand Logo"
                className="h-11 w-11 object-contain drop-shadow-[0_0_14px_rgba(50,214,255,0.4)] transition duration-300 group-hover:scale-105"
              />
              <div>
                <p className="font-display text-sm font-extrabold tracking-wider text-ink">
                  QUANTUM <span className="text-quantum-cyan">CYBER</span> ACADEMY
                </p>
                <p className="text-[11px] text-ink-muted">{SITE.tagline}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              An international digital academy connecting Artificial Intelligence, Software Engineering,
              Mathematics, Science and Rational Inquiry — taught by practitioners who believe in learning
              by understanding and building.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-navy-850/90 px-3 py-1 text-[11px] text-ink-secondary">
              {SITE.relationship}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">
              Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li><Link href="/subjects/intelligence-technology" className="hover:text-quantum-cyan">Intelligence &amp; Technology</Link></li>
              <li><Link href="/subjects/science-mathematics" className="hover:text-quantum-cyan">Science &amp; Mathematics</Link></li>
              <li><Link href="/subjects/consciousness-philosophy" className="hover:text-quantum-cyan">Consciousness &amp; Philosophy</Link></li>
              <li><Link href="/courses" className="hover:text-quantum-cyan">All Courses &amp; Paths</Link></li>
              <li><Link href="/live-tuition" className="hover:text-quantum-cyan">Live 1:1 &amp; Group Tuition</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">
              Academy
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li><Link href="/mentors" className="hover:text-quantum-cyan">Our Mentors</Link></li>
              <li><Link href="/about" className="hover:text-quantum-cyan">Teaching Philosophy</Link></li>
              <li><Link href="/student-projects" className="hover:text-quantum-cyan">Student Work &amp; Stories</Link></li>
              <li><Link href="/resources" className="hover:text-quantum-cyan">Learning Resources</Link></li>
              <li><Link href="/diagnostic" className="hover:text-quantum-cyan">Free Diagnostic Quiz</Link></li>
              <li><Link href="/labs" className="hover:text-quantum-cyan">Interactive STEM Labs</Link></li>
              <li><Link href="/quantum-lab" className="hover:text-quantum-cyan">Quantum Simulator (QC01)</Link></li>
              <li><Link href="/mock-exams" className="hover:text-quantum-cyan">Mock Exams &amp; Boards</Link></li>
              <li><Link href="/review" className="hover:text-quantum-cyan">Spaced Repetition</Link></li>
              <li><Link href="/today" className="hover:text-quantum-cyan">Today Cockpit</Link></li>
              <li><Link href="/practice" className="hover:text-quantum-cyan">Adaptive Practice</Link></li>
              <li><Link href="/tutor/apply" className="hover:text-quantum-cyan">Apply to Teach</Link></li>
              <li><Link href="/b2b" className="hover:text-quantum-cyan">Schools &amp; Corporate B2B</Link></li>
              <li><Link href="/plans" className="hover:text-quantum-cyan">Plans &amp; Gift Cards</Link></li>
              <li><Link href="/pricing" className="hover:text-quantum-cyan">Pricing (GBP/USD/AUD/INR)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">
              Markets &amp; Trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li><Link href="/markets/uk-gcse-mathematics" className="hover:text-quantum-cyan">UK · GCSE &amp; A-Level</Link></li>
              <li><Link href="/markets/us-ap-mathematics" className="hover:text-quantum-cyan">USA · AP &amp; College</Link></li>
              <li><Link href="/markets/au-hsc-mathematics" className="hover:text-quantum-cyan">Australia · HSC / ATAR</Link></li>
              <li><Link href="/contact" className="hover:text-quantum-cyan">Contact &amp; Enquiries</Link></li>
              <li><Link href="/parent" className="hover:text-quantum-cyan">Parent / Guardian Portal</Link></li>
              <li><Link href="/safeguarding" className="hover:text-quantum-cyan">Safeguarding &amp; Minors</Link></li>
              <li><Link href="/accommodations" className="hover:text-quantum-cyan">Accommodations</Link></li>
              <li><Link href="/accessibility" className="hover:text-quantum-cyan">Accessibility (WCAG 2.2)</Link></li>
              <li><Link href="/outcomes" className="hover:text-quantum-cyan">Honest Outcomes</Link></li>
              <li><Link href="/status" className="hover:text-quantum-cyan">System Status</Link></li>
              <li><Link href="/privacy" className="hover:text-quantum-cyan">Privacy &amp; Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="qca-divider my-8" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-ink-faint sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Operated by {SITE.operator}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/safeguarding" className="hover:text-ink-secondary">Safeguarding</Link>
            <Link href="/privacy" className="hover:text-ink-secondary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ink-secondary">Terms of Use</Link>
            <Link href="/contact" className="hover:text-ink-secondary">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
