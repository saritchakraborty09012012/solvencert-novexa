'use client'

import { useEffect, useState } from 'react'
import { Heart, Instagram, Mail, Youtube } from 'lucide-react'
import Link from 'next/link'
import { SolveNCERTLogo, NovexaLogo } from '@/components/ui/Logo'
import { FeedbackStars, FeedbackSummary } from '@/components/features/FeedbackWidget'
import { useAuthStore } from '@/store/authStore'

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Study',
    links: [
      { label: 'Solved Answers', href: '/answers' },
      { label: 'Get Books', href: '/books' },
      { label: 'Ask Anything', href: '/ask-anything' },
      { label: 'AI Learn', href: '/ai-learn' },
      { label: 'Notes Generator', href: '/notes' },
      { label: 'Answer Checker', href: '/answer-checker' },
      { label: 'Flash Cards', href: '/flash-cards' },
      { label: 'Quizzes', href: '/quizzes' },
      { label: 'Practice Papers', href: '/practice' },
      { label: 'Mock Tests', href: '/mock-tests' },
    ],
  },
  {
    title: 'Class 9',
    links: [
      { label: 'Mathematics', href: '/class-9/maths/ganita-manjari' },
      { label: 'Science', href: '/class-9/science/exploration' },
      { label: 'English', href: '/class-9/english/kaveri' },
      { label: 'Social Science', href: '/class-9/sst' },
      { label: 'IT', href: '/class-9/it' },
      { label: 'Advanced Mathematics', href: '/class-9/advanced-maths/advanced-mathematics' },
      { label: 'Advanced Science', href: '/class-9/advanced-science/science-advanced' },
      { label: 'Sanskrit', href: '/class-9/sanskrit' },
      { label: 'Hindi', href: '/class-9/hindi' },
      { label: 'Arts', href: '/class-9/arts/madhurima' },
      { label: 'Kaushal Vikas', href: '/class-9/kaushal-vikas/kaushal-vikas' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Premium', href: '/premium' },
    ],
  },
]

type Social = { label: string; href: string; faded: boolean; icon: 'instagram' | 'youtube' | 'mail' };
const SOCIALS: Social[] = [
  { icon: 'instagram', label: 'Instagram', href: '#', faded: true },
  { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCREEK1CoNhCx0CvYrnIuCjw', faded: false },
  { icon: 'mail', label: 'Mail', href: 'mailto:nde.noirdemons@atomicmail.io', faded: false },
]

export function SiteFooter() {
  const user = useAuthStore((s) => s.user)
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-8">
          <div className="lg:col-span-2">
            <SolveNCERTLogo size={30} withText textSize="text-[15px]" />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
              AI-powered NCERT solutions for CBSE Class 9 — human-verified, board-pattern
              answers. Learn smarter. Score higher. Updated for the 2026 revised syllabus.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map(({ label, href, faded, icon }) => {
                const glyph = icon === 'mail' ? <Mail size={15} className="text-muted-foreground" />
                  : icon === 'youtube' ? <Youtube size={15} className="text-muted-foreground" />
                  : <Instagram size={15} className="text-muted-foreground" />;
                const className = `grid size-8 place-items-center rounded-lg border border-border ${faded ? 'opacity-40 cursor-default' : 'transition-all hover:border-primary/50 hover:opacity-80'}`;
                return faded ? (
                  <span key={label} aria-label={label} title={label} className={className}>{glyph}</span>
                ) : (
                  <a key={label} href={href} aria-label={label} title={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={className}>{glyph}</a>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              or DM us at{' '}
              <a href="https://noir-demons.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                noir-demons.vercel.app
              </a>
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-bold tracking-wide uppercase">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-xs text-muted-foreground transition-colors hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-1">
            <h3 className="text-xs font-bold tracking-wide uppercase">NDe</h3>
            <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)]">formerly NOVEXA</p>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              SolveNCERT by NDE — built by NDe (formerly NOVEXA) for students — free NCERT solutions, AI learning tools and a
              distraction-free study room.
            </p>
            <div className="mt-5">
              <NovexaLogo size={20} withText />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-[11px] text-muted-foreground">
            ©{mounted ? ` ${new Date().getFullYear()}` : ''} SolveNCERT for CBSE. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {mounted && user && <FeedbackStars />}
            <FeedbackSummary />
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            Made with <Heart className="size-3 fill-primary text-primary" /> for students
          </p>
        </div>
      </div>
    </footer>
  )
}
