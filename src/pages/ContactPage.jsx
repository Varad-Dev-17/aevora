import React, { useState } from 'react'
import { Send, ShieldCheck } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    neighborhood: 'Koregaon Park',
    budget: '5cr-10cr',
    inquiryType: 'Acquisition / Buying',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="container py-16 space-y-12">
      {/* Header */}
      <div className="pb-8 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7 space-y-4">
          <h1 className="font-display text-display-s text-ink">
            Connect with Aevora
          </h1>
          <p className="lead text-ink-2">
            Our advisors represent private collectors, family offices, and individuals seeking architectural residences in Pune.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Consultation Form (7 cols) */}
        <div className="lg:col-span-7 bg-paper-2 border border-rule p-6 sm:p-10 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-section text-ink">
              Confidential consultation
            </h2>
            <p className="text-sm text-muted">
              Complete the brief below or reach our Koregaon Park flagship desk directly.
            </p>
          </div>

          <form onSubmit={handleSubmit} data-endpoint="" noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-ink-2 mb-1">
                  Your name (required)
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Vikram Singhania"
                  className="field-control"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-ink-2 mb-1">
                  Email address (required)
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="field-control"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-ink-2 mb-1">
                  Direct telephone (required)
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  aria-required="true"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98220 00000"
                  className="field-control"
                />
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-sm font-medium text-ink-2 mb-1">
                  Inquiry type
                </label>
                <select
                  id="contact-type"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="field-control"
                >
                  <option value="Acquisition / Buying">Property acquisition</option>
                  <option value="Representation / Selling">Confidential representation or sale</option>
                  <option value="Cinematic Media">Architectural film commission</option>
                  <option value="Other">General private client inquiry</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-neighborhood" className="block text-sm font-medium text-ink-2 mb-1">
                  Preferred neighborhood
                </label>
                <select
                  id="contact-neighborhood"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                  className="field-control"
                >
                  <option value="Koregaon Park">Koregaon Park</option>
                  <option value="Baner">Baner and Baner Hills</option>
                  <option value="Kharadi">Kharadi Riverfront</option>
                  <option value="Hinjawadi">Hinjawadi Foothills</option>
                  <option value="Other">Other Pune enclave</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-budget" className="block text-sm font-medium text-ink-2 mb-1">
                  Investment budget
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="field-control"
                >
                  <option value="under-5cr">Under ₹5 Cr</option>
                  <option value="5cr-10cr">₹5 Cr to ₹10 Cr</option>
                  <option value="above-10cr">Above ₹10 Cr</option>
                  <option value="undisclosed">Confidential or undisclosed</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-ink-2 mb-1">
                Confidential message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Architectural preferences, area requirements, or preferred viewing dates"
                className="field-control"
              />
            </div>

            <div className="space-y-3 pt-2">
              <button type="submit" className="btn btn--primary">
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send inquiry</span>
              </button>

              <p className="min-h-[1lh] text-sm text-ink-2" aria-live="polite">
                {submitted
                  ? 'Nothing was sent: this consultation form is not connected to a server yet. Please call +91 (020) 8492-3000 or email concierge@aevora.com.'
                  : ''}
              </p>
            </div>

            <div className="pt-4 border-t border-rule flex items-center gap-2 text-xs text-muted">
              <ShieldCheck className="w-4 h-4 text-ink shrink-0" aria-hidden="true" />
              <span>All client correspondence is strictly confidential.</span>
            </div>
          </form>
        </div>

        {/* Right Column: Pune Studios (5 cols) */}
        <div className="lg:col-span-5 divide-y divide-rule border-t border-b border-rule h-fit">
          <div className="py-6 space-y-2">
            <h3 className="font-display text-title text-ink">Koregaon Park flagship studio</h3>
            <p className="text-sm text-ink-2">
              Lane 5, North Main Road, Koregaon Park, Pune, Maharashtra 411001
            </p>
            <p className="font-outlier text-sm text-ink num pt-1">
              +91 (020) 8492-3000, +91 98220 84920
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h3 className="font-display text-title text-ink">Baner Hills west gallery</h3>
            <p className="text-sm text-ink-2">
              Baner-Pashan Link Road, Baner, Pune, Maharashtra 411045
            </p>
            <p className="font-outlier text-sm text-ink num pt-1">
              +91 (020) 8492-3005, baner@aevora.com
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h3 className="font-display text-title text-ink">Consultation hours</h3>
            <p className="text-sm text-ink-2">
              Monday through Saturday: 10:00 AM to 7:00 PM IST
            </p>
            <p className="text-sm text-muted">
              Sunday: by advance private appointment only.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
