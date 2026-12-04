import React from 'react'
import { Link } from 'react-router-dom'

export default function PropertyCard({ property }) {
  if (!property) return null

  return (
    <article className="min-w-0 flex flex-col bg-paper border border-rule rounded-card hover:border-ink transition-colors duration-200">
      <Link
        to={`/properties/${property.id}`}
        className="block aspect-[16/10] overflow-hidden bg-paper-2 border-b border-rule"
        aria-label={property.title}
      >
        <img
          src={property.images[0]}
          alt={property.title}
          width="1600"
          height="1000"
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <h3 className="font-display text-title text-ink">
            <Link to={`/properties/${property.id}`} className="no-underline hover:underline">
              {property.title}
            </Link>
          </h3>

          <p className="text-sm text-muted">
            {property.type}, {property.location}
          </p>
        </div>

        <div className="space-y-4">
          <dl className="pt-3 border-t border-rule grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-muted">Valuation</dt>
              <dd className="font-outlier text-ink num mt-0.5">{property.price}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Bedrooms</dt>
              <dd className="font-outlier text-ink num mt-0.5">{property.specs.bedrooms}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Area</dt>
              <dd className="font-outlier text-ink num mt-0.5">{property.specs.area}</dd>
            </div>
          </dl>

          <div className="pt-2 border-t border-rule flex items-center justify-between text-sm">
            <Link to={`/properties/${property.id}`} className="font-medium text-ink">
              Explore residence
            </Link>
            <span className="text-xs text-muted">{property.status}</span>
          </div>
        </div>
      </div>
    </article>
  )
}
