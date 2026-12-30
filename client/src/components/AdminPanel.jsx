import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, PlusCircle, Trash2, ArrowLeft, Youtube, Bell, Award, LogOut, ExternalLink, Database, KeyRound } from 'lucide-react';

export default function AdminPanel({ portalData, onRefreshPortal }) {
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'https://setu-ias-acadamy-server.vercel.app';
  const [token, setToken] = useState(() => sessionStorage.getItem('setu_pg_admin_token') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [forgotMode, setForgotMode] = useState(false);
  const [recoveryId, setRecoveryId] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [activeTab, setActiveTab] = useState('announcements');
  const [loading, setLoading] = useState(false);

  const [annForm, setAnnForm] = useState({ date: '', tag: 'NEW UPDATE', title: '', desc: '' });
  const [vidForm, setVidForm] = useState({ title: '', faculty: 'SETU IAS Faculty', time: 'Just Now', youtubeUrl: '' });
  const [topForm, setTopForm] = useState({ name: '', rank: '', photo: '', quote: '' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('resetToken');
    if (t) setResetToken(t);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');
    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password: password.trim() })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        sessionStorage.setItem('setu_pg_admin_token', data.token);
        setToken(data.token);
        return;
      }
      setError(data.error || 'Invalid Admin Username or Password.');
    } catch {
      setError('Server la connect hot nahi. Thodya velane parat try kar.');
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');
    setLoading(true);
    try {
      await fetch(`${API_URL}/api/admin/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: recoveryId.trim().toLowerCase() })
      });
    } catch {}
    setLoading(false);
    setStatusMsg('Ha email owner cha asel, tar password reset link tya email var pathavli ahe. Inbox ani Spam check kar.');
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');
    if (newPassword.length < 8) {
      setError('Password kiman 8 aksharancha thev.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Donhi password sarkhe nahit.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, newPassword })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMsg('Password badalla ahe. Ata navin password ne login kar.');
        setResetToken('');
        setNewPassword('');
        setConfirmPassword('');
        window.history.replaceState({}, '', '/owner-console');
      } else {
        setError(data.error || 'Reset link expire zali ahe. Parat Forgot Password kar.');
      }
    } catch {
      setError('Server la connect hot nahi. Thodya velane parat try kar.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/api/admin/logout`, {
        method: 'POST',
        headers: { 'x-admin-token': token }
      });
    } catch {}
    sessionStorage.removeItem('setu_pg_admin_token');
    setToken('');
    navigate('/');
  };

  const handleImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setTopForm((prev) => ({ ...prev, photo: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const addAnnouncement = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/announcements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify(annForm)
      });
      if (res.ok) {
        setAnnForm({ date: '', tag: 'NEW UPDATE', title: '', desc: '' });
        await onRefreshPortal();
        alert('Latest Announcement saved & published live!');
      } else {
        alert('Save Fail zala! Backend / Token check kar.');
      }
    } catch {
      alert('Backend la connect hot nahi! VITE_API_URL check kar.');
    } finally {
      setLoading(false);
    }
  };

  const deleteAnnouncement = async (id) => {
    if (!confirm('Delete karaycha ka?')) return;
    const res = await fetch(`${API_URL}/api/announcements/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    if (!res.ok) alert('Delete Fail zala! Token / Backend check kar.');
    await onRefreshPortal();
  };

  const addVideo = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/videos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify(vidForm)
      });
      if (res.ok) {
        setVidForm({ title: '', faculty: 'SETU IAS Faculty', time: 'Just Now', youtubeUrl: '' });
        await onRefreshPortal();
        alert('Latest YouTube Video saved & published live!');
      } else {
        alert('Save Fail zala! Backend / Token check kar.');
      }
    } catch {
      alert('Backend la connect hot nahi! VITE_API_URL check kar.');
    } finally {
      setLoading(false);
    }
  };

  const deleteVideo = async (id) => {
    if (!confirm('Delete karaycha ka?')) return;
    const res = await fetch(`${API_URL}/api/videos/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    if (!res.ok) alert('Delete Fail zala! Token / Backend check kar.');
    await onRefreshPortal();
  };

  const addTopper = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/toppers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify(topForm)
      });
      if (res.ok) {
        setTopForm({ name: '', rank: '', photo: '', quote: '' });
        await onRefreshPortal();
        alert('Student Result saved & published live!');
      } else {
        alert('Save Fail zala! Backend / Token check kar.');
      }
    } catch {
      alert('Backend la connect hot nahi! VITE_API_URL check kar.');
    } finally {
      setLoading(false);
    }
  };

  const deleteTopper = async (id) => {
    if (!confirm('Delete karaycha ka?')) return;
    const res = await fetch(`${API_URL}/api/toppers/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token }
    });
    if (!res.ok) alert('Delete Fail zala! Token / Backend check kar.');
    await onRefreshPortal();
  };

  if (!token) {
    return (
      <div className="admin-login-screen">
        <div className="admin-login-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <Lock size={24} color="#F59E0B" />
            <h2 style={{ color: '#F59E0B', fontSize: '1.45rem' }}>Owner Security Vault</h2>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '0.86rem', marginBottom: '20px' }}>
            Authorized login for SETU IAS Admin Console.
          </p>

          {resetToken ? (
            <form onSubmit={handleResetSubmit}>
              <label className="admin-lbl">New Password</label>
              <input type="password" className="admin-inp" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" required />
              <label className="admin-lbl">Confirm New Password</label>
              <input type="password" className="admin-inp" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Parat toch password tak" required />
              <button type="submit" disabled={loading} className="btn-enroll" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                {loading ? 'Saving...' : 'Set New Password'}
              </button>
              {statusMsg && <p style={{ color: '#10B981', marginTop: '12px', fontWeight: 600, fontSize: '0.84rem' }}>{statusMsg}</p>}
              {error && <p style={{ color: '#EF4444', marginTop: '12px', fontWeight: 700, fontSize: '0.85rem' }}>{error}</p>}
            </form>
          ) : !forgotMode ? (
            <form onSubmit={handleLogin}>
              <label className="admin-lbl">Admin Username</label>
              <input type="text" className="admin-inp" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter admin username" required />
              <label className="admin-lbl">Admin Password</label>
              <input type="password" className="admin-inp" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
                <button type="button" onClick={() => { setForgotMode(true); setError(''); setStatusMsg(''); }} style={{ background: 'transparent', border: 'none', color: '#F59E0B', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <KeyRound size={14} /> Forgot Password?
                </button>
              </div>
              <button type="submit" className="btn-enroll" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                Unlock Console
              </button>
              {statusMsg && <p style={{ color: '#10B981', marginTop: '12px', fontWeight: 600, fontSize: '0.84rem' }}>{statusMsg}</p>}
              {error && <p style={{ color: '#EF4444', marginTop: '12px', fontWeight: 700, fontSize: '0.85rem' }}>{error}</p>}
            </form>
          ) : (
            <form onSubmit={handleForgotSubmit}>
              <label className="admin-lbl">Owner Email</label>
              <input type="email" className="admin-inp" value={recoveryId} onChange={(e) => setRecoveryId(e.target.value)} placeholder="Enter owner email" required />
              <button type="submit" disabled={loading} className="btn-enroll" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
              {statusMsg && <p style={{ color: '#10B981', marginTop: '12px', fontWeight: 600, fontSize: '0.84rem', lineHeight: 1.5 }}>{statusMsg}</p>}
              {error && <p style={{ color: '#EF4444', marginTop: '12px', fontWeight: 700, fontSize: '0.85rem' }}>{error}</p>}
              <button type="button" onClick={() => { setForgotMode(false); setError(''); setStatusMsg(''); }} style={{ marginTop: '14px', background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer', fontSize: '0.84rem', textDecoration: 'underline' }}>
                Back to Login
              </button>
            </form>
          )}

          <button onClick={() => navigate('/')} style={{ marginTop: '18px', background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem' }}>
            <ArrowLeft size={15} /> Return to Public Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-topbar">
        <div>
          <h2 style={{ color: '#F59E0B', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={20} /> SETU IAS — Admin Control Console
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#94A3B8' }}>
            Update Latest Announcements, Latest YouTube Video &amp; Student Result Only
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/')} className="btn-enroll" style={{ background: '#10B981', color: '#fff' }}>
            <ExternalLink size={16} /> Back to Live Website
          </button>
          <button onClick={handleLogout} className="btn-enroll" style={{ background: '#334155', color: '#fff' }}>
            <LogOut size={16} /> Lock &amp; Logout
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button className={`admin-tab ${activeTab === 'announcements' ? 'active' : ''}`} onClick={() => setActiveTab('announcements')}>
          <Bell size={16} /> Latest Announcements ({portalData.announcements.length})
        </button>
        <button className={`admin-tab ${activeTab === 'videos' ? 'active' : ''}`} onClick={() => setActiveTab('videos')}>
          <Youtube size={16} /> Latest YouTube Video ({portalData.videos.length})
        </button>
        <button className={`admin-tab ${activeTab === 'toppers' ? 'active' : ''}`} onClick={() => setActiveTab('toppers')}>
          <Award size={16} /> Student Result ({portalData.toppers.length})
        </button>
      </div>

      {activeTab === 'announcements' && (
        <div className="admin-grid">
          <div className="admin-card">
            <h3><PlusCircle size={18} /> Publish Latest Announcement</h3>
            <form onSubmit={addAnnouncement}>
              <label className="admin-lbl">Date (e.g. 15 DEC 2026)</label>
              <input className="admin-inp" required value={annForm.date} onChange={(e) => setAnnForm({ ...annForm, date: e.target.value })} placeholder="15 DEC 2026" />
              <label className="admin-lbl">Badge Tag</label>
              <input className="admin-inp" required value={annForm.tag} onChange={(e) => setAnnForm({ ...annForm, tag: e.target.value })} placeholder="NEW UPDATE" />
              <label className="admin-lbl">Headline</label>
              <input className="admin-inp" required value={annForm.title} onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })} placeholder="Enter announcement title" />
              <label className="admin-lbl">Description</label>
              <textarea className="admin-inp" rows="3" required value={annForm.desc} onChange={(e) => setAnnForm({ ...annForm, desc: e.target.value })} placeholder="Enter details" />
              <button type="submit" disabled={loading} className="btn-enroll" style={{ width: '100%', justifyContent: 'center' }}>
                {loading ? 'Saving...' : 'Save & Publish Live'}
              </button>
            </form>
          </div>
          <div className="admin-card">
            <h3>Published Announcements</h3>
            {portalData.announcements.map((a) => (
              <div key={a.id} className="admin-item-row">
                <div>
                  <span style={{ color: '#F59E0B', fontSize: '0.76rem', fontWeight: 800 }}>{a.date} • {a.tag}</span>
                  <div style={{ fontWeight: 700 }}>{a.title}</div>
                </div>
                <button onClick={() => deleteAnnouncement(a.id)} className="btn-del"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'videos' && (
        <div className="admin-grid">
          <div className="admin-card">
            <h3><Youtube size={18} /> Update Latest YouTube Video</h3>
            <form onSubmit={addVideo}>
              <label className="admin-lbl">Lecture Title</label>
              <input className="admin-inp" required value={vidForm.title} onChange={(e) => setVidForm({ ...vidForm, title: e.target.value })} placeholder="e.g. Indian Polity Fundamental Rights" />
              <label className="admin-lbl">Faculty / Channel Name</label>
              <input className="admin-inp" required value={vidForm.faculty} onChange={(e) => setVidForm({ ...vidForm, faculty: e.target.value })} />
              <label className="admin-lbl">Time Label</label>
              <input className="admin-inp" required value={vidForm.time} onChange={(e) => setVidForm({ ...vidForm, time: e.target.value })} />
              <label className="admin-lbl">YouTube Video Link (Paste full URL or Video ID)</label>
              <input className="admin-inp" required value={vidForm.youtubeUrl} onChange={(e) => setVidForm({ ...vidForm, youtubeUrl: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." />
              <button type="submit" disabled={loading} className="btn-enroll" style={{ width: '100%', justifyContent: 'center' }}>
                {loading ? 'Saving...' : 'Save & Embed YouTube Video'}
              </button>
            </form>
          </div>
          <div className="admin-card">
            <h3>Published YouTube Videos</h3>
            {portalData.videos.map((v) => (
              <div key={v.id} className="admin-item-row">
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <img src={`https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg`} alt={v.title} style={{ width: '84px', height: '54px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{v.title}</div>
                    <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{v.faculty} • ID: {v.videoId}</div>
                  </div>
                </div>
                <button onClick={() => deleteVideo(v.id)} className="btn-del"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'toppers' && (
        <div className="admin-grid">
          <div className="admin-card">
            <h3><PlusCircle size={18} /> Update Student Result</h3>
            <form onSubmit={addTopper}>
              <label className="admin-lbl">Student Full Name</label>
              <input className="admin-inp" required value={topForm.name} onChange={(e) => setTopForm({ ...topForm, name: e.target.value })} placeholder="e.g. Snehal Patil" />
              <label className="admin-lbl">Rank / Selection Post</label>
              <input className="admin-inp" required value={topForm.rank} onChange={(e) => setTopForm({ ...topForm, rank: e.target.value })} placeholder="e.g. AIR 45 • UPSC CSE" />
              <label className="admin-lbl">Upload Student Photo from PC</label>
              <input type="file" accept="image/*" className="admin-inp" onChange={handleImageFile} />
              <label className="admin-lbl">Result Note / Quote</label>
              <textarea className="admin-inp" rows="3" required value={topForm.quote} onChange={(e) => setTopForm({ ...topForm, quote: e.target.value })} placeholder="Student result feedback..." />
              <button type="submit" disabled={loading} className="btn-enroll" style={{ width: '100%', justifyContent: 'center' }}>
                {loading ? 'Saving...' : 'Save Student Result'}
              </button>
            </form>
          </div>
          <div className="admin-card">
            <h3>Published Student Results</h3>
            {portalData.toppers.map((t) => (
              <div key={t.id} className="admin-item-row">
                <div>
                  <strong>{t.name}</strong> <span style={{ color: '#F59E0B', fontSize: '0.82rem' }}>({t.rank})</span>
                  <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>{t.quote.slice(0, 75)}...</div>
                </div>
                <button onClick={() => deleteTopper(t.id)} className="btn-del"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
