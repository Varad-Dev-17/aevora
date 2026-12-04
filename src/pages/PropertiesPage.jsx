import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import { PROPERTIES } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || 'All')
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'All')
  const [selectedBedrooms, setSelectedBedrooms] = useState(searchParams.get('bedrooms') || 'All')
  const [selectedBudget, setSelectedBudget] = useState(searchParams.get('budget') || 'All')
  const [sortBy, setSortBy] = useState('featured')

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      if (selectedLocation !== 'All') {
        if (!property.neighborhood.toLowerCase().includes(selectedLocation.toLowerCase()) &&
            !property.location.toLowerCase().includes(selectedLocation.toLowerCase())) {
          return false
        }
      }

      if (selectedType !== 'All') {
        if (property.type.toLowerCase() !== selectedType.toLowerCase()) {
          return false
        }
      }

      if (selectedBedrooms !== 'All') {
        const bedNum = parseInt(selectedBedrooms, 10)
        if (property.specs.bedrooms !== bedNum) {
          return false
        }
      }

      if (selectedBudget !== 'All') {
        if (selectedBudget === 'under-5cr' && property.priceValue >= 50000000) return false
        if (selectedBudget === '5cr-10cr' && (property.priceValue < 50000000 || property.priceValue > 100000000)) return false
        if (selectedBudget === 'above-10cr' && property.priceValue <= 100000000) return false
      }

      return true
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceValue - b.priceValue
      if (sortBy === 'price-desc') return b.priceValue - a.priceValue
      if (sortBy === 'area-desc') {
        const aArea = parseInt(a.specs.area.replace(/\D/g, ''), 10)
        const bArea = parseInt(b.specs.area.replace(/\D/g, ''), 10)
        return bArea - aArea
      }
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    })
  }, [selectedLocation, selectedType, selectedBedrooms, selectedBudget, sortBy])

  const handleResetFilters = () => {
    setSelectedLocation('All')
    setSelectedType('All')
    setSelectedBedrooms('All')
    setSelectedBudget('All')
    setSortBy('featured')
    setSearchParams({})
  }

  const hasActiveFilters = selectedLocation !== 'All' || selectedType !== 'All' || selectedBedrooms !== 'All' || selectedBudget !== 'All'

  return (
    <div className="container py-16 space-y-12">
      {/* Page Header */}
      <div className="pb-8 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8 space-y-4">
          <h1 className="font-display text-display-s text-ink">
            Curated residences across Pune
          </h1>
          <p className="lead text-ink-2">
            Penthouses, courtyard villas, and riverfront duplexes reviewed for proportion, daylight, and material craft.
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right text-sm text-muted">
          <span className="font-outlier text-ink num">{filteredProperties.length}</span>{' '}
          <span>residences matching criteria</span>
        </div>
      </div>

      {/* Filter Control Well */}
      <section aria-label="Filter residences" className="space-y-8">
        <div className="bg-paper-2 border border-rule p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-title text-ink">
              Refine selection
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn btn--secondary min-h-[44px] px-4 text-sm"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label htmlFor="filter-location" className="block text-sm font-medium text-muted mb-1">
                Location
              </label>
              <select
                id="filter-location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="field-control"
              >
                <option value="All">All locations</option>
                <option value="Baner">Baner</option>
                <option value="Kharadi">Kharadi</option>
                <option value="Koregaon Park">Koregaon Park</option>
                <option value="Hinjawadi">Hinjawadi</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-muted mb-1">
                Type
              </label>
              <select
                id="filter-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="field-control"
              >
                <option value="All">All types</option>
                <option value="Penthouse">Sky penthouse</option>
                <option value="Villa">Villa or pavilion</option>
                <option value="Duplex">Waterfront duplex</option>
                <option value="Apartment">Garden apartment</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-bedrooms" className="block text-sm font-medium text-muted mb-1">
                Bedrooms
              </label>
              <select
                id="filter-bedrooms"
                value={selectedBedrooms}
                onChange={(e) => setSelectedBedrooms(e.target.value)}
                className="field-control"
              >
                <option value="All">Any bedrooms</option>
                <option value="3">3 bedrooms</option>
                <option value="4">4 bedrooms</option>
                <option value="5">5 bedrooms</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-budget" className="block text-sm font-medium text-muted mb-1">
                Valuation
              </label>
              <select
                id="filter-budget"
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

            <div>
              <label htmlFor="filter-sort" className="block text-sm font-medium text-muted mb-1">
                Sort by
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="field-control"
              >
                <option value="featured">Curated and featured</option>
                <option value="price-asc">Valuation: low to high</option>
                <option value="price-desc">Valuation: high to low</option>
                <option value="area-desc">Area: largest first</option>
              </select>
            </div>
          </div>
        </div>

        {/* Property Listings Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="border border-rule bg-paper-2 p-12 space-y-4">
            <h2 className="font-display text-section text-ink">
              No matching residences
            </h2>
            <p className="text-ink-2 max-w-md">
              None of the six curated Pune mandates fit this combination of enclave, type, and valuation.
            </p>
            <div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn btn--primary"
              >
                Reset all filters
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
