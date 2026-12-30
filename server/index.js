import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { pool, initDatabase } from './db/db.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const activeAdminTokens = new Set();

function extractYouTubeId(urlOrId) {
  if (!urlOrId) return 'LXb3EKWsInQ';
  const clean = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) return clean;
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = clean.match(regExp);
  return match ? match[1] : 'LXb3EKWsInQ';
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex').toLowerCase();
}

async function ensureAdminSettings() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_settings (
      id INTEGER PRIMARY KEY,
      password_hash TEXT,
      reset_token_hash TEXT,
      reset_expires_at TIMESTAMPTZ
    )
  `);
  await pool.query(
    'INSERT INTO admin_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING'
  );
}

async function getAdminPasswordHash() {
  await ensureAdminSettings();
  const result = await pool.query('SELECT password_hash FROM admin_settings WHERE id = 1');
  const dbHash = result.rows[0]?.password_hash;
  if (dbHash) return dbHash.trim().toLowerCase();
  return (process.env.ADMIN_PASSWORD_HASH || '').trim().toLowerCase();
}

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || !activeAdminTokens.has(token)) {
    return res.status(401).json({ error: 'Unauthorized Admin Access' });
  }
  next();
}

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'PostgreSQL Connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    const expectedUser = (process.env.ADMIN_USERNAME || 'setuowner').trim();
    const cleanUser = String(username || '').trim();
    const cleanPass = String(password || '').trim();
    const expectedHash = await getAdminPasswordHash();
    const incomingHash = sha256(cleanPass);

    if (cleanUser === expectedUser && expectedHash && incomingHash === expectedHash) {
      const token = crypto.randomBytes(24).toString('hex');
      activeAdminTokens.add(token);
      return res.json({ success: true, token });
    }
    return res.status(401).json({ success: false, error: 'Invalid Admin Username or Password' });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Login server error. Thodya velane try kar.' });
  }
});

app.post('/api/admin/forgot-password', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const ownerEmail = (process.env.OWNER_EMAIL || '').trim().toLowerCase();

  // Email owner cha nasla tari toch message, jenekarun owner email konala kalnar nahi
  if (!email || !ownerEmail || email !== ownerEmail) {
    return res.json({ success: true });
  }

  try {
    await ensureAdminSettings();
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    await pool.query(
      'UPDATE admin_settings SET reset_token_hash = $1, reset_expires_at = $2 WHERE id = 1',
      [sha256(resetToken), expiresAt]
    );

    const clientUrl = (process.env.CLIENT_URL || 'https://setu-ias-acadamy.vercel.app').replace(/\/$/, '');
    const resetLink = `${clientUrl}/owner-console?resetToken=${resetToken}`;

    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || 'SETU IAS <onboarding@resend.dev>',
        to: [ownerEmail],
        subject: 'SETU IAS Admin Password Reset',
        html: `
          <p>SETU IAS admin password reset karnyasathi khalchya link var click kar:</p>
          <p><a href="${resetLink}">Reset Password</a></p>
          <p>Hi link fakta 30 minute chalu asel.</p>
          <p>Tu hi request keli nasel, tar ha email ignore kar. Tuza password badalnār nahi.</p>
        `
      })
    });

    if (!mailRes.ok) {
      console.error('Reset email failed:', await mailRes.text());
    }
  } catch (err) {
    console.error('Forgot password error:', err.message);
  }

  return res.json({ success: true });
});

app.post('/api/admin/reset-password', async (req, res) => {
  try {
    const token = String(req.body?.token || '').trim();
    const newPassword = String(req.body?.newPassword || '').trim();

    if (!token || newPassword.length < 8) {
      return res.status(400).json({ success: false, error: 'Password kiman 8 aksharancha thev.' });
    }

    await ensureAdminSettings();
    const result = await pool.query(
      'SELECT reset_token_hash, reset_expires_at FROM admin_settings WHERE id = 1'
    );
    const row = result.rows[0];

    if (
      !row?.reset_token_hash ||
      row.reset_token_hash !== sha256(token) ||
      !row.reset_expires_at ||
      new Date(row.reset_expires_at) < new Date()
    ) {
      return res.status(400).json({ success: false, error: 'Reset link expire zali ahe. Parat Forgot Password kar.' });
    }

    await pool.query(
      'UPDATE admin_settings SET password_hash = $1, reset_token_hash = NULL, reset_expires_at = NULL WHERE id = 1',
      [sha256(newPassword)]
    );

    activeAdminTokens.clear();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Password reset zala nahi. Parat try kar.' });
  }
});

app.post('/api/admin/logout', (req, res) => {
  const token = req.headers['x-admin-token'];
  if (token) activeAdminTokens.delete(token);
  res.json({ success: true });
});

app.get('/api/portal', async (req, res) => {
  try {
    const [annRes, vidRes, topRes] = await Promise.all([
      pool.query('SELECT id, date_label AS date, tag, title, description AS desc FROM announcements ORDER BY id DESC'),
      pool.query('SELECT id, title, faculty, time_label AS time, youtube_url AS "youtubeUrl", video_id AS "videoId" FROM youtube_videos ORDER BY id DESC'),
      pool.query('SELECT id, name, rank_label AS rank, photo_url AS photo, quote FROM toppers ORDER BY id DESC')
    ]);
    res.json({
      announcements: annRes.rows,
      videos: vidRes.rows,
      toppers: topRes.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/announcements', requireAdmin, async (req, res) => {
  const { date, tag, title, desc } = req.body;
  const result = await pool.query(
    'INSERT INTO announcements (date_label, tag, title, description) VALUES ($1, $2, $3, $4) RETURNING id, date_label AS date, tag, title, description AS desc',
    [date, tag, title, desc]
  );
  res.status(201).json(result.rows[0]);
});

app.delete('/api/announcements/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM announcements WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.post('/api/videos', requireAdmin, async (req, res) => {
  const { title, faculty, time, youtubeUrl } = req.body;
  const videoId = extractYouTubeId(youtubeUrl);
  const result = await pool.query(
    'INSERT INTO youtube_videos (title, faculty, time_label, youtube_url, video_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, title, faculty, time_label AS time, youtube_url AS "youtubeUrl", video_id AS "videoId"',
    [title, faculty, time, youtubeUrl, videoId]
  );
  res.status(201).json(result.rows[0]);
});

app.delete('/api/videos/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM youtube_videos WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.post('/api/toppers', requireAdmin, async (req, res) => {
  const { name, rank, photo, quote } = req.body;
  const photoUrl = photo || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80';
  const result = await pool.query(
    'INSERT INTO toppers (name, rank_label, photo_url, quote) VALUES ($1, $2, $3, $4) RETURNING id, name, rank_label AS rank, photo_url AS photo, quote',
    [name, rank, photoUrl, quote]
  );
  res.status(201).json(result.rows[0]);
});

app.delete('/api/toppers/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM toppers WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.post('/api/leads', async (req, res) => {
  try {
    const { name, phone, course, medium, source } = req.body;
    const result = await pool.query(
      'INSERT INTO student_leads (student_name, student_phone, student_course, student_medium, source_form) VALUES ($1, $2, $3, $4, $5) RETURNING id, student_name AS name, student_phone AS phone, student_course AS course, student_medium AS medium, source_form AS source, submitted_at AS date',
      [name, phone, course, medium, source]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Lead save zala nahi' });
  }
});

app.get('/api/leads', requireAdmin, async (req, res) => {
  const result = await pool.query(
    'SELECT id, student_name AS name, student_phone AS phone, student_course AS course, student_medium AS medium, source_form AS source, submitted_at AS date FROM student_leads ORDER BY id DESC'
  );
  res.json(result.rows);
});

app.delete('/api/leads', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM student_leads');
  res.json({ success: true });
});

initDatabase()
  .then(async () => {
    await ensureAdminSettings();
    app.listen(PORT, () => {
      console.log(`SETU IAS PostgreSQL API Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize PostgreSQL database:', err.message);
    process.exit(1);
  });
