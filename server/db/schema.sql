CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY,
  date_label VARCHAR(50) NOT NULL,
  tag VARCHAR(60) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS youtube_videos (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  faculty VARCHAR(150) NOT NULL,
  time_label VARCHAR(80) NOT NULL,
  youtube_url TEXT NOT NULL,
  video_id VARCHAR(32) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS toppers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  rank_label VARCHAR(180) NOT NULL,
  photo_url TEXT NOT NULL,
  quote TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS student_leads (
  id SERIAL PRIMARY KEY,
  student_name VARCHAR(150) NOT NULL,
  student_phone VARCHAR(20) NOT NULL,
  student_course VARCHAR(150) NOT NULL,
  student_medium VARCHAR(80) NOT NULL,
  source_form VARCHAR(100) NOT NULL,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);
