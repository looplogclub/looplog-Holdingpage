'use client'

import { FormEvent, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [email, setEmail] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setMessage('')

    const { error } = await supabase.from('beta_waitlist').insert({
      name: email,
      email,
      status: 'pending',
    })

    if (error) {
      console.error(error)

      if (error.code === '23505') {
        setMessage("You're already on the list. Check your inbox and junk folder for an email from LoopLog.")
      } else {
        setMessage('Something went wrong. Please try again.')
      }

      setSaving(false)
      return
    }

    setEmail('')
setMessage(
  "🎉 Welcome aboard! We've just emailed you what happens next. If you can't see it, check your junk folder."
)
    setSaving(false)
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section
        className="relative min-h-[100svh] overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/stardust-hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/10" />

        <header className="relative z-10 flex items-center justify-between gap-3 px-4 py-5 sm:px-10 lg:px-16">
          <div className="text-sm font-black tracking-[0.25em] text-white sm:tracking-[0.35em]">
            LOOPLOG
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="https://app.looplog.club/login"
              className="whitespace-nowrap rounded-full border border-white/25 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-white/10 sm:px-5"
            >
              Log in
            </a>
            <a
              href="#join"
              className="whitespace-nowrap rounded-full border border-amber-300/30 bg-amber-400 px-3.5 py-2 text-sm font-bold text-black transition hover:bg-amber-300 sm:px-5"
            >
              Join the beta
            </a>
          </div>
        </header>

        <div className="relative z-10 flex min-h-[calc(100svh-84px)] items-center px-6 sm:px-10 lg:px-16">
          <div className="grid w-full max-w-7xl gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                The digital passport for theme park fans
              </p>

              <h1 className="max-w-4xl text-6xl font-black leading-[0.88] tracking-tight sm:text-7xl lg:text-[6rem]">
                Track your entire
                <br />
                theme park journey.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Log coasters, dark rides, water rides, shows and more. Build
                your digital passport, unlock achievements, and share your
                adventures with theme park fans around the world.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold text-white/80">
                {[
                  '🎢 Coasters',
                  '🏰 Dark rides',
                  '🌊 Water rides',
                  '🎡 Flat rides',
                  '🚂 Transport',
                  '🎭 Shows',
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/10 px-5 py-3 backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <form
              id="join"
              onSubmit={handleSubmit}
              className="max-w-md rounded-[32px] border border-white/10 bg-black/65 p-8 shadow-2xl shadow-amber-950/20 backdrop-blur-md"
            >
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
                Beta access
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Be one of the first riders in.
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/60">
                Join the list and we’ll email your invite as soon as there’s a
                space.
              </p>

              <input
                type="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-6 w-full rounded-full border border-white/15 bg-white/10 px-5 py-4 text-white placeholder:text-white/50 outline-none transition focus:border-amber-300"
              />

              <button
                type="submit"
                disabled={saving}
                className="mt-3 w-full rounded-full bg-amber-400 px-6 py-5 font-bold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Joining...' : 'Join the Beta'}
              </button>

              {message && (
                <p className="mt-4 text-center text-sm text-amber-200">
                  {message}
                </p>
              )}

              <p className="mt-4 text-center text-xs text-white/50">
                Early access. No spam. Built for theme park fans.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
          {[
            [
              'Log everything',
              'Track coasters, dark rides, water rides, shows, transport rides and more.',
            ],
            [
              'Build your passport',
              'Turn every park visit into stamps, stats, badges and memories.',
            ],
            [
              'Share your journey',
              'Create a public profile and compare adventures with theme park fans worldwide.',
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur"
            >
              <h2 className="text-2xl font-bold text-amber-300">{title}</h2>
              <p className="mt-3 leading-7 text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}