import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule bg-paper-2 text-ink">
      {/* Statement Header Band */}
      <div className="container py-14 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-display text-section text-ink">
            Private residential advisory in Pune.
          </p>
          <p className="text-sm text-ink-2">
            Direct desk: +91 (020) 8492-3000, concierge@aevora.com
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <Link to="/contact" className="btn btn--secondary">
            Request private consultation
          </Link>
        </div>
      </div>

      {/* Directory Links */}
      <div className="container py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-rule">
        <div className="md:col-span-4 space-y-4">
          <Link to="/" className="inline-block no-underline" aria-label="Aevora home">
            <Logo />
          </Link>
          <p className="text-sm text-muted max-w-sm">
            Curating architectural residential estates, sky penthouses, and courtyard villas across Pune’s established enclaves.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-body text-sm font-semibold text-ink">Portfolio</h3>
          <ul className="space-y-2 text-sm text-ink-2 list-none p-0 m-0">
            <li>
              <Link to="/properties" className="no-underline hover:underline">
                All current residences
              </Link>
            </li>
            <li>
              <Link to="/properties?type=Penthouse" className="no-underline hover:underline">
                Sky penthouses
              </Link>
            </li>
            <li>
              <Link to="/properties?type=Villa" className="no-underline hover:underline">
                Architectural villas
              </Link>
            </li>
            <li>
              <Link to="/properties?type=Duplex" className="no-underline hover:underline">
                Waterfront duplexes
              </Link>
            </li>
            <li>
              <a href="/#cinematic-films" className="no-underline hover:underline">
                Cinematic property films
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h3 className="font-body text-sm font-semibold text-ink">Neighborhoods</h3>
          <ul className="space-y-2 text-sm text-ink-2 list-none p-0 m-0">
            <li>
              <Link to="/properties?location=Koregaon+Park" className="no-underline hover:underline">
                Koregaon Park
              </Link>
            </li>
            <li>
              <Link to="/properties?location=Baner" className="no-underline hover:underline">
                Baner and Pashan Hills
              </Link>
            </li>
            <li>
              <Link to="/properties?location=Kharadi" className="no-underline hover:underline">
                Kharadi Waterfront
              </Link>
            </li>
            <li>
              <Link to="/properties?location=Hinjawadi" className="no-underline hover:underline">
                Hinjawadi Foothills
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-body text-sm font-semibold text-ink">Pune studios</h3>
          <div className="space-y-3 text-sm text-ink-2">
            <div>
              <p className="font-medium text-ink">Koregaon Park Flagship</p>
              <p className="text-xs text-muted">Lane 5, North Main Road, Koregaon Park, Pune 411001</p>
            </div>
            <div>
              <p className="font-medium text-ink">Baner Gallery</p>
              <p className="text-xs text-muted">Baner-Pashan Link Road, Baner, Pune 411045</p>
            </div>
          </div>
        </div>
      </div>

      {/* Colophon & Sample Notice */}
      <div className="container py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-muted">
        <p className="max-w-2xl">
          Sample property demonstration platform: all property names, specifications, floor plans, and Pune valuations are curated demonstration entries.
        </p>

        <div className="flex flex-wrap items-center gap-6 shrink-0">
          <Link to="/about" className="no-underline hover:underline text-ink-2">Agency overview</Link>
          <Link to="/contact" className="no-underline hover:underline text-ink-2">Private client services</Link>
          <a href="https://docs.runwayml.com" target="_blank" rel="noreferrer" className="no-underline hover:underline text-ink-2">Runway documentation</a>
        </div>
      </div>
    </footer>
  )
}
