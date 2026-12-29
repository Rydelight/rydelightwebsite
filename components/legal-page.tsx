import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy/' },
  { name: 'Terms & Conditions', href: '/terms/' },
  { name: 'Cancellation Policy', href: '/cancellation/' },
]

type LegalPageProps = {
  title: string
  effectiveDate: string
  currentHref: string
  children: ReactNode
}

export default function LegalPage({ title, effectiveDate, currentHref, children }: LegalPageProps) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-[#f7fbff] text-[#0b1728] selection:bg-[#0091ea] selection:text-white"
    >
      <header className="bg-[#070D17] text-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="group flex items-center gap-3" aria-label="Rydelight home">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/5 transition group-hover:border-[#0091ea]">
              <Image
                src="/images/LogoSquareTransparent.png"
                alt="Rydelight logo"
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </span>
            <span>
              <span className="block text-lg font-bold tracking-[0.16em]">RYDELIGHT</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300">
                Private black-car service
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </header>

      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0077c2]">Rydelight Policies</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-slate-500">Effective {effectiveDate}</p>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="prose prose-slate max-w-none prose-headings:text-[#10233b] prose-h2:mt-10 prose-h2:text-2xl prose-a:font-medium prose-a:text-[#0077c2]">
              {children}
            </div>
          </div>

          <nav aria-label="Rydelight policies" className="mt-8 flex flex-wrap gap-3">
            {legalLinks
              .filter((link) => link.href !== currentHref)
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#10233b] transition hover:border-[#0091ea] hover:text-[#0077c2]"
                >
                  {link.name}
                </Link>
              ))}
          </nav>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Rydelight. McKinney, Texas.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-[#0077c2]">
                {link.name}
              </Link>
            ))}
            <a href="mailto:booking@rydelight.com" className="transition hover:text-[#0077c2]">
              booking@rydelight.com
            </a>
          </nav>
        </div>
      </footer>
    </main>
  )
}
