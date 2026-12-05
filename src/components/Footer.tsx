import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-night-900 border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Logo size={30} />
          <span className="font-heading tracking-widest text-xs text-slate-400 uppercase">
            The&nbsp;T.U.R.T.L.E.
          </span>
        </div>

        <nav className="flex items-center gap-6">
          {[
            { label: 'About', href: '#about' },
            { label: 'Events', href: '#events' },
            { label: 'Join Us', href: '#join' },
            { label: 'Get Notified', href: '#notify' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs text-slate-400 hover:text-turtle-300 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-slate-500">
          One ripple into a tide.
        </p>
      </div>
    </footer>
  );
}
