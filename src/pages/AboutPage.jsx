import React from 'react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  const leadership = [
    {
      name: "Rohan Kulkarni",
      role: "Managing Director and Founder",
      bio: "Over 18 years shaping landmark property acquisitions and architectural advisory across Pune and Mumbai."
    },
    {
      name: "Aditi Deshmukh",
      role: "Principal Private Client Advisor",
      bio: "Specializing in high-value sky penthouses and heritage estates in Koregaon Park and Baner Hills."
    },
    {
      name: "Nikhil Ranade",
      role: "Director of Architectural Cinema and Media",
      bio: "Directing spatial cinematography and aerial documentation for luxury residential mandates."
    }
  ]

  return (
    <div>
      {/* Hero Split */}
      <section className="border-b border-rule py-16 lg:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display text-display-s text-ink">
              Architecture, light, and client discretion.
            </h1>
            <p className="lead text-ink-2">
              Aevora curates Pune homes defined by natural daylight, spatial proportion, and architectural craft.
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div
                className="w-full aspect-[16/10]"
                data-slot="about-hero"
                data-alt="Modern courtyard villa exterior in Koregaon Park, Pune"
              >
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=85"
                  alt="Courtyard residence in Pune"
                  width="2000"
                  height="1250"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="caption flex items-baseline justify-between gap-4 border-t border-guide pt-2">
                <span>Koregaon Park and Baner Hills, Pune</span>
                <span className="font-outlier num">Est. 2021</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Practice Pillars — Ruled Rows */}
      <section className="py-24 border-b border-rule">
        <div className="container space-y-10">
          <h2 className="font-display text-section text-ink">
            How we evaluate mandates
          </h2>

          <div className="rule--double divide-y divide-rule border-b border-rule">
            <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
              <h3 className="md:col-span-4 font-display text-title text-ink">
                Architectural curation
              </h3>
              <p className="md:col-span-8 text-ink-2 max-w-[65ch]">
                We decline more representations than we accept. A residence must demonstrate natural daylight, thoughtful volume, and lasting materiality before earning inclusion in our catalogue.
              </p>
            </div>

            <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
              <h3 className="md:col-span-4 font-display text-title text-ink">
                Cinematic storytelling
              </h3>
              <p className="md:col-span-8 text-ink-2 max-w-[65ch]">
                Every flagship listing is accompanied by a custom 4K property film capturing transitions of daylight, acoustics, and direct connections between interiors and outdoor grounds.
              </p>
            </div>

            <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
              <h3 className="md:col-span-4 font-display text-title text-ink">
                Discreet acquisitions
              </h3>
              <p className="md:col-span-8 text-ink-2 max-w-[65ch]">
                Our private client practice orchestrates off-market transactions with strict privacy protocols, protecting the confidentiality of buyers and sellers alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership — Ruled Specimen Rows */}
      <section className="py-24 bg-paper-2 border-b border-rule">
        <div className="container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-section text-ink">
                Pune advisory directors
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-ink-2">
                Senior private client advisors overseeing Pune residential mandates and architectural documentation.
              </p>
            </div>
          </div>

          <div className="border-t border-b border-rule divide-y divide-rule">
            {leadership.map((leader, i) => (
              <div key={i} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                <h3 className="md:col-span-4 font-display text-title text-ink">
                  {leader.name}
                </h3>
                <p className="md:col-span-3 text-sm font-medium text-muted">
                  {leader.role}
                </p>
                <p className="md:col-span-5 text-sm text-ink-2">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-display text-section text-ink">
              Begin your conversation with Aevora
            </h2>
            <p className="lead text-ink-2">
              Seek a residence in Pune or discuss confidential representation for an architectural estate.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/contact" className="btn btn--primary">
              Connect with our directors
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
