import { ArrowUpRight, Users } from 'lucide-react';

const FORM_URL = 'https://forms.gle/oEESAbgV5xP1rbwCA';

export default function Join() {
  return (
    <section id="join" className="relative py-24 sm:py-32 bg-gradient-to-b from-night-800 to-turtle-900/40">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Users size={36} className="mx-auto text-turtle-400" />
        <h2 className="mt-6 font-heading text-3xl sm:text-5xl font-bold text-white text-balance">
          Be an Active Member
        </h2>
        <p className="mt-6 text-lg text-slate-300 leading-relaxed">
          The T.U.R.T.L.E. isn't something you watch from the sidelines — it's
          something you do. As an active member you'll be part of a group that
          shows up, tries new things, shares ideas openly, and takes small steps
          together. Whether you want to lead an event, learn a skill, or simply
          push yourself out of your comfort zone, there's a place for you here.
        </p>
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-turtle-500 px-10 py-4 font-heading font-semibold text-night-900 hover:bg-turtle-400 hover:scale-105 transition-all shadow-xl shadow-turtle-500/25"
        >
          Become a Member
          <ArrowUpRight size={20} />
        </a>
        <p className="mt-4 text-sm text-slate-400">
          Takes less than a minute — just fill out the short form.
        </p>
      </div>
    </section>
  );
}
