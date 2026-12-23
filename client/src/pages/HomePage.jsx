import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Download, Play, Youtube, Bell, FileText, PhoneCall, BookOpen, MapPin, Mail } from 'lucide-react';

export default function HomePage({ portalData, dbConnected, onOpenEnroll }) {
  const [activeVideo, setActiveVideo] = useState(portalData.videos[0]);

  useEffect(() => {
    if (portalData.videos && portalData.videos.length > 0) {
      setActiveVideo((prev) => portalData.videos.find((v) => v.id === prev?.id) || portalData.videos[0]);
    }
  }, [portalData.videos]);

  return (
    <div>
      {/* Fast-Moving Real-Time Motivational Background Hero Section (Clean, No Open Form on Home) */}
      <section className="hero-section">
        <div className="hero-bg-slider">
          <div className="hero-bg-slide"></div>
          <div className="hero-bg-slide"></div>
          <div className="hero-bg-slide"></div>
        </div>
        <div className="hero-overlay"></div>
        <div className="speed-lines"></div>

        <div className="hero-container hero-container-clean">
          <div>
            <div className="trust-pill">
              <Sparkles size={16} /> <span>MAHARASHTRA&apos;S MOST TRUSTED CIVIL SERVICES MENTORSHIP</span>
            </div>
            <h2 className="hero-title">
              Bridge Your Dream From <span>Aspirant to Officer</span>
            </h2>
            <p className="hero-subtitle">
              Result-oriented UPSC CSE, MPSC Rajyaseva &amp; Combine Group B/C preparation with personal mentorship, daily current affairs, and answer evaluation.
            </p>

            <div className="hero-cta-group">
              <button className="btn-primary-lg" onClick={() => onOpenEnroll('UPSC CSE 2026-27')}>
                <ArrowRight size={19} /> Book Free Demo &amp; Counselling
              </button>
              <a href="/pdfs/SETU_IAS_Prospectus_2026_27.pdf" download className="btn-outline-lg">
                <Download size={19} /> Download Prospectus (PDF)
              </a>
              <Link to="/admissions" className="btn-outline-lg">
                <BookOpen size={19} /> Explore 2026-27 Batches
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-box">
                <h3>1000+</h3>
                <p>Selections in UPSC &amp; MPSC</p>
              </div>
              <div className="stat-box">
                <h3>15+ Yrs</h3>
                <p>Dedicated Teaching Legacy</p>
              </div>
              <div className="stat-box">
                <h3>100%</h3>
                <p>Personal Mentorship &amp; Evaluation</p>
              </div>
            </div>
          </div>

          {/* Right Side: Quick Action & Live Admission Card (Opens Form Popup on Click) */}
          <div className="hero-quick-panel">
            <div className="hero-quick-img">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80"
                alt="SETU IAS Live Mentorship Classroom"
              />
              <span className="hero-img-badge">PUNE CAMPUS &amp; LIVE ONLINE</span>
            </div>
            <div className="hero-quick-body">
              <h3>Admissions Open 2026–27</h3>
              <p>Select your target exam below to book a 1-on-1 counselling call or free demo session.</p>
              <div className="quick-pill-list">
                <button type="button" onClick={() => onOpenEnroll('UPSC CSE 2026-27')} className="quick-course-btn">
                  <span>UPSC CSE (IAS / IPS / IFS)</span>
                  <ArrowRight size={16} />
                </button>
                <button type="button" onClick={() => onOpenEnroll('MPSC Rajyaseva 2026-27')} className="quick-course-btn">
                  <span>MPSC Rajyaseva (Descriptive)</span>
                  <ArrowRight size={16} />
                </button>
                <button type="button" onClick={() => onOpenEnroll('MPSC Combine Group B & C')} className="quick-course-btn">
                  <span>MPSC Combine (PSI / STI / ASO)</span>
                  <ArrowRight size={16} />
                </button>
              </div>
              <button type="button" className="btn-submit-full" onClick={() => onOpenEnroll('UPSC CSE 2026-27')} style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <PhoneCall size={17} /> Request Free Callback
              </button>

              {/* Direct Contact Strip */}
              <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #E2E8F0', fontSize: '0.84rem', color: '#334155', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <a href="tel:+919404982490" style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#0B1D3A', fontWeight: 700, textDecoration: 'none' }}>
                  <PhoneCall size={14} color="#991B1B" /> +91 9404982490
                </a>
                <a href="mailto:admissions@setuias.in" style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#0B1D3A', fontWeight: 600, textDecoration: 'none' }}>
                  <Mail size={14} color="#991B1B" /> admissions@setuias.in
                </a>
                <a href="https://share.google/BDigdJlwzZxx9dlUIdd" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#991B1B', fontWeight: 600, textDecoration: 'underline' }}>
                  <MapPin size={14} color="#991B1B" /> View Campus Location on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's New Section (Latest Announcements + Latest Videos + Free PDFs) */}
      <section className="section-wrap">
        <div className="section-header">
          <span className="section-tag">LIVE STUDENT PORTAL</span>
          <h2>What&apos;s New at SETU IAS</h2>
          <div className="crimson-divider"></div>
        </div>

        <div className="whats-new-grid">
          {/* Left Column: Latest Announcements */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--navy-900)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bell size={20} color="#991B1B" /> Latest Announcements
              </h3>
              <span className="no-translate" style={{ fontSize: '0.72rem', background: dbConnected ? '#10B981' : '#F59E0B', color: '#061024', padding: '3px 9px', borderRadius: '999px', fontWeight: 800 }}>
                {dbConnected ? 'POSTGRESQL LIVE' : 'LIVE'}
              </span>
            </div>
            <div className="whats-new-box">
              {portalData.announcements.map((item) => (
                <div key={item.id} className="clean-announce-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B' }}>{item.date}</span>
                    <span className="new-pill">{item.tag}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Latest YouTube Videos */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--navy-900)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Youtube size={20} color="#991B1B" /> Latest YouTube Lectures
              </h3>
              <Link to="/current-affairs" style={{ fontSize: '0.82rem', fontWeight: 700, color: '#991B1B', textDecoration: 'none' }}>
                Explore All →
              </Link>
            </div>
            <div className="whats-new-box">
              {portalData.videos.map((v) => (
                <div
                  key={v.id}
                  onClick={() => setActiveVideo(v)}
                  className={`clean-video-card ${activeVideo?.id === v.id ? 'active-vid' : ''}`}
                >
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <img src={`https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg`} alt={v.title} className="video-thumb" />
                    <span className="yt-play-badge"><Play size={14} fill="#fff" /></span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>{v.time.toUpperCase()}</span>
                      <span className="new-pill">YOUTUBE LIVE</span>
                    </div>
                    <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--navy-900)', lineHeight: 1.35 }}>{v.title}</h4>
                    <span style={{ fontSize: '0.76rem', color: '#991B1B', fontWeight: 700 }}>▶ Click to watch live below</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Embedded Live YouTube Player + Free PDFs Row */}
        <div className="yt-showcase-grid" style={{ marginTop: '32px' }}>
          <div className="yt-main-player">
            {activeVideo && (
              <>
                <div className="yt-iframe-wrap">
                  <iframe
                    key={activeVideo.videoId}
                    src={`https://www.youtube.com/embed/${activeVideo.videoId}?rel=0&modestbranding=1`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div style={{ padding: '16px 20px', background: '#0B1D3A', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <span style={{ background: '#F59E0B', color: '#061024', fontSize: '0.72rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                      NOW PLAYING • {activeVideo.faculty}
                    </span>
                    <h3 style={{ marginTop: '8px', fontSize: '1.12rem' }}>{activeVideo.title}</h3>
                  </div>
                  <a
                    href={activeVideo.youtubeUrl || `https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-enroll"
                    style={{ textDecoration: 'none', fontSize: '0.8rem' }}
                  >
                    Watch on YouTube
                  </a>
                </div>
              </>
            )}
          </div>

          <div className="portal-card">
            <div className="portal-card-header">
              <h3><FileText size={18} color="#F59E0B" /> Free Study Notes &amp; Answer Keys (PDF)</h3>
            </div>
            <div className="portal-card-body">
              <div className="pdf-item">
                <div className="pdf-info">
                  <h4>SETU IAS Official Course Prospectus 2026-27</h4>
                  <span>Batch Schedule &amp; Fee Structure • PDF</span>
                </div>
                <a href="/pdfs/SETU_IAS_Prospectus_2026_27.pdf" download className="btn-pdf-dl">⬇ PDF</a>
              </div>
              <div className="pdf-item">
                <div className="pdf-info">
                  <h4>UPSC Prelims 2026 GS-I Paper &amp; Answer Key</h4>
                  <span>Detailed Explanations by Faculty • PDF</span>
                </div>
                <a href="/pdfs/UPSC_Prelims_2026_GS1_AnswerKey.pdf" download className="btn-pdf-dl">⬇ PDF</a>
              </div>
              <div className="pdf-item">
                <div className="pdf-info">
                  <h4>Daily Current Affairs &amp; Editorial Capsule</h4>
                  <span>The Hindu, Indian Express &amp; PIB • PDF</span>
                </div>
                <a href="/pdfs/Daily_Current_Affairs_Capsule.pdf" download className="btn-pdf-dl">⬇ PDF</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Programmes Preview */}
      <section className="section-wrap" style={{ paddingTop: '10px' }}>
        <div className="section-header">
          <span className="section-tag">PROGRAMMES 2026-27</span>
          <h2>Explore Our Flagship Courses</h2>
          <p>Click any programme to view full syllabus, batch timings, and fee details on its dedicated page.</p>
        </div>

        <div className="batches-grid">
          <div className="batch-card">
            <div className="batch-img-wrap">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" alt="UPSC CSE" />
              <span className="batch-badge">ENGLISH / मराठी / हिंदी</span>
            </div>
            <div className="batch-body">
              <h3>UPSC CSE Integrated Courses</h3>
              <p>Complete Prelims + Mains + Interview coverage with Essay module, NCERT foundation, and 45+ Full-Length Tests.</p>
              <div className="batch-actions">
                <Link to="/upsc-courses" className="btn-batch-enroll" style={{ textAlign: 'center', textDecoration: 'none' }}>View UPSC Page</Link>
                <button className="btn-enroll" onClick={() => onOpenEnroll('UPSC CSE 2026-27')}>Enroll</button>
              </div>
            </div>
          </div>

          <div className="batch-card">
            <div className="batch-img-wrap">
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80" alt="MPSC Rajyaseva" />
              <span className="batch-badge">NEW DESCRIPTIVE PATTERN</span>
            </div>
            <div className="batch-body">
              <h3>MPSC Rajyaseva Courses</h3>
              <p>Aligned with the latest descriptive MPSC pattern. Special focus on Maharashtra History, Geography &amp; Economy.</p>
              <div className="batch-actions">
                <Link to="/mpsc-courses" className="btn-batch-enroll" style={{ textAlign: 'center', textDecoration: 'none' }}>View MPSC Page</Link>
                <button className="btn-enroll" onClick={() => onOpenEnroll('MPSC Rajyaseva 2026-27')}>Enroll</button>
              </div>
            </div>
          </div>

          <div className="batch-card">
            <div className="batch-img-wrap">
              <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80" alt="MPSC Combine" />
              <span className="batch-badge">PSI • STI • ASO</span>
            </div>
            <div className="batch-body">
              <h3>MPSC Combine (Group B &amp; C)</h3>
              <p>8-Month intensive batch for PSI, STI, ASO &amp; Clerk-Typist with weekly speed tests and PYQ analysis.</p>
              <div className="batch-actions">
                <Link to="/mpsc-combine" className="btn-batch-enroll" style={{ textAlign: 'center', textDecoration: 'none' }}>View Combine Page</Link>
                <button className="btn-enroll" onClick={() => onOpenEnroll('MPSC Combine Group B & C')}>Enroll</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-Time Campus, Classroom & Study Environment Gallery */}
      <section className="section-wrap" style={{ paddingTop: '10px' }}>
        <div className="section-header">
          <span className="section-tag">CAMPUS &amp; LEARNING ENVIRONMENT</span>
          <h2>Inside SETU IAS Academic Ecosystem</h2>
          <p>Modern digital classrooms, 24x7 reading libraries, personal mentorship desks, and all-Maharashtra mock test centres.</p>
        </div>

        <div className="campus-gallery-grid">
          <div className="campus-photo-card">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" alt="Interactive Classroom Lectures" />
            <div className="campus-photo-caption">
              <span className="new-pill">SMART CLASSROOMS</span>
              <h4>Interactive Concept-Building Lectures</h4>
            </div>
          </div>
          <div className="campus-photo-card">
            <img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80" alt="24x7 Reading Library" />
            <div className="campus-photo-caption">
              <span className="new-pill">ABHYASIKA LIBRARY</span>
              <h4>Dedicated Silent Reading Hall &amp; Book House</h4>
            </div>
          </div>
          <div className="campus-photo-card">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" alt="1-on-1 Mentorship Desk" />
            <div className="campus-photo-caption">
              <span className="new-pill">PERSONAL MENTORSHIP</span>
              <h4>1-on-1 Mains Copy Review &amp; DAF Strategy</h4>
            </div>
          </div>
          <div className="campus-photo-card">
            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80" alt="Mock Test & Interview Panel" />
            <div className="campus-photo-caption">
              <span className="new-pill">TEST SERIES &amp; INTERVIEW</span>
              <h4>Real Exam-Hall Simulation &amp; Officer Panel Mocks</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Fast Moving Motivational Banner */}
      <section className="motivation-banner">
        <div className="motivation-bg"></div>
        <div className="motivation-overlay"></div>
        <div className="motivation-content">
          <blockquote>“Be so good that the system cannot ignore your dedication. Every officer was once a determined aspirant who refused to quit.”</blockquote>
          <p style={{ color: '#FCD34D', fontWeight: 700, fontSize: '1.05rem' }}>— SETU IAS Academic Mentorship Desk</p>
          <div style={{ marginTop: '24px' }}>
            <button className="btn-primary-lg" onClick={() => onOpenEnroll('UPSC CSE 2026-27')}>
              Start Your Officer Journey Today
            </button>
          </div>
        </div>
      </section>

      {/* Toppers Hall of Fame */}
      <section className="section-wrap">
        <div className="section-header">
          <span className="section-tag">HALL OF FAME</span>
          <h2>What Our Successful Officers Say</h2>
          <p>Real journeys of determination, discipline, and right guidance at SETU IAS.</p>
        </div>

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
      </section>
    </div>
  );
}
