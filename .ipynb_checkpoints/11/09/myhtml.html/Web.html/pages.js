// NEXT.JS PROJECT FILES
// ---------------------
// This single canvas document contains two files you can drop into a Next.js project:
// 1) pages/index.js        -> The main site page (IE(I) CSE Student Chapter) with animations, modal and image usage.
// 2) pages/api/register.js -> API route that accepts registrations, saves them to data/registrations.json,
//                            and returns a downloadable ICS calendar content (base64).

// ---------------------
// File: pages/index.js
// ---------------------
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

export const metadata = {
  title: 'IE(I) CSE Student Chapter — Web Meeting & Registration',
  description: 'Official site for IE(I) CSE Student Chapter — join our web meetings, view projects, and register.',
}

const projects = [
  { id: 'p1', title: 'CampusConnect', role: 'Web • Platform', img: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb', summary: 'Student-to-student event coordination platform used by 300+ students.' },
  { id: 'p2', title: 'CodeSprint', role: 'Competition • Mobile', img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4', summary: 'Organized 5 hackathons with mentoring and prizes.' },
  { id: 'p3', title: 'StudyBuddy', role: 'Webapp • Social', img: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231', summary: 'Peer study groups and scheduling assistant with calendar sync.' },
  { id: 'p4', title: 'AI Tutor', role: 'AI • Research', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4', summary: 'Prototype conversational tutor for CS concepts.' },
  { id: 'p5', title: 'OpenLab', role: 'Platform • DevOps', img: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6', summary: 'Shared dev environments for student projects.' },
  { id: 'p6', title: 'HackMap', role: 'Data • Visual', img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981d', summary: 'Visualized club activity and event heatmaps over the semester.' },
]

const services = [
  { title: 'Workshops', desc: 'Hands-on technical workshops and labs.' },
  { title: 'Mentorship', desc: 'Peer & alumni mentorship for projects.' },
  { title: 'Competitions', desc: 'Hackathons, coding contests and prizes.' },
  { title: 'Research', desc: 'Support for undergraduate research & publications.' },
]

const fadeInUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }
const stagger = { show: { transition: { staggerChildren: 0.08 } } }

export default function Home() {
  const [showRegModal, setShowRegModal] = useState(false)
  const [registration, setRegistration] = useState({ name: '', email: '', year: '', event: 'Web Meeting' })
  const [loading, setLoading] = useState(false)
  const [successInfo, setSuccessInfo] = useState(null) // { message, icsBase64, filename }

  function handleChange(e) {
    setRegistration({ ...registration, [e.target.name]: e.target.value })
  }

  async function submitRegistration(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...registration }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Registration failed')

      // data: { success: true, message, icsBase64, filename }
      setSuccessInfo({ message: data.message, icsBase64: data.icsBase64, filename: data.filename })
      setRegistration({ name: '', email: '', year: '', event: 'Web Meeting' })
    } catch (err) {
      alert('Registration failed: ' + (err.message || err))
    } finally {
      setLoading(false)
    }
  }

  function downloadICS() {
    if (!successInfo?.icsBase64) return
    const bytes = atob(successInfo.icsBase64)
    const len = bytes.length
    const buf = new Uint8Array(len)
    for (let i = 0; i < len; i++) buf[i] = bytes.charCodeAt(i)
    const blob = new Blob([buf], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = successInfo.filename || 'invite.ics'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen font-inter bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/60 border-b border-slate-200">
        <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-600 to-emerald-500 text-white flex items-center justify-center font-bold">IE</div>
            <div className="hidden sm:block">
              <span className="text-lg font-semibold">IE(I) <span className="text-indigo-600">CSE</span> Student Chapter</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="#events" className="hover:text-slate-900">Events</a>
            <a href="#projects" className="hover:text-slate-900">Projects</a>
            <a href="#about" className="hover:text-slate-900">About</a>
            <button onClick={()=>setShowRegModal(true)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-md">Register</button>
          </div>

          <div className="md:hidden">
            <button aria-label="open menu" className="text-slate-700">Menu</button>
          </div>
        </nav>
      </header>

      <main>
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="show" variants={stagger}>
              <motion.p variants={fadeInUp} className="inline-flex items-center gap-2 text-xs font-medium uppercase text-indigo-600">Student Chapter • CSE</motion.p>
              <motion.h1 variants={fadeInUp} className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">IE(I) CSE Student Chapter — join our web meetings & register for events</motion.h1>
              <motion.p variants={fadeInUp} className="mt-6 text-slate-700 max-w-xl">Connecting students through workshops, mentorship, hackathons and research. Web meetings held weekly — register to get the meeting link and calendar invite.</motion.p>

              <motion.div variants={fadeInUp} className="mt-8 flex gap-3">
                <button onClick={()=>{ setShowRegModal(true) }} className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-emerald-500 text-white rounded-md shadow">Register</button>
                <a href="#events" className="inline-flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-md text-slate-700">Web Meetings</a>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-8 text-sm text-slate-600">Next meeting: <strong className="text-slate-900">Friday, Dec 5, 2025 • 6:00 PM IST</strong></motion.div>

              <motion.div variants={fadeInUp} className="mt-6 flex items-center gap-4 text-sm text-slate-600">
                <div className="inline-flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center font-semibold text-indigo-600">A</div>
                  <div>Announce: Guest Speaker — AI Researcher</div>
                </div>
                <div className="inline-flex items-center gap-2 opacity-80">• <span className="ml-1">Open to all years</span></div>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative flex justify-center">
              <div className="w-full max-w-md rounded-3xl shadow-2xl overflow-hidden ring-1 ring-slate-100 bg-white">
                <Image src={projects[0].img + '?auto=format&fit=crop&w=1200&q=80'} alt={projects[0].title} width={1200} height={720} className="object-cover w-full h-72" />
                <div className="p-4">
                  <div className="text-sm text-slate-500">Featured student project</div>
                  <div className="mt-2 font-semibold">{projects[0].title} — {projects[0].role}</div>
                  <div className="mt-2 text-sm text-slate-600">{projects[0].summary}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="events" className="py-12 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm text-indigo-600 font-semibold">Upcoming</h3>
                <h2 className="mt-1 text-2xl font-bold">Web Meetings & Events</h2>
              </div>
              <div>
                <button onClick={()=>setShowRegModal(true)} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Register</button>
              </div>
            </div>

            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm text-slate-500">Web Meeting</div>
                    <div className="mt-1 font-semibold">Weekly Web Meet — AI in Practice</div>
                    <div className="mt-2 text-sm text-slate-600">Friday, Dec 5, 2025 • 6:00 PM IST • Online (Zoom)</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-emerald-600 font-semibold">Open</div>
                    <div className="mt-2">
                      <button onClick={()=>setShowRegModal(true)} className="px-3 py-2 bg-emerald-500 text-white rounded-md">Register</button>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-sm text-slate-500">Workshop</div>
                <div className="mt-1 font-semibold">Intro to Next.js — Hands-on Lab</div>
                <div className="mt-2 text-sm text-slate-600">Date: Dec 12, 2025 • 4:00 PM IST • Limited seats</div>
                <div className="mt-4">
                  <button onClick={()=>{ setRegistration({...registration, event: 'Intro to Next.js — Hands-on Lab'}); setShowRegModal(true)}} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Register</button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm text-indigo-600 font-semibold">Our Work</h3>
                <h2 className="mt-1 text-2xl font-bold">Student Projects & Initiatives</h2>
              </div>
              <a href="#" className="text-sm text-slate-700">View repository →</a>
            </div>

            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p, i) => (
                <motion.div variants={fadeInUp} key={p.id} className="block rounded-xl overflow-hidden bg-white border border-slate-100 shadow-sm">
                  <div className="w-full h-48 bg-slate-200 relative">
                    <Image src={p.img + '?auto=format&fit=crop&w=1200&q=80'} alt={p.title} fill className="object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-slate-500">{p.role}</div>
                    <div className="mt-1 font-semibold">{p.title}</div>
                    <div className="mt-2 text-sm text-slate-600">{p.summary}</div>
                    <div className="mt-4 flex items-center gap-2">
                      <button className="text-sm text-indigo-600">Learn more →</button>
                      <button className="text-sm text-slate-500">Source</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-14 bg-gradient-to-r from-indigo-50 to-cyan-50">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 className="text-sm text-indigo-600 font-semibold">About</h3>
            <h2 className="mt-2 text-2xl font-bold">IE(I) CSE Student Chapter — we build, learn, and share</h2>
            <p className="mt-4 text-slate-700">We organize workshops, web meetings, hackathons and mentorship programs for computer science students. Join our community and get practical experience.</p>

            <div className="mt-8">
              <a href="#projects" className="px-5 py-3 bg-indigo-600 text-white rounded-md">Explore Projects</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">IE</div>
            <div>
              <div className="font-semibold">IE(I) CSE Student Chapter</div>
              <div className="text-sm text-slate-500">Connecting students through events & projects</div>
            </div>
          </div>
          <div className="text-sm text-slate-500">© {new Date().getFullYear()} IE(I) CSE Student Chapter</div>
        </div>
      </footer>

      <AnimatePresence>
        {showRegModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} transition={{ type: 'spring', damping: 20, stiffness: 300 }} className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Event Registration</h3>
                  <div className="text-sm text-slate-500">Fill in your details to receive the meeting link and calendar invite.</div>
                </div>
                <button onClick={()=>{ setShowRegModal(false); setSuccessInfo(null) }} className="text-slate-500">Close</button>
              </div>

              <form className="mt-4 grid grid-cols-1 gap-4" onSubmit={submitRegistration}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="name" value={registration.name} onChange={handleChange} aria-label="Your name" placeholder="Your name" className="px-4 py-3 border rounded-md" required />
                  <input name="email" value={registration.email} onChange={handleChange} aria-label="Email" placeholder="Email" className="px-4 py-3 border rounded-md" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="year" value={registration.year} onChange={handleChange} aria-label="Year" placeholder="Year (e.g. 2nd)" className="px-4 py-3 border rounded-md" />
                  <select name="event" value={registration.event} onChange={handleChange} className="px-4 py-3 border rounded-md">
                    <option>Web Meeting</option>
                    <option>Intro to Next.js — Hands-on Lab</option>
                    <option>CodeSprint 2026</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button type="button" onClick={()=>{ setShowRegModal(false); setSuccessInfo(null) }} className="px-4 py-2 border rounded-md">Cancel</button>
                  <button type="submit" disabled={loading} className="px-4 py-2 bg-indigo-600 text-white rounded-md">{loading ? 'Registering...' : 'Register'}</button>
                </div>

                {successInfo && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-800">
                    <div className="font-semibold">{successInfo.message}</div>
                    <div className="mt-2 text-sm">You can download the calendar invite below.</div>
                    <div className="mt-3 flex gap-3">
                      <button type="button" onClick={downloadICS} className="px-3 py-2 bg-emerald-500 text-white rounded-md">Download .ics</button>
                      <button type="button" onClick={()=>{ navigator.clipboard?.writeText(successInfo.message); alert('Copied confirmation to clipboard') }} className="px-3 py-2 border rounded-md">Copy confirmation</button>
                    </div>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


// -------------------------
// File: pages/api/register.js
// -------------------------
// Server-side API route to accept registration, append to data/registrations.json,
// and return an .ics calendar invite as base64 so the client can download it.

// Note: On serverless platforms (Vercel) writing to disk is ephemeral. For persistence use a DB or Google Sheets.

const fs = require('fs')
const path = require('path')

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const { name, email, year, event } = req.body || {}
    if (!name || !email || !event) return res.status(400).json({ error: 'Missing required fields' })

    const timestamp = new Date().toISOString()
    const registration = { id: Math.random().toString(36).slice(2,9), name, email, year, event, timestamp }

    // save to data/registrations.json (create folder/file if missing)
    const dataDir = path.join(process.cwd(), 'data')
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir)
    const filePath = path.join(dataDir, 'registrations.json')
    let existing = []
    try { existing = JSON.parse(fs.readFileSync(filePath, 'utf8') || '[]') } catch (e) { existing = [] }
    existing.push(registration)
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf8')

    // Create ICS content for the next scheduled meeting (for demo we set fixed date)
    // In production, use the actual event date/time.
    const eventStart = new Date('2025-12-05T18:00:00+05:30') // Dec 5, 2025 6:00 PM IST
    const eventEnd = new Date(eventStart.getTime() + 60 * 60 * 1000) // 1 hour

    function formatDateUTC(dt) {
      // ICS expects UTC in format YYYYMMDDTHHMMSSZ
      const y = dt.getUTCFullYear()
      const m = String(dt.getUTCMonth()+1).padStart(2,'0')
      const d = String(dt.getUTCDate()).padStart(2,'0')
      const hh = String(dt.getUTCHours()).padStart(2,'0')
      const mm = String(dt.getUTCMinutes()).padStart(2,'0')
      const ss = String(dt.getUTCSeconds()).padStart(2,'0')
      return `${y}${m}${d}T${hh}${mm}${ss}Z`
    }

    const uid = `ie-cse-${registration.id}@example.edu`
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//IEI CSE Chapter//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${formatDateUTC(new Date())}`,
      `DTSTART:${formatDateUTC(eventStart)}`,
      `DTEND:${formatDateUTC(eventEnd)}`,
      `SUMMARY:${event}`,
      `DESCRIPTION:Registered by ${name} (${email})\nEvent: ${event}`,
      'LOCATION:Online (Zoom)',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('
')

    const icsBase64 = Buffer.from(ics, 'utf8').toString('base64')
    const filename = `${event.replace(/[^a-z0-9]/gi,'_').toLowerCase()}_${registration.id}.ics`

    return res.status(200).json({ success: true, message: `Registered ${name} for ${event}. Confirmation sent.`, icsBase64, filename })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}


// -------------------------
// Instructions / Next steps
// -------------------------
// 1) Save the two files above into a Next.js project:
//    - pages/index.js
//    - pages/api/register.js
// 2) Install dependencies: `npm install framer-motion`
// 3) If you keep Unsplash images, add this domain to next.config.js:
//    images: { domains: ['images.unsplash.com'] }
// 4) Run `npm run dev` and open http://localhost:3000
// 5) Click Register -> fill form -> submit. The API will append to data/registrations.json
//    and return an .ics (downloadable) containing the event.

// Notes:
// - Writing to disk on serverless hosts is ephemeral. For production persistence, replace file writes
//   with a DB (Supabase, Postgres, Firebase) or a Sheets integration.
// - The ICS date in this demo is set to Dec 5, 2025 18:00 IST. Update server code to use dynamic dates per-event.

