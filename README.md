# SETU IAS Academy — Multi-Page React + PostgreSQL Portal (16 Pages)

## What's Included
1. **Clean Dropdown & Mega-Menu Header (`client/src/components/Header.jsx`)**
   - **Home** (`/`)
   - **About Us** dropdown (6 separate pages):
     - Our Founders (`/our-founders`)
     - Why Choose SETU IAS Academy (`/why-choose-us`)
     - Our Branches & Centres (`/branches`)
     - SETU Book House (`/book-house`)
     - Our Faculty (`/faculty`)
     - Publications (`/publications`)
   - **Current Affairs** (`/current-affairs`)
   - **Admissions** 3-column Mega-Dropdown (`/admissions` — Online Batches, Offline+Online Hybrid, Offline Batches)
   - **Programmes** dropdown (3 separate pages):
     - UPSC Courses (`/upsc-courses`)
     - MPSC Courses (`/mpsc-courses`)
     - MPSC Combine Group B & C (`/mpsc-combine`)
   - **Results** dropdown (2 separate pages):
     - Recent Selections (`/recent-selections`)
     - Topper's Talk (`/toppers-talk`)
   - **Test Series** (`/test-series`)
   - **Contact Us** (`/contact`) + **Get Started** button
2. **Hidden Admin Console on a Separate Page (`/owner-console`)**
   - Accessible silently via the **subtle lock symbol** in the bottom-right footer (no text label).
   - **Username:** `setuowner`
   - **Password:** `SetuAdmin@9699`
3. **PostgreSQL + Express Backend (`server/`)**
   - Auto-creates tables (`announcements`, `youtube_videos`, `toppers`, `student_leads`) in `setuias_db`.

## How to Run
### Terminal 1 (PostgreSQL Backend)
```powershell
cd server
npm install
npm start
```
### Terminal 2 (React Multi-Page Frontend)
```powershell
cd client
npm install
npm run dev
```
