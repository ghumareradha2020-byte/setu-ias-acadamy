import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Phone, MessageCircle, X } from 'lucide-react';
import { FALLBACK_PORTAL_DATA } from './data/pagesData';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SubPage from './pages/SubPage';
import AdminPanel from './components/AdminPanel';
import { applySiteTranslation } from './utils/translator';

const SUBPAGE_ROUTES = [
  '/our-founders',
  '/why-choose-us',
  '/branches',
  '/book-house',
  '/faculty',
  '/publications',
  '/current-affairs',
  '/admissions',
  '/upsc-courses',
  '/mpsc-courses',
  '/mpsc-combine',
  '/recent-selections',
  '/toppers-talk',
  '/test-series',
  '/contact'
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'https://setu-ias-academy-server.vercel.app';
  const [lang, setLang] = useState(() => localStorage.getItem('setu_ias_lang') || 'en');
  const [portalData, setPortalData] = useState(FALLBACK_PORTAL_DATA);
  const [dbConnected, setDbConnected] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('UPSC CSE 2026-27');

  const fetchPortalFromPostgres = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/portal`);
      if (res.ok) {
        const data = await res.json();
        setPortalData({
          announcements: Array.isArray(data.announcements) ? data.announcements : FALLBACK_PORTAL_DATA.announcements,
          videos: Array.isArray(data.videos) ? data.videos : FALLBACK_PORTAL_DATA.videos,
          toppers: Array.isArray(data.toppers) ? data.toppers : FALLBACK_PORTAL_DATA.toppers
        });
        setDbConnected(true);
      }
    } catch {
      setDbConnected(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchPortalFromPostgres();
  }, [fetchPortalFromPostgres]);

  useEffect(() => {
    localStorage.setItem('setu_ias_lang', lang);
    document.documentElement.lang = lang;
    const timer = setTimeout(() => {
      applySiteTranslation(lang);
    }, 90);
    return () => clearTimeout(timer);
  }, [lang, location.pathname, portalData, modalOpen]);

  const openModalWithCourse = (course = 'UPSC CSE 2026-27') => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  const handleFormSubmit = async (e, sourceLabel) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      name: formData.get('student_name'),
      phone: formData.get('student_phone'),
      course: formData.get('student_course'),
      medium: formData.get('student_medium'),
      source: sourceLabel
    };

    try {
      await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch {
      console.warn('Backend offline; showing confirmation anyway.');
    }

    alert(`Thank you ${payload.name}! Your appointment for ${payload.course} (${payload.medium}) is confirmed. Our counsellor (+91 9404982490) will contact you shortly.`);
    e.target.reset();
    setModalOpen(false);
  };

  // Separate Page for Admin Console (/owner-console)
  if (location.pathname === '/owner-console') {
    return <AdminPanel portalData={portalData} onRefreshPortal={fetchPortalFromPostgres} />;
  }

  return (
    <div key={location.pathname}>
      <ScrollToTop />
      <Header lang={lang} setLang={setLang} onOpenEnroll={openModalWithCourse} onOpenAdmin={() => navigate('/owner-console')} />

      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <HomePage
              key="home"
              portalData={portalData}
              dbConnected={dbConnected}
              onOpenEnroll={openModalWithCourse}
              onFormSubmit={handleFormSubmit}
            />
          }
        />
        {SUBPAGE_ROUTES.map((routePath) => {
          const key = routePath.replace(/^\//, '');
          return (
            <Route
              key={key}
              path={routePath}
              element={
                <SubPage
                  key={key}
                  pageKey={key}
                  portalData={portalData}
                  onOpenEnroll={openModalWithCourse}
                />
              }
            />
          );
        })}
      </Routes>

      <Footer onOpenEnroll={openModalWithCourse} />

      {/* Floating WhatsApp & Call Buttons (+91 9404982490) */}
      <div className="floating-contact">
        <a
          href="https://wa.me/919404982490?text=Hello%20SETU%20IAS,%20I%20want%20details%20about%20UPSC/MPSC%20admissions."
          target="_blank"
          rel="noreferrer"
          className="float-btn float-whatsapp"
        >
          <MessageCircle size={18} /> WhatsApp: 9404982490
        </a>
        <a href="tel:+919404982490" className="float-btn float-call">
          <Phone size={18} /> Call: +91 9404982490
        </a>
      </div>

      {/* Book An Appointment / Admission Guidance Popup Modal (Opens ONLY on button click) */}
      {modalOpen && (
        <div className="modal-backdrop show" onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}>
          <div className="modal-box">
            <div className="modal-banner">
              <button className="modal-close" onClick={() => setModalOpen(false)}><X size={18} /></button>
              <span style={{ background: '#F59E0B', color: '#061024', fontSize: '0.72rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                UPSC IAS / IPS / IFS • MPSC 2026-27
              </span>
              <h3 style={{ marginTop: '8px', fontSize: '1.35rem' }}>Guidance &amp; Mock Interview Programme 2026</h3>
              <p style={{ fontSize: '0.84rem', color: '#E2E8F0', marginTop: '4px' }}>
                Multiple Mock Sessions • DAF Analysis • Interaction with Officers &amp; Experts • Helpline: +91 9404982490
              </p>
            </div>
            <div className="modal-body">
              <form onSubmit={(e) => handleFormSubmit(e, 'Book An Appointment Modal')}>
                <div className="form-group">
                  <label>Student Full Name *</label>
                  <input type="text" name="student_name" className="form-control" placeholder="Enter your full name" required />
                </div>
                <div className="form-group">
                  <label>10-Digit Mobile / WhatsApp *</label>
                  <input type="tel" name="student_phone" pattern="[0-9]{10}" className="form-control" placeholder="10-digit mobile number" required />
                </div>
                <div className="form-group">
                  <label>Select Programme / Batch *</label>
                  <input type="text" name="student_course" className="form-control" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Preferred Medium *</label>
                  <select name="student_medium" className="form-control">
                    <option value="English Medium">English Medium</option>
                    <option value="Marathi Medium">मराठी माध्यम (Marathi)</option>
                    <option value="Hindi Medium">हिंदी माध्यम (Hindi)</option>
                  </select>
                </div>
                <button type="submit" className="btn-submit-full">BOOK AN APPOINTMENT</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
