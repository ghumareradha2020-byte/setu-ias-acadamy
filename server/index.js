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

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  const expectedUser = (process.env.ADMIN_USERNAME || 'setuowner').trim();
  const expectedPass = 'SetuAdmin@9699';
  const expectedHash = (process.env.ADMIN_PASSWORD_HASH || 'ddb10b67c37ea5bb093f30274f78b0f02e0a42bca406b7c6e78611e91c6bd883').trim().toLowerCase();
  const cleanUser = String(username || '').trim();
  const cleanPass = String(password || '').trim();
  const incomingHash = crypto.createHash('sha256').update(cleanPass).digest('hex').toLowerCase();

  if (cleanUser === expectedUser && (cleanPass === expectedPass || incomingHash === expectedHash)) {
    const token = crypto.randomBytes(24).toString('hex');
    activeAdminTokens.add(token);
    return res.json({ success: true, token });
  }
  return res.status(401).json({ success: false, error: 'Invalid Admin Username or Password' });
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
  const { name, phone, course, medium, source } = req.body;
  const result = await pool.query(
    'INSERT INTO student_leads (student_name, student_phone, student_course, student_medium, source_form) VALUES ($1, $2, $3, $4, $5) RETURNING id, student_name AS name, student_phone AS phone, student_course AS course, student_medium AS medium, source_form AS source, submitted_at AS date',
    [name, phone, course, medium, source]
  );
  res.status(201).json(result.rows[0]);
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
  .then(() => {
    app.listen(PORT, () => {
      console.log(`SETU IAS PostgreSQL API Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize PostgreSQL database:', err.message);
    process.exit(1);
  });
