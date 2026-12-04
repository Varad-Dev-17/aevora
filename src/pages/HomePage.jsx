import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { PROPERTIES, PUNE_NEIGHBORHOODS } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import CinematicVideoPlayer from '../components/CinematicVideoPlayer'
import { useReveal } from '../utils/useReveal'

export default function HomePage() {
  const navigate = useNavigate()
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedBudget, setSelectedBudget] = useState('All')

  useReveal()

  const featuredProperties = PROPERTIES.filter(p => p.featured)
  const premierFilmProperty = PROPERTIES[0]

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (selectedLocation !== 'All') params.set('location', selectedLocation)
    if (selectedType !== 'All') params.set('type', selectedType)
    if (selectedBudget !== 'All') params.set('budget', selectedBudget)
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <div>
      {/* 1. HERO SECTION — Full-Bleed Poster Posture */}
      <section className="poster-surface relative min-h-[calc(100dvh-72px)] flex items-end bg-ink border-b border-rule overflow-hidden">
        {/* Background Architectural Plate (Sibling Layer 1) */}
        <div
          className="absolute inset-0 z-[1]"
          data-slot="hero"
          data-alt="Full-bleed architectural exterior of a luxury residence in Pune at dusk"
        >
          <img
            src={premierFilmProperty.images[0]}
            alt="Architectural residence in Baner Hills, Pune"
            width="2400"
            height="1600"
            fetchPriority="high"
          />
        </div>

        {/* Contrast Scrim from --color-ink (Sibling Layer 2) */}
        <div className="hero-scrim absolute inset-0 z-[2] pointer-events-none" aria-hidden="true" />

        {/* Hero Content Anchored Low and Left (Sibling Layer 3) */}
        <div className="relative z-[3] container py-10 lg:py-14 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-display text-paper">
              Pune penthouses and private courtyard villas.
            </h1>

            <p className="lead text-paper-2">
              Six architectural mandates across Koregaon Park, Baner, Kharadi, and Hinjawadi.
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="bg-paper border border-rule rounded-card p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end max-w-5xl"
          >
            <div className="lg:col-span-3">
              <label htmlFor="hero-location" className="block text-sm font-medium text-muted mb-1">
                Location
              </label>
              <select
                id="hero-location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="field-control"
              >
                <option value="All">All Pune enclaves</option>
                <option value="Koregaon Park">Koregaon Park</option>
                <option value="Baner">Baner</option>
                <option value="Kharadi">Kharadi</option>
                <option value="Hinjawadi">Hinjawadi</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="hero-type" className="block text-sm font-medium text-muted mb-1">
                Residence type
              </label>
              <select
                id="hero-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="field-control"
              >
                <option value="All">All types</option>
                <option value="Penthouse">Sky penthouse</option>
                <option value="Villa">Private villa</option>
                <option value="Duplex">Waterfront duplex</option>
                <option value="Apartment">Garden apartment</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="hero-budget" className="block text-sm font-medium text-muted mb-1">
                Valuation
              </label>
              <select
                id="hero-budget"
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="field-control"
              >
                <option value="All">Any valuation</option>
                <option value="under-5cr">Under ₹5 Cr</option>
                <option value="5cr-10cr">₹5 Cr to ₹10 Cr</option>
                <option value="above-10cr">Above ₹10 Cr</option>
              </select>
            </div>

            <div className="lg:col-span-3 flex items-center gap-3">
              <button type="submit" className="btn btn--primary w-full">
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Search residences</span>
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-paper-2">
            <Link to="/contact" className="btn btn--poster min-h-[44px] px-4">
              Schedule private consultation
            </Link>
            <span className="num">
              Featured plate: The Vayu Sky Penthouse, Baner Hills
            </span>
          </div>
        </div>
      </section>

      {/* 2. SELECTED RESIDENCES — Grid Composition */}
      <section className="py-[var(--section-gap-s)] border-b border-rule">
        <div className="container space-y-12">
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-rule"
            data-reveal=""
            style={{ '--i': 0 }}
          >
            <div className="lg:col-span-6">
              <h2 className="font-display text-section text-ink">
                Three flagship Pune mandates
              </h2>
            </div>
            <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-ink-2 max-w-md">
                Three flagship mandates chosen for proportion, daylight, and material permanence.
              </p>
              <Link to="/properties" className="font-medium text-ink whitespace-nowrap">
                View all residences ({PROPERTIES.length})
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <div key={property.id} data-reveal="" style={{ '--i': index + 1 }} className="min-w-0">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURAL FILM — Split Studio on Ink Band */}
      <section id="cinematic-films" className="band-ink py-[var(--section-gap)] scroll-mt-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6 min-w-0" data-reveal="" style={{ '--i': 0 }}>
            <h2 className="font-display text-section text-paper">
              Flagship estates on film
            </h2>

            <p className="text-paper-3">
              Still frames miss how afternoon light crosses travertine or how breezes move across a sky terrace. Every flagship mandate carries a studio film.
            </p>

            <dl className="border-t border-ink-2 divide-y divide-ink-2 text-sm">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-paper-3">Featured film</dt>
                <dd className="font-medium text-paper text-right">{premierFilmProperty.title}</dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-paper-3">Location</dt>
                <dd className="font-medium text-paper text-right">{premierFilmProperty.location}</dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-paper-3">Direction</dt>
                <dd className="font-medium text-paper text-right">{premierFilmProperty.cinematicVideo.filmStyle}</dd>
              </div>
            </dl>

            <div className="pt-2">
              <Link
                to={`/properties/${premierFilmProperty.id}`}
                className="btn btn--inverted"
              >
                Explore featured residence
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0" data-reveal="" style={{ '--i': 1 }}>
            <CinematicVideoPlayer
              video={premierFilmProperty.cinematicVideo}
              propertyTitle={premierFilmProperty.title}
              posterImage={premierFilmProperty.images[0]}
            />
          </div>
        </div>
      </section>

      {/* 4. PUNE NEIGHBORHOODS — Ruled Rows */}
      <section id="neighborhoods" className="py-[var(--section-gap)] border-b border-rule scroll-mt-24">
        <div className="container space-y-12">
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
            data-reveal=""
            style={{ '--i': 0 }}
          >
            <div className="lg:col-span-6">
              <h2 className="font-display text-section text-ink">
                Pune neighborhoods
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="lead text-ink-2">
                Four enclaves with distinct topography, from banyan canopies to hillside terraces.
              </p>
            </div>
          </div>

          <div className="rule--double divide-y divide-rule border-b border-rule">
            {PUNE_NEIGHBORHOODS.map((nh, index) => (
              <Link
                key={nh.id}
                to={`/properties?location=${encodeURIComponent(nh.name)}`}
                data-reveal=""
                style={{ '--i': index + 1 }}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline no-underline hover:bg-paper-2 px-2 -mx-2 transition-colors"
              >
                <div className="md:col-span-4">
                  <h3 className="font-display text-title text-ink">
                    {nh.name}
                  </h3>
                </div>

                <div className="md:col-span-3 flex items-baseline gap-4 text-sm">
                  <span className="font-outlier text-ink num">{nh.avgPrice}</span>
                  <span className="text-muted num">{nh.propertiesCount} homes</span>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm text-ink-2">
                    {nh.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. THE AEVORA STANDARD — Statement with Guide Rule */}
      <section className="py-[var(--section-gap-s)] bg-paper-2 border-b border-rule">
        <div className="container space-y-12">
          <div className="border-t border-guide pt-8 space-y-6" data-reveal="" style={{ '--i': 0 }}>
            <blockquote className="font-display text-display-s text-ink max-w-4xl">
              “We represent only homes where architecture, light, and materiality achieve harmony.”
            </blockquote>
            <p className="text-ink-2 max-w-2xl">
              Founded in Pune, Aevora replaces commodified portals with architectural assessment, private representation, and studio cinema.
            </p>
          </div>

          <div className="border-t border-rule grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule">
            <div className="py-6 md:pr-8 space-y-2" data-reveal="" style={{ '--i': 1 }}>
              <h3 className="font-display text-title text-ink">Architectural merit</h3>
              <p className="text-sm text-ink-2">
                Every mandate is reviewed for daylight, cross-ventilation, and structural craft.
              </p>
            </div>
            <div className="py-6 md:px-8 space-y-2" data-reveal="" style={{ '--i': 2 }}>
              <h3 className="font-display text-title text-ink">Discreet representation</h3>
              <p className="text-sm text-ink-2">
                Confidential acquisitions and private viewing protocols for buyers and owners.
              </p>
            </div>
            <div className="py-6 md:pl-8 space-y-2" data-reveal="" style={{ '--i': 3 }}>
              <h3 className="font-display text-title text-ink">Cinematic storytelling</h3>
              <p className="text-sm text-ink-2">
                Commissioned films document spatial scale, acoustics, and transitions across the day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRIVATE CONSULTATION CLOSE */}
      <section className="py-[var(--section-gap-s)]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" data-reveal="" style={{ '--i': 0 }}>
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-display text-section text-ink">
              Seeking a residence in Pune?
            </h2>
            <p className="lead text-ink-2">
              Our advisors maintain off-market mandates across Koregaon Park and Baner Hills.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/contact" className="btn btn--secondary">
              Schedule private consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
