import { HeadContent, Scripts, createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Alex Rivera — Creative Developer' },
      { name: 'description', content: 'Full-stack developer & creative technologist crafting beautiful digital experiences.' },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/' as const, label: 'Home' },
  { to: '/about' as const, label: 'About' },
  { to: '/projects' as const, label: 'Projects' },
  { to: '/gallery' as const, label: 'Gallery' },
  { to: '/contact' as const, label: 'Contact' },
]

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      style={{
        borderBottom: '1px solid var(--border)',
        backgroundColor: 'rgba(8, 8, 14, 0.85)',
        backdropFilter: 'blur(12px)',
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold text-gradient">
          AR
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium transition-colors hover:text-white"
              style={{ color: 'var(--foreground-muted)' }}
              activeProps={{ style: { color: 'var(--foreground)' } }}
              activeOptions={{ exact: link.to === '/' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: 'var(--primary)' }}
          >
            Hire Me
          </Link>
        </div>

        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: 'var(--foreground-muted)' }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-1 pt-2"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium py-2.5 px-3 rounded-lg transition-colors hover:text-white"
              style={{ color: 'var(--foreground-muted)' }}
              activeProps={{ style: { color: 'var(--foreground)', background: 'var(--surface-2)' } }}
              activeOptions={{ exact: link.to === '/' }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

function Footer() {
  return (
    <footer
      className="mt-24 py-10 text-center text-sm"
      style={{ borderTop: '1px solid var(--border)', color: 'var(--foreground-dim)' }}
    >
      <p>© 2024 Alex Rivera. Built with TanStack Start &amp; deployed on Netlify.</p>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Nav />
        <main className="pt-16">
          <Outlet />
        </main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
