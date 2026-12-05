import { ArrowDown, Waves } from 'lucide-react';
import Logo from './Logo';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* layered gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-800 to-turtle-900/60" />

      {/* ripples */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] opacity-40 pointer-events-none">
        <Waves className="absolute inset-x-0 bottom-8 mx-auto w-full h-auto text-tide-500 animate-ripple" />
        <Waves className="absolute inset-x-0 bottom-4 mx-auto w-full h-auto text-tide-400 animate-ripple [animation-delay:1s]" />
        <Waves className="absolute inset-x-0 bottom-0 mx-auto w-full h-auto text-tide-300 animate-ripple [animation-delay:2s]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <div className="flex justify-center mb-8 animate-float-slow">
          <Logo size={120} />
        </div>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-balance">
          The T.U.R.T.L.E.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-slate-300 font-body leading-relaxed text-balance">
          Small steps. Real impact. One ripple into a tide.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#join"
            className="inline-flex items-center gap-2 rounded-full bg-turtle-500 px-8 py-3 font-heading font-semibold text-night-900 hover:bg-turtle-400 hover:scale-105 transition-all shadow-lg shadow-turtle-500/25"
          >
            Be an Active Member
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 font-heading font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Our Story
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown className="animate-bounce" size={24} />
      </a>
    </section>
  );
}
