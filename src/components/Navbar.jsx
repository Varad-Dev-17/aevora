import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: 'Properties', path: '/properties' },
    { label: 'Films', path: '/#cinematic-films' },
    { label: 'Neighborhoods', path: '/#neighborhoods' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ]

  const isActive = (path) => {
    if (path.startsWith('/#')) return false
    return location.pathname === path
  }

  return (
    <header className="sticky top-0 z-[300] bg-paper border-b border-rule">
      <div className="container h-[72px] flex items-center justify-between gap-6">
        <Link to="/" className="no-underline shrink-0" aria-label="Aevora home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {navLinks.map((link) => {
            const isAnchor = link.path.startsWith('/#')
            if (isAnchor) {
              return (
                <a
                  key={link.label}
                  href={link.path}
                  className="text-sm font-medium text-ink-2 hover:text-ink whitespace-nowrap no-underline hover:underline transition-colors"
                >
                  {link.label}
                </a>
              )
            }
            return (
              <Link
                key={link.label}
                to={link.path}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive(link.path)
                    ? 'text-ink underline'
                    : 'text-ink-2 hover:text-ink no-underline hover:underline'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            to="/contact"
            className="btn btn--secondary text-sm min-h-[44px] px-4"
          >
            Schedule viewing
          </Link>
        </div>

        <div className="lg:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-rule text-ink hover:bg-paper-2 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-paper border-b border-rule px-4 py-4 space-y-1">
          {navLinks.map((link) => {
            const isAnchor = link.path.startsWith('/#')
            if (isAnchor) {
              return (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-md font-medium text-ink border-b border-rule no-underline"
                >
                  {link.label}
                </a>
              )
            }
            return (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-md font-medium text-ink border-b border-rule no-underline"
              >
                {link.label}
              </Link>
            )
          })}
          <div className="pt-3">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn--primary w-full"
            >
              Schedule viewing
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
