import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, GraduationCap, Menu, X } from 'lucide-react';

export default function Header({ lang, setLang, onOpenEnroll }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isAboutActive = ['/our-founders', '/why-choose-us', '/branches', '/book-house', '/faculty', '/publications'].includes(location.pathname);
  const isProgActive = ['/upsc-courses', '/mpsc-courses', '/mpsc-combine'].includes(location.pathname);
  const isResultsActive = ['/recent-selections', '/toppers-talk'].includes(location.pathname);

  return (
    <>
      {/* Top Moving Announcement Bar */}
      <div className="top-ticker">
        <span className="live-badge">
          <span className="pulse-dot"></span> LIVE NOW
        </span>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            <span>
              Expert Faculty • Live &amp; Recorded Classes • Comprehensive Study Material Included • Call/WhatsApp:{' '}
              <a href="tel:+919404982490" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 700 }}>
                +91 9404982490
              </a>
            </span>
            &nbsp;&nbsp;&nbsp;★&nbsp;&nbsp;&nbsp;
            <span>
              Enroll Today — New Online &amp; Offline Batch Starting Soon. Limited Seats Available! • Helpline:{' '}
              <a href="tel:+919404982490" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 700 }}>
                +91 9404982490
              </a>
            </span>
          </div>
        </div>
        <button className="ticker-enroll-btn" onClick={() => onOpenEnroll('UPSC CSE 2026-27')}>
          ENROLL NOW
        </button>
      </div>

      {/* Main White Header with Exact Dropdown Menu Structure */}
      <header className="navbar">
        <div className="nav-container">
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <div className="logo-emblem">
              <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="22" r="10" fill="#F59E0B" />
                <path d="M8 44C16 32 48 32 56 44" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M16 44V52M32 36V52M48 44V52" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M6 52H58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="brand-text">
              <h1>SETU <span>IAS</span></h1>
              <p>ACADEMY • UPSC &amp; MPSC</p>
            </div>
          </Link>

          {/* Desktop Navigation Bar */}
          <nav className="desktop-nav">
            <ul className="nav-links">
              <li>
                <NavLink to="/" end className={({ isActive }) => `nav-item-link ${isActive ? 'boxed-active' : ''}`}>
                  Home
                </NavLink>
              </li>

              {/* About Us Dropdown (6 Pages) */}
              <li className="nav-dropdown">
                <span className={`nav-item-link ${isAboutActive ? 'boxed-active' : ''}`}>
                  About Us <ChevronDown size={14} />
                </span>
                <div className="dropdown-menu">
                  <Link to="/our-founders">Our Founders</Link>
                  <Link to="/why-choose-us">Why Choose SETU IAS Academy</Link>
                  <Link to="/branches">Our Branches &amp; Centres</Link>
                  <Link to="/book-house">SETU Book House</Link>
                  <Link to="/faculty">Our Faculty</Link>
                  <Link to="/publications">Publications</Link>
                </div>
              </li>

              {/* Current Affairs */}
              <li>
                <NavLink to="/current-affairs" className={({ isActive }) => `nav-item-link ${isActive ? 'boxed-active' : ''}`}>
                  Current Affairs
                </NavLink>
              </li>

              {/* Admissions Mega-Dropdown (3 Columns) */}
              <li className="nav-dropdown">
                <NavLink to="/admissions" className={({ isActive }) => `nav-item-link ${isActive ? 'boxed-active' : ''}`}>
                  Admissions <ChevronDown size={14} />
                </NavLink>
                <div className="mega-dropdown-menu">
                  <div className="mega-col">
                    <h5>ONLINE BATCHES</h5>
                    <Link to="/admissions" onClick={() => onOpenEnroll('Online UPSC & MPSC GS - Marathi')}>Online UPSC &amp; MPSC GS - Marathi</Link>
                    <Link to="/admissions" onClick={() => onOpenEnroll('Online UPSC & MPSC GS - English')}>Online UPSC &amp; MPSC GS - English</Link>
                  </div>
                  <div className="mega-col">
                    <h5>OFFLINE + ONLINE (HYBRID)</h5>
                    <Link to="/upsc-courses">UPSC Optional Subjects</Link>
                    <Link to="/mpsc-courses">MPSC Optional Subjects</Link>
                    <Link to="/admissions">UPSC-MPSC 3 Years Integrated - Marathi</Link>
                    <Link to="/admissions">UPSC-MPSC 3 Years Integrated - English</Link>
                    <Link to="/admissions">IAS Foundation Course</Link>
                  </div>
                  <div className="mega-col">
                    <h5>OFFLINE BATCHES</h5>
                    <Link to="/upsc-courses">UPSC GS Batches - English</Link>
                    <Link to="/upsc-courses">UPSC GS Batches - Marathi</Link>
                    <Link to="/mpsc-courses">MPSC GS Batches - English</Link>
                    <Link to="/mpsc-courses">MPSC GS Batches - Marathi</Link>
                    <Link to="/mpsc-combine">Combine (Gr. B &amp; C) - Marathi</Link>
                    <Link to="/mpsc-combine">Combine (Gr. B &amp; C) - English</Link>
                  </div>
                </div>
              </li>

              {/* Programmes Dropdown (3 Pages) */}
              <li className="nav-dropdown">
                <span className={`nav-item-link ${isProgActive ? 'boxed-active' : ''}`}>
                  Programmes <ChevronDown size={14} />
                </span>
                <div className="dropdown-menu">
                  <Link to="/upsc-courses">UPSC Courses</Link>
                  <Link to="/mpsc-courses">MPSC Courses</Link>
                  <Link to="/mpsc-combine">MPSC Combine (Group B &amp; C)</Link>
                </div>
              </li>

              {/* Results Dropdown (2 Pages) */}
              <li className="nav-dropdown">
                <span className={`nav-item-link ${isResultsActive ? 'boxed-active' : ''}`}>
                  Results <ChevronDown size={14} />
                </span>
                <div className="dropdown-menu">
                  <Link to="/recent-selections">Recent Selections</Link>
                  <Link to="/toppers-talk">Topper&apos;s Talk</Link>
                </div>
              </li>

              {/* Test Series */}
              <li>
                <NavLink to="/test-series" className={({ isActive }) => `nav-item-link ${isActive ? 'boxed-active' : ''}`}>
                  Test Series
                </NavLink>
              </li>

              {/* Contact Us */}
              <li>
                <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
              </li>
            </ul>
          </nav>

          {/* Right Controls: Language Switcher + Get Started Button */}
          <div className="nav-actions">
            <div className="lang-switcher" title="Switch Language">
              <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
              <button className={`lang-btn ${lang === 'mr' ? 'active' : ''}`} onClick={() => setLang('mr')}>म</button>
              <button className={`lang-btn ${lang === 'hi' ? 'active' : ''}`} onClick={() => setLang('hi')}>हि</button>
            </div>

            <button className="btn-get-started" onClick={() => onOpenEnroll('UPSC CSE 2026-27')}>
              Get Started
            </button>

            <button className="mobile-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="mobile-nav-drawer">
            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/our-founders" onClick={() => setMobileOpen(false)}>About: Our Founders</Link>
            <Link to="/why-choose-us" onClick={() => setMobileOpen(false)}>About: Why Choose SETU IAS</Link>
            <Link to="/branches" onClick={() => setMobileOpen(false)}>About: Branches &amp; Centres</Link>
            <Link to="/book-house" onClick={() => setMobileOpen(false)}>About: Book House</Link>
            <Link to="/faculty" onClick={() => setMobileOpen(false)}>About: Our Faculty</Link>
            <Link to="/publications" onClick={() => setMobileOpen(false)}>About: Publications</Link>
            <Link to="/current-affairs" onClick={() => setMobileOpen(false)}>Current Affairs</Link>
            <Link to="/admissions" onClick={() => setMobileOpen(false)}>Admissions (Online / Hybrid / Offline)</Link>
            <Link to="/upsc-courses" onClick={() => setMobileOpen(false)}>Programmes: UPSC Courses</Link>
            <Link to="/mpsc-courses" onClick={() => setMobileOpen(false)}>Programmes: MPSC Courses</Link>
            <Link to="/mpsc-combine" onClick={() => setMobileOpen(false)}>Programmes: MPSC Combine (Gr. B &amp; C)</Link>
            <Link to="/recent-selections" onClick={() => setMobileOpen(false)}>Results: Recent Selections</Link>
            <Link to="/toppers-talk" onClick={() => setMobileOpen(false)}>Results: Topper&apos;s Talk</Link>
            <Link to="/test-series" onClick={() => setMobileOpen(false)}>Test Series</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
          </div>
        )}
      </header>
    </>
  );
}
