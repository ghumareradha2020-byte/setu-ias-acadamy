import pg from 'pg';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const { Pool } = pg;

export const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || 'SETU',
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'Radha',
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function initDatabase() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
  await pool.query(schemaSql);

  const annCount = await pool.query('SELECT COUNT(*) FROM announcements');
  if (Number(annCount.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO announcements (date_label, tag, title, description) VALUES
      ('15 DEC 2026', 'ADMISSIONS OPEN', 'UPSC CSE & MPSC Rajyaseva 2027 Integrated Batch - Pune & Online', 'New morning & evening batches starting soon. Includes Prelims + Mains + Interview mentorship & printed study material.'),
      ('10 DEC 2026', 'ANSWER KEY & PDF', 'MPSC Prelims 2026 GS Paper-I Question Paper & Detailed Answer Key', 'Download complete set-wise solution PDF prepared by SETU IAS senior faculty.'),
      ('05 DEC 2026', 'TEST SERIES', 'UPSC Prelims 2026 GS-I Question Paper & Answer Key Capsule', '25 Full-Length + Subject-wise tests with All-Maharashtra ranking and personal discussion.')
    `);
  }

  const vidCount = await pool.query('SELECT COUNT(*) FROM youtube_videos');
  if (Number(vidCount.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO youtube_videos (title, faculty, time_label, youtube_url, video_id) VALUES
      ('Indian Constitution & Separation of Powers (सत्ताविभाजन) | Polity Simplified EP-05', 'SETU IAS Polity Desk', '1 Day Ago', 'https://www.youtube.com/watch?v=sKTmN8_42_c', 'sKTmN8_42_c'),
      ('UPSC & MPSC 2027 Complete Strategy, Booklist & 1-Year Study Timetable', 'Academic Director, SETU IAS', '3 Days Ago', 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'aqz-KE-bpKQ'),
      ('Daily The Hindu & Loksatta Editorial Analysis for Mains Answer Writing', 'Current Affairs Research Team', '5 Days Ago', 'https://www.youtube.com/watch?v=LXb3EKWsInQ', 'LXb3EKWsInQ')
    `);
  }

  const topCount = await pool.query('SELECT COUNT(*) FROM toppers');
  if (Number(topCount.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO toppers (name, rank_label, photo_url, quote) VALUES
      ('Aboli Naravane', 'AIR 78 • 1st in Maharashtra (UPSC)', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80', 'SETU IAS mentors gave crystal-clear direction on which books to read, daily answer writing, and mock interviews.'),
      ('Piyush Salunkhe', 'AIR 63 • IAS Officer', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80', 'From Prelims CSAT practice to Mains Ethics case studies, the structured test series kept me disciplined throughout.'),
      ('Trupti Dhodmise', 'MPSC State Rank 1 • Dy. Collector', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80', 'Bilingual notes in Marathi and English helped me bridge conceptual clarity effortlessly. Grateful to SETU IAS faculty.')
    `);
  }
}
