'use client'

import { useState } from 'react'

const waitlist: string[] = []

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    waitlist.push(trimmed)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="text-[#1a1a1a] text-lg tracking-wide">
        you&rsquo;re on the list. we&rsquo;ll be in touch.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 px-5 py-3.5 bg-white border border-[#1a1a1a]/10 rounded-full text-[#1a1a1a] placeholder-[#1a1a1a]/30 text-sm tracking-wide focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-colors"
      />
      <button
        type="submit"
        className="px-7 py-3.5 bg-sage text-white text-sm font-medium tracking-widest uppercase rounded-full hover:bg-[#7a9e7a] transition-colors cursor-pointer whitespace-nowrap"
      >
        Join the waitlist
      </button>
    </form>
  )
}
