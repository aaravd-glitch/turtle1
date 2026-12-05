import { CalendarCheck, ExternalLink, Images } from 'lucide-react';

const DRIVE_URL =
  'https://drive.google.com/drive/folders/1nVwOpcrfTHfKNjr7OxLoYkcNN8E0DX6T?usp=sharing';

const PHOTOS = [
  {
    src: '/event-group.jpg',
    alt: 'The T.U.R.T.L.E. community holding up their ideas in the park',
    label: 'Together in the park',
    featured: true,
  },
  {
    src: '/WhatsApp_Image_2026-12-01_at_9.05.04_PM_(1).jpeg',
    alt: 'Community members creating together on the grass',
    label: 'Making space for ideas',
    featured: false,
  },
  {
    src: '/WhatsApp_Image_2026-12-01_at_9.05.04_PM.jpeg',
    alt: 'Community members sharing drawings and ideas outdoors',
    label: 'Exploring together',
    featured: false,
  },
  {
    src: '/WhatsApp_Image_2026-12-01_at_9.05.07_PM.jpeg',
    alt: 'Community members sitting together during the event',
    label: 'Small steps, shared',
    featured: false,
  },
];

export default function Events() {
  return (
    <section id="events" className="relative py-24 sm:py-32 bg-night-900 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-tide-500/10 blur-3xl rounded-full" />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-tide-400">
            Events
          </p>
          <h2 className="mt-4 font-heading text-3xl sm:text-5xl font-bold text-white text-balance">
            What we've been up to
          </h2>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We constantly update this space with what's happening in the
            community — new events, recaps and moments worth remembering.
          </p>
        </div>

        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-turtle-500/15 border border-turtle-400/30 px-4 py-1.5 text-xs font-heading font-semibold uppercase tracking-wider text-turtle-300">
                <CalendarCheck size={14} />
                Completed
              </span>
              <h3 className="font-heading text-2xl font-semibold text-white">
                Our First Event
              </h3>
            </div>
            <a
              href={DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-tide-300 hover:text-tide-200 transition-colors"
            >
              <Images size={16} />
              View full photo album on Drive
              <ExternalLink size={14} />
            </a>
          </div>

          <p className="mt-4 text-slate-300 max-w-2xl">
            We successfully pulled off our very first T.U.R.T.L.E. event — a
            room full of new faces, honest conversations and small first steps.
            Here are a few moments from the day.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-black/20 ${
                  photo.featured ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-900/90 via-night-900/35 to-transparent px-5 pb-5 pt-12 font-heading text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-10 text-center">
          <p className="font-heading text-lg text-slate-200">
            More events coming soon
          </p>
          <p className="mt-2 text-sm text-slate-400">
            New events are announced here as they happen — sign up below to get
            notified.
          </p>
        </div>
      </div>
    </section>
  );
}
