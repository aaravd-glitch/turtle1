import { Compass, Hammer, Lightbulb, Footprints, Waves } from 'lucide-react';

const pillars = [
  { icon: Compass, label: 'Explore' },
  { icon: Lightbulb, label: 'Ideas' },
  { icon: Hammer, label: 'Create' },
  { icon: Footprints, label: 'Small Steps' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-night-800 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-turtle-500/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-tide-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6">
        <p className="font-heading text-sm uppercase tracking-[0.3em] text-turtle-400">
          About Us
        </p>
        <h2 className="mt-4 font-heading text-3xl sm:text-5xl font-bold text-white leading-tight text-balance">
          Making an impact, one small step at a time
        </h2>

        <div className="mt-8 space-y-6 text-lg text-slate-300 leading-relaxed">
          <p>
            The T.U.R.T.L.E. is about making an impact — not necessarily some
            "change the world" type of impact. We believe even the smallest of
            things count.
          </p>
          <p>
            Through The T.U.R.T.L.E., we want to help people{' '}
            <span className="text-turtle-300 font-semibold">explore themselves</span>{' '}
            and their ideas, get out of their comfort zone, and try things they
            normally wouldn't. The main idea of The T.U.R.T.L.E. is exploring,
            creating, learning and actually{' '}
            <span className="text-turtle-300 font-semibold">doing things</span>{' '}
            while taking small steps towards making things better — and
            transforming and evolving ourselves along the way.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {pillars.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-5 py-2.5 text-sm text-slate-200 hover:bg-white/10 hover:border-turtle-400/40 transition-colors"
            >
              <Icon size={18} className="text-turtle-400" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-tide-400/20 bg-tide-900/20 p-8 text-center">
          <Waves size={28} className="mx-auto text-tide-400" />
          <p className="mt-4 font-heading text-xl sm:text-2xl text-white leading-snug">
            "Together we can change{' '}
            <span className="text-tide-300">'one ripple into a tide'</span> and
            create an impact that matters."
          </p>
        </div>
      </div>
    </section>
  );
}
