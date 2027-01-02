import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Instagram, Send } from 'lucide-react';

export default function Footer({ onOpenEnroll }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px' }}>
            SETU <span style={{ color: '#F59E0B' }}>IAS</span>
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '16px' }}>
            SETU IAS Academy empowers UPSC and MPSC aspirants through structured mentorship, bilingual study material, and result-driven test series in Pune and across Maharashtra.
          </p>
          <p style={{ color: '#FCD34D', fontWeight: 800, fontSize: '1rem' }}>
            📞 Direct Helpline:{' '}
            <a href="tel:+919370494134" style={{ color: 'inherit', textDecoration: 'none' }}>
              +91 9370494134
            </a>
          </p>
          <p style={{ color: '#FCD34D', fontWeight: 800, fontSize: '1rem', marginTop: '8px' }}>
            ✉️{' '}
            <a href="mailto:Setuias19@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
              Setuias19@gmail.com
            </a>
          </p>

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px', flexWrap: 'wrap' }}>
            <a
              href="https://www.instagram.com/setuias?knvt=OXgxMGQ1Y2NlMjFq&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#E1306C',
                color: '#fff',
                padding: '10px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Instagram size={18} /> Instagram
            </a>

            <a
              href="https://t.me/setuias"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#229ED9',
                color: '#fff',
                padding: '10px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Send size={18} /> Telegram - SETU IAS
            </a>

            <a
              href="https://t.me/sumitsirnotes"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#229ED9',
                color: '#fff',
                padding: '10px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Send size={18} /> Telegram - Sumit Sir Notes
            </a>
          </div>
        </div>

        <div>
          <h4>About &amp; Programmes</h4>
          <ul>
            <li><Link to="/our-founders">Our Founders</Link></li>
            <li><Link to="/why-choose-us">Why Choose SETU IAS</Link></li>
            <li><Link to="/upsc-courses">UPSC CSE Courses</Link></li>
            <li><Link to="/mpsc-courses">MPSC Rajyaseva Courses</Link></li>
            <li><Link to="/mpsc-combine">MPSC Combine (Gr. B &amp; C)</Link></li>
          </ul>
        </div>

        <div>
          <h4>Student Resources</h4>
          <ul>
            <li><Link to="/current-affairs">Daily Current Affairs</Link></li>
            <li><Link to="/admissions">Admissions 2026-27</Link></li>
            <li><Link to="/test-series">All-India Test Series</Link></li>
            <li><Link to="/recent-selections">Recent Selections</Link></li>
            <li><Link to="/toppers-talk">Topper&apos;s Talk</Link></li>
          </ul>
        </div>

        <div>
          <h4>Campus &amp; Counselling</h4>
          <p style={{ fontSize: '0.88rem', marginBottom: '10px', lineHeight: 1.6 }}>
            📍{' '}
            <a
              href="https://share.google/BDigdJlwzZxx9dlUI"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'underline' }}
            >
              4th Floor, Gurukrupa Complex, Dnyaneshwar Paduka Chowk, The Unique Academy, S.No. 1179, Chh, Shivajinagar, Pune, Maharashtra 411005
            </a>
          </p>
          <p style={{ fontSize: '0.88rem', marginBottom: '10px' }}>
            📱 Call / WhatsApp:{' '}
            <strong>
              <a href="tel:+919370494134" style={{ color: 'inherit', textDecoration: 'none' }}>
                +91 9370494134
              </a>
            </strong>
          </p>
          <p style={{ fontSize: '0.88rem', marginBottom: '14px' }}>
            ✉️{' '}
            <a href="mailto:Setuias19@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
              Setuias19@gmail.com
            </a>
          </p>
          <button className="btn-enroll" onClick={() => onOpenEnroll('UPSC CSE 2026-27')}>Book Free Counselling</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 SETU IAS Academy. All Rights Reserved.</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span>Empowering Future Civil Servants of India 🇮🇳</span>
          <Link
            to="/owner-console"
            aria-label="Console"
            style={{
              color: '#334155',
              opacity: 0.45,
              display: 'inline-flex',
              alignItems: 'center',
              transition: 'opacity 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.45')}
          >
            <Lock size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
