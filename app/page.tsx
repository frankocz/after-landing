import Image from 'next/image'
import FadeIn from './components/FadeIn'
import WaitlistForm from './components/WaitlistForm'

const ingredients = [
  {
    name: 'B12',
    description: 'kills the brain fog. gets you thinking straight.',
  },
  {
    name: 'Caffeine',
    description: 'gentle alertness. no crash.',
  },
  {
    name: 'Ginger',
    description: 'settles the stomach. fast.',
  },
  {
    name: 'Peppermint',
    description: "clears your head. you'll feel it immediately.",
  },
]

const steps = [
  {
    number: '01',
    heading: 'pop it.',
    body: 'place the pouch in your upper lip.',
  },
  {
    number: '02',
    heading: 'wait.',
    body: 'give it 10–15 minutes.',
  },
  {
    number: '03',
    heading: 'back online.',
    body: 'functional enough to make good decisions again.',
  },
]

export default function Home() {
  return (
    <main className="font-sans">

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        style={{
          position: 'relative',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Full-bleed background image */}
        <Image
          src="/hero.png"
          alt="AFTER oral pouch tin floating"
          width={5504}
          height={3072}
          priority
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
        />

        {/* Top nav — AFTER wordmark centered */}
        <div
          style={{
            position: 'absolute',
            top: '32px',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: '11px',
              letterSpacing: '0.5em',
              textTransform: 'uppercase',
              color: '#1a1a1a',
              fontWeight: 500,
            }}
          >
            AFTER
          </span>
        </div>

        {/* Left — tagline */}
        <div
          style={{
            position: 'absolute',
            left: '6%',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
          }}
        >
          <p
            className="hero-tagline"
            style={{
              fontSize: '52px',
              fontWeight: 200,
              letterSpacing: '0.08em',
              color: '#1a1a1a',
              lineHeight: 1.1,
              margin: 0,
              cursor: 'default',
              transition: 'transform 0.4s ease',
            }}
          >
            back to life.
          </p>
        </div>

        {/* Right — CTA */}
        <div
          style={{
            position: 'absolute',
            right: '6%',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <a
            href="/waitlist"
            className="hero-cta"
            style={{
              display: 'inline-block',
              padding: '14px 28px',
              background: '#1a1a1a',
              color: '#fff',
              fontSize: '13px',
              fontWeight: 400,
              letterSpacing: '0.06em',
              borderRadius: '9999px',
              textDecoration: 'none',
              transition: 'transform 0.4s ease',
              whiteSpace: 'nowrap',
            }}
          >
            Join the waitlist
          </a>
          <span
            style={{
              fontSize: '12px',
              letterSpacing: '0.12em',
              color: '#888',
              textTransform: 'lowercase',
            }}
          >
            2,000+ already waiting
          </span>
        </div>
      </section>

      {/* ── PRODUCT ───────────────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] uppercase mb-16 text-center text-[#1a1a1a]">
              What&rsquo;s inside.
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ingredients.map((item, i) => (
              <FadeIn key={item.name} delay={i * 100}>
                <div className="bg-white rounded-2xl p-8 flex flex-col gap-4 h-full border border-[#1a1a1a]/5">
                  <span className="text-2xl font-semibold tracking-[0.08em] text-[#1a1a1a]">
                    {item.name}
                  </span>
                  <p className="text-sm text-[#1a1a1a]/55 leading-relaxed tracking-wide font-light">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] uppercase mb-16 text-center text-[#1a1a1a]">
              Three steps.
            </h2>
          </FadeIn>
          <div className="flex flex-col md:flex-row gap-0 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a]/8">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 120} className="flex-1">
                <div className="flex flex-col gap-4 px-0 md:px-10 py-10 md:py-0 first:pl-0 last:pr-0">
                  <span className="text-xs tracking-[0.3em] uppercase text-sage font-medium">
                    {step.number}
                  </span>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-[0.06em] text-[#1a1a1a]">
                    {step.heading}
                  </h3>
                  <p className="text-sm text-[#1a1a1a]/50 leading-relaxed tracking-wide font-light">
                    {step.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ──────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-sage">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <p className="text-3xl md:text-4xl font-semibold tracking-[0.06em] text-white mb-4">
            2,000+ people already waiting.
          </p>
          <p className="text-white/70 tracking-widest text-sm uppercase font-light">
            be first when we launch.
          </p>
        </FadeIn>
      </section>

      {/* ── WAITLIST ──────────────────────────────────────────────────── */}
      <section id="waitlist" className="py-28 px-6 bg-offwhite">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center gap-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] uppercase text-[#1a1a1a]">
              Get early access.
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-[#1a1a1a]/50 tracking-wide text-sm font-light">
              join 2,000+ people waiting for AFTER.
            </p>
          </FadeIn>
          <FadeIn delay={200} className="w-full flex justify-center">
            <WaitlistForm />
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="py-12 px-6 bg-white border-t border-[#1a1a1a]/5">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 text-center">
          <span className="text-lg font-semibold tracking-[0.2em] uppercase text-[#1a1a1a]">
            AFTER
          </span>
          <p className="text-xs text-[#1a1a1a]/35 tracking-wide">
            &copy; 2025 AFTER. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  )
}
