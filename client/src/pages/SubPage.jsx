import React from 'react';
import { Phone, CheckCircle2, BookOpen, HelpCircle, Sparkles, Mail, MapPin } from 'lucide-react';
import { PAGE_CONTENT } from '../data/pagesData';

export default function SubPage({ pageKey, portalData, onOpenEnroll }) {
  const data = PAGE_CONTENT[pageKey] || PAGE_CONTENT['our-founders'];

  return (
    <div key={pageKey}>
      {/* Animated Sub-Page Hero Banner (No Book Demo / Download buttons on subpages) */}
      <section className="subpage-hero">
        <div className="subpage-hero-bg" style={{ backgroundImage: `url('${data.heroImg}')` }}></div>
        <div className="hero-overlay"></div>
        <div className="speed-lines"></div>
        <div className="subpage-hero-inner">
          <span className="trust-pill">{data.tag}</span>
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="section-wrap">
        {/* Detailed In-Depth Overview + Visual Feature Block */}
        {data.overview && (
          <div className="subpage-overview-grid">
            <div>
              <span className="section-tag"><Sparkles size={13} style={{ display: 'inline', marginRight: '4px' }} /> DETAILED PROGRAMME &amp; ACADEMIC BRIEF</span>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '14px' }}>
                {data.overview.heading}
              </h2>
              {data.overview.paragraphs.map((para, i) => (
                <p key={i} style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '12px', lineHeight: 1.75 }}>
                  {para}
                </p>
              ))}
              {data.overview.highlights && (
                <ul className="overview-checklist">
                  {data.overview.highlights.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={18} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="subpage-overview-media">
              <img src={data.overview.image || data.heroImg} alt={data.title} />
              <div className="overview-media-caption">
                <strong>SETU IAS Academic Desk • Pune</strong>
                <span>Admissions &amp; Mentorship Helpline: +91 9404982490</span>
              </div>
            </div>
          </div>
        )}

        {/* Feature Cards with Real-Time Photos */}
        <div className="batches-grid" style={{ marginTop: '36px' }}>
          {data.cards.map((card, idx) => (
            <div key={idx} className="subpage-card" style={{ padding: 0, overflow: 'hidden' }}>
              {card.img && (
                <div style={{ height: '185px', position: 'relative' }}>
                  <img src={card.img} alt={card.heading} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="batch-badge">{card.badge}</span>
                </div>
              )}
              <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                {!card.img && <span className="section-tag" style={{ marginBottom: '12px', alignSelf: 'flex-start' }}>{card.badge}</span>}
                <h3>{card.heading}</h3>
                <p>{card.body}</p>
                {card.bullets && (
                  <ul style={{ listStyle: 'none', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {card.bullets.map((b, bIdx) => (
                      <li key={bIdx} style={{ fontSize: '0.84rem', color: 'var(--navy-900)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <BookOpen size={14} color="#991B1B" /> {b}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="subpage-card-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={16} color="#16A34A" /> {card.meta}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {card.mapUrl && (
                      <a
                        href={card.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#991B1B', fontSize: '0.8rem', fontWeight: 700, textDecoration: 'underline' }}
                      >
                        Map
                      </a>
                    )}
                    <button
                      onClick={() => onOpenEnroll(card.heading)}
                      style={{ background: 'var(--navy-900)', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Structured Comparison / Schedule Table */}
        <div style={{ marginTop: '48px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '16px' }}>
            {data.tableTitle}
          </h3>
          <div className="table-wrap">
            <table className="schedule-table">
              <thead>
                <tr>
                  {data.tableHeaders.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.tableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>
                        <strong>{cell}</strong>
                      </td>
                    ))}
                    <td>
                      <button
                        className="btn-enroll"
                        style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                        onClick={() => onOpenEnroll(row[0])}
                      >
                        Apply
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Frequently Asked Questions / Key Guidance Notes */}
        {data.faqs && data.faqs.length > 0 && (
          <div style={{ marginTop: '48px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={22} color="#991B1B" /> Important Aspirant Guidelines &amp; FAQs
            </h3>
            <div className="faq-grid">
              {data.faqs.map((faq, fIdx) => (
                <div key={fIdx} className="faq-card">
                  <h4>Q. {faq.q}</h4>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* If viewing Results pages, also display live PostgreSQL Toppers / Student Results */}
        {(pageKey === 'recent-selections' || pageKey === 'toppers-talk') && portalData?.toppers?.length > 0 && (
          <div style={{ marginTop: '48px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '16px' }}>
              Latest Student Results &amp; Rankers
            </h3>
            <div className="toppers-grid">
              {portalData.toppers.map((topper) => (
                <div key={topper.id} className="topper-card">
                  <div className="topper-header">
                    <img src={topper.photo} alt={topper.name} className="topper-avatar" />
                    <div>
                      <span className="rank-badge">{topper.rank}</span>
                      <h4 style={{ color: 'var(--navy-900)', fontWeight: 800 }}>{topper.name}</h4>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>&quot;{topper.quote}&quot;</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* If viewing Current Affairs, also display live PostgreSQL Announcements */}
        {pageKey === 'current-affairs' && portalData?.announcements?.length > 0 && (
          <div style={{ marginTop: '48px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '16px' }}>
              Latest Announcements &amp; Exam Bulletins
            </h3>
            <div className="batches-grid">
              {portalData.announcements.map((a) => (
                <div key={a.id} className="notice-item" style={{ background: '#fff', boxShadow: '0 6px 18px rgba(0,0,0,0.05)' }}>
                  <div className="notice-date">{a.date} • {a.tag}</div>
                  <h4>{a.title}</h4>
                  <p>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Enquiry Box at bottom of every page */}
        <div className="subpage-cta-box">
          <div>
            <h3 style={{ fontSize: '1.45rem', marginBottom: '6px' }}>Need Personal Guidance for {data.title}?</h3>
            <p style={{ color: '#CBD5E1', fontSize: '0.92rem' }}>
              Call or WhatsApp our Pune Admission Desk directly at <strong>+91 9404982490</strong>, email <strong>admissions@setuias.in</strong>, or open the counselling popup.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="tel:+919404982490" className="btn-outline-lg">
              <Phone size={18} /> +91 9404982490
            </a>
            <a href="mailto:admissions@setuias.in" className="btn-outline-lg">
              <Mail size={18} /> Email Us
            </a>
            <a href="https://share.google/BDigdJlwzZxx9dlUIdd" target="_blank" rel="noopener noreferrer" className="btn-outline-lg">
              <MapPin size={18} /> Google Map
            </a>
            <button className="btn-primary-lg" onClick={() => onOpenEnroll(data.title)}>
              Request Callback
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
