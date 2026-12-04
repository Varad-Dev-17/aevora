import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Check, ArrowLeft, ArrowRight, Send, ShieldCheck } from 'lucide-react'
import { getPropertyById, getSimilarProperties } from '../data/properties'
import CinematicVideoPlayer from '../components/CinematicVideoPlayer'
import PropertyCard from '../components/PropertyCard'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const property = getPropertyById(id)

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [inquiryName, setInquiryName] = useState('')
  const [inquiryEmail, setInquiryEmail] = useState('')
  const [inquiryPhone, setInquiryPhone] = useState('')
  const [inquiryMessage, setInquiryMessage] = useState('I would like to schedule a confidential private viewing for this residence.')
  const [inquirySubmitted, setInquirySubmitted] = useState(false)

  if (!property) {
    return (
      <div className="container py-24 space-y-6">
        <h1 className="font-display text-display-s text-ink">Residence not found</h1>
        <p className="lead text-ink-2">
          The requested property identifier does not exist or has been withdrawn from private curation.
        </p>
        <div>
          <Link to="/properties" className="btn btn--primary">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to all properties</span>
          </Link>
        </div>
      </div>
    )
  }

  const similarProperties = getSimilarProperties(property.id, 3)

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    setInquirySubmitted(true)
  }

  return (
    <div className="container py-12 space-y-16">
      {/* Top Breadcrumb & Reference */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-rule text-sm">
        <nav className="flex flex-wrap items-center gap-2 text-muted" aria-label="Breadcrumb">
          <Link to="/" className="no-underline hover:underline text-ink-2">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/properties" className="no-underline hover:underline text-ink-2">Properties</Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/properties?location=${encodeURIComponent(property.neighborhood)}`}
            className="no-underline hover:underline text-ink-2"
          >
            {property.neighborhood}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink font-medium">{property.title}</span>
        </nav>

        <div className="flex items-center gap-4 text-sm text-muted">
          <span className="text-ink font-medium">{property.status}</span>
          <span className="font-outlier text-xs num">Ref: {property.id}</span>
        </div>
      </div>

      {/* Title & Price Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-3">
          <h1 className="font-display text-display-s text-ink">
            {property.title}
          </h1>
          <p className="lead text-ink-2">
            {property.type} in {property.neighborhood}, Pune: {property.tagline.charAt(0).toLowerCase() + property.tagline.slice(1)}
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right space-y-1">
          <p className="text-sm text-muted">Offered at</p>
          <p className="font-display text-section text-ink num">
            {property.price}
          </p>
          <p className="text-xs text-muted">
            Inclusive of designated bays and amenities
          </p>
        </div>
      </div>

      {/* 1. Architectural Gallery */}
      <section className="space-y-4">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-paper-2 border border-rule">
          <img
            src={property.images[activeImageIndex]}
            alt={`${property.title}, view ${activeImageIndex + 1}`}
            width="1600"
            height="900"
            className="w-full h-full object-cover"
          />

          <div className="absolute top-4 left-4 px-3 py-1.5 bg-ink text-paper text-xs font-outlier num border border-ink">
            {activeImageIndex + 1} / {property.images.length}
          </div>

          <div className="absolute inset-y-0 inset-x-4 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={() => setActiveImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))}
              className="w-11 h-11 bg-paper text-ink border border-ink hover:bg-paper-2 flex items-center justify-center pointer-events-auto transition-colors"
              aria-label="Previous image"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))}
              className="w-11 h-11 bg-paper text-ink border border-ink hover:bg-paper-2 flex items-center justify-center pointer-events-auto transition-colors"
              aria-label="Next image"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {property.images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              className={`relative aspect-[16/10] overflow-hidden border transition-opacity ${
                activeImageIndex === idx
                  ? 'border-ink opacity-100 outline-2 -outline-offset-2 outline-ink'
                  : 'border-rule opacity-75 hover:opacity-100'
              }`}
              aria-label={`Select view ${idx + 1}`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                width="320"
                height="200"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* 2. Specifications Ruled Strip */}
      <section aria-label="Property specifications">
        <dl className="rule--double border-b border-rule grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-rule">
          <div className="py-5 px-4">
            <dt className="text-xs text-muted">Bedrooms</dt>
            <dd className="font-outlier text-md text-ink num mt-1">{property.specs.bedrooms} suites</dd>
          </div>
          <div className="py-5 px-4">
            <dt className="text-xs text-muted">Bathrooms</dt>
            <dd className="font-outlier text-md text-ink num mt-1">{property.specs.bathrooms} baths</dd>
          </div>
          <div className="py-5 px-4">
            <dt className="text-xs text-muted">Living area</dt>
            <dd className="font-outlier text-md text-ink num mt-1">{property.specs.area}</dd>
          </div>
          <div className="py-5 px-4">
            <dt className="text-xs text-muted">Parking</dt>
            <dd className="font-outlier text-md text-ink num mt-1">{property.specs.parking}</dd>
          </div>
          <div className="py-5 px-4">
            <dt className="text-xs text-muted">Elevation</dt>
            <dd className="text-sm font-medium text-ink mt-1">{property.specs.floor}</dd>
          </div>
          <div className="py-5 px-4">
            <dt className="text-xs text-muted">Completion</dt>
            <dd className="font-outlier text-md text-ink num mt-1">{property.specs.yearBuilt}</dd>
          </div>
        </dl>
      </section>

      {/* 3. Architectural Narrative & Advisor Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12 min-w-0">
          <div className="space-y-4">
            <h2 className="font-display text-section text-ink">
              Architectural narrative
            </h2>
            <p className="text-ink-2 max-w-[65ch]">
              {property.description}
            </p>
          </div>

          <div className="space-y-6 pt-8 border-t border-rule">
            <h3 className="font-display text-title text-ink">
              Finishes and features
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-rule list-none p-0 m-0">
              {property.amenities.map((amenity, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 py-3.5 pr-4 border-b border-rule text-sm text-ink-2"
                >
                  <Check className="w-4 h-4 text-ink shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 pt-8 border-t border-rule">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-display text-title text-ink">
                Cinematic property film
              </h3>
              <span className="font-outlier text-xs text-muted num">4K stream</span>
            </div>

            <CinematicVideoPlayer
              video={property.cinematicVideo}
              propertyTitle={property.title}
              posterImage={property.images[0]}
            />
          </div>
        </div>

        {/* Advisor & Viewing Request Column */}
        <aside className="lg:col-span-4 min-w-0">
          <div className="bg-paper-2 border border-rule p-6 space-y-6 sticky top-24">
            <div className="space-y-1 pb-6 border-b border-rule">
              <h3 className="font-display text-title text-ink">{property.agent.name}</h3>
              <p className="text-sm text-ink-2">{property.agent.title}</p>
              <p className="font-outlier text-sm text-ink num pt-1">{property.agent.phone}</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-ink">
                Schedule private viewing
              </h4>

              <form onSubmit={handleInquirySubmit} data-endpoint="" noValidate className="space-y-4">
                <div>
                  <label htmlFor="detail-name" className="block text-sm text-muted mb-1">Full name</label>
                  <input
                    id="detail-name"
                    name="name"
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Vikram Singhania"
                    className="field-control"
                  />
                </div>

                <div>
                  <label htmlFor="detail-email" className="block text-sm text-muted mb-1">Email address</label>
                  <input
                    id="detail-email"
                    name="email"
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="field-control"
                  />
                </div>

                <div>
                  <label htmlFor="detail-phone" className="block text-sm text-muted mb-1">Direct phone</label>
                  <input
                    id="detail-phone"
                    name="phone"
                    type="tel"
                    required
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    placeholder="+91 98220 00000"
                    className="field-control"
                  />
                </div>

                <div>
                  <label htmlFor="detail-notes" className="block text-sm text-muted mb-1">Confidential notes</label>
                  <textarea
                    id="detail-notes"
                    name="message"
                    rows={3}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="field-control"
                  />
                </div>

                <button type="submit" className="btn btn--primary w-full">
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit viewing request</span>
                </button>

                <p className="min-h-[1lh] text-xs text-ink-2" aria-live="polite">
                  {inquirySubmitted
                    ? `Nothing was sent: this viewing form is not connected to a server yet. Call ${property.agent.name} on ${property.agent.phone}.`
                    : ''}
                </p>
              </form>
            </div>

            <div className="pt-4 border-t border-rule flex items-center gap-2 text-xs text-muted">
              <ShieldCheck className="w-4 h-4 text-ink shrink-0" aria-hidden="true" />
              <span>NDA and private client discretion observed.</span>
            </div>
          </div>
        </aside>
      </section>

      {/* 4. Similar Residences */}
      <section className="pt-12 border-t border-rule space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-section text-ink">
            Similar residences in Pune
          </h2>
          <Link to="/properties" className="font-medium text-ink">
            Explore all residences
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {similarProperties.map((simProp) => (
            <PropertyCard key={simProp.id} property={simProp} />
          ))}
        </div>
      </section>
    </div>
  )
}
