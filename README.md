# SIYS Website

Website for **Struggle Is Your Success (SIYS)**, a Black-led, human-centred nonprofit in Calgary that runs free entrepreneurship, mentorship and leadership programs for BIPOC, newcomer and underserved youth ages 14 to 25.

The site has four parts:

1. **Public website** – homepage, program application and volunteer sign-up
2. **Login** – separate entry points for students and staff
3. **Staff dashboard** – review applications, volunteers, students and events
4. **Student area** – the 5-week Dream It · Plan It · Build It units, worksheets and journal

> **Status: design preview (demo mode).** Everything works end to end in the browser, but no database is connected yet. See [Demo mode](#demo-mode) and [Connecting Supabase](#connecting-supabase).

**Live preview:** https://siys-official-website.vercel.app/

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Pages](#pages)
- [Demo mode](#demo-mode)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Design system](#design-system)
- [Deployment](#deployment)
- [Connecting Supabase](#connecting-supabase)
- [Privacy and youth safety](#privacy-and-youth-safety)
- [Before launch checklist](#before-launch-checklist)
- [Open questions for SIYS](#open-questions-for-siys)

---

## Tech stack

| Part                         | Tool                                                                     |
| ---------------------------- | ------------------------------------------------------------------------ |
| Framework                    | [Next.js](https://nextjs.org) 16 (App Router), JavaScript                |
| Styling                      | [Tailwind CSS](https://tailwindcss.com) 4                                |
| Font                         | [Satoshi](https://www.fontshare.com/fonts/satoshi) from Fontshare (free) |
| Hosting                      | [Vercel](https://vercel.com)                                             |
| Database and login (planned) | [Supabase](https://supabase.com)                                         |

---

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # install packages (first time only)
npm run dev      # start the site at http://localhost:3000
```

Other commands:

```bash
npm run build    # build the production version (run this to check for errors)
npm run start    # run the production build locally
npm run lint     # check the code for common mistakes
```

---

## Pages

### Public

| Page                | URL          | What it does                                                                                              |
| ------------------- | ------------ | --------------------------------------------------------------------------------------------------------- |
| Homepage            | `/`          | Hero, impact numbers, Dream It · Plan It · Build It, youth stories, why SIYS, partner logos, get involved |
| Program application | `/apply`     | Application form. Asks for a parent or guardian contact if the applicant is under 18                      |
| Volunteer sign-up   | `/volunteer` | Mentor, facilitator and pitch judge sign-up                                                               |

### Login

| Page          | URL            | Goes to                                                                            |
| ------------- | -------------- | ---------------------------------------------------------------------------------- |
| Student login | `/login`       | Student area. Needs email, password and a **class code** from the SIYS facilitator |
| Staff login   | `/login/staff` | Staff dashboard. Email and password                                                |

### Staff dashboard

| Page         | URL                       | What staff can do                                                                     |
| ------------ | ------------------------- | ------------------------------------------------------------------------------------- |
| Overview     | `/dashboard`              | New applications, active students, volunteers, upcoming events                        |
| Applications | `/dashboard/applications` | Search, filter by status, view details, mark reviewing, accept or decline, export CSV |
| Volunteers   | `/dashboard/volunteers`   | Review and approve volunteers                                                         |
| Students     | `/dashboard/students`     | See each student's progress, add student accounts                                     |
| Events       | `/dashboard/events`       | Add and delete events                                                                 |

### Student area

| Page         | URL                                      | What students can do                                          |
| ------------ | ---------------------------------------- | ------------------------------------------------------------- |
| Student home | `/student`                               | Progress, this week's unit, mentor, upcoming events           |
| Units        | `/student/units`                         | All 5 units with their status                                 |
| Unit         | `/student/units/1` to `/student/units/5` | Read the lesson, answer the worksheet, mark the unit complete |
| Journal      | `/student/journal`                       | Write and read journal entries                                |

---

## Demo mode

No database is connected yet, so the site runs on sample data saved in the browser.

| What          | How it works now                                                                                    |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Data          | Sample data from `src/lib/store.js`, saved in the browser's localStorage                            |
| Forms         | A form submitted on `/apply` or `/volunteer` appears in the staff dashboard **in the same browser** |
| Student login | Any email and password, with class code **`DREAM27`**                                               |
| Staff login   | Any email and password                                                                              |
| Reset         | Click **Reset demo data** at the bottom of the dashboard sidebar                                    |

**Limits of demo mode:** data is not shared between devices or people, and the dashboard and student pages are not password protected. Do not enter real personal information.

### Suggested demo flow

1. Open `/apply` and submit an application (try age 16 to see the guardian fields).
2. Log in as staff and open **Applications**. The new application is at the top.
3. Click it and press **Accept**.
4. Log in as a student with class code `DREAM27`, open this week's unit, answer a question and complete it.
5. Back in the staff dashboard, **Students** shows the updated progress.

---

## Project structure

```
siys-website/
├── public/
│   └── partners/            Partner logos (see public/partners/README.md)
├── src/
│   ├── app/                 Pages. Each folder is a URL.
│   │   ├── page.jsx         Homepage
│   │   ├── layout.jsx       Wraps every page (title, fonts)
│   │   ├── globals.css      Colours, fonts and animations
│   │   ├── apply/           /apply
│   │   ├── volunteer/       /volunteer
│   │   ├── login/           /login and /login/staff
│   │   ├── dashboard/       Staff dashboard pages
│   │   └── student/         Student area pages
│   ├── assets/
│   │   └── hero-mentoring.jpg   Homepage hero photo
│   ├── components/          Pieces shared between pages
│   │   ├── Shared.jsx       Logo, navigation, footer, section titles
│   │   ├── Icons.jsx        Icons and the Dream / Plan / Build illustrations
│   │   ├── PartnerWall.jsx  Finds which partners have a logo file
│   │   ├── PartnerGrid.jsx  The partner logo grid
│   │   ├── FormPage.jsx     Layout for the apply and volunteer pages
│   │   ├── ui.jsx           Form fields, status labels, progress bar
│   │   └── PhoneMockup.jsx  Phone screen of the student area (not used right now)
│   └── lib/
│       ├── store.js         ALL data reading and saving (replace with Supabase later)
│       ├── units.js         The 5 curriculum units and worksheet questions
│       └── partners.js      List of funders and community partners
├── supabase/
│   └── schema.sql           Database tables and access rules for Supabase
└── README.md
```

---

## Editing content

| To change                                            | Edit this file                                                                            |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Homepage text, impact numbers, stages, youth stories | `src/app/page.jsx` (content lists are at the top of the file)                             |
| Hero photo                                           | Replace `src/assets/hero-mentoring.jpg` with a new photo **using the same file name**     |
| Partner list                                         | `src/lib/partners.js`                                                                     |
| Partner logos                                        | Add files to `public/partners/` named after the partner's `slug`, for example `telus.png` |
| Curriculum units and worksheet questions             | `src/lib/units.js`                                                                        |
| Footer and land acknowledgement                      | `src/components/Shared.jsx`                                                               |
| Colours and fonts                                    | `src/app/globals.css`                                                                     |
| Sample dashboard data                                | `seed` in `src/lib/store.js`                                                              |
| Demo class code                                      | `DEMO_CLASS_CODE` in `src/app/login/LoginForm.jsx`                                        |

### Partner logos

- Use a PNG with a transparent background, or an SVG.
- Logos show in grey and turn to full colour on hover.
- Partners with a logo are shown first. Partners without one appear as name cards after **See all partners**.
- Restart `npm run dev` after adding new logo files.
- Only use logos that SIYS has permission to display.

---

## Design system

Style: **Editorial modern with vibrant accents.** Bold uppercase headlines paired with light italics, rounded cards, and colour-coded sections.

### Colours

| Name            | Hex       | Used for                                       |
| --------------- | --------- | ---------------------------------------------- |
| Deep espresso   | `#231212` | Text, dark sections, footer                    |
| Creative purple | `#7455E8` | Brand accent, main buttons                     |
| Deep purple     | `#5A3FD6` | Purple text on light backgrounds, button hover |
| Lilac           | `#E3E2F7` | Hero panel, Dream It                           |
| Sky             | `#DDF4FA` | Plan It, information blocks                    |
| Lime            | `#E5F2C5` | Creativity highlights                          |
| Peach           | `#FFE2CF` | Build It, action and growth                    |
| Warm white      | `#F8F6F2` | Section backgrounds                            |

All text and background pairs used on the site meet WCAG AA contrast.

### Type

- **Satoshi** for everything.
- Headlines: Black weight, uppercase, tight spacing (`.headline`).
- Accent lines: Light italic (`.headline-italic`).

### Motion

Cards lift on hover and sections fade in on scroll. All motion turns off for visitors who have "reduce motion" switched on in their device settings.

---

## Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "SIYS website"
git branch -M main
git remote add origin https://github.com/Rachel-lcy/siys-website.git
git push -u origin main
```

Keep the repository **private** unless SIYS agrees to make it public.

### 2. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New → Project**, then import `siys-website`.
3. Click **Deploy**. No settings need changing.

Every push to `main` updates the live site automatically.

---

## Privacy and youth safety

Many SIYS participants are under 18.

- Collect only what the program needs.
- Applicants under 18 must give a parent or guardian contact.
- Students can only see their own work. Staff access is limited to SIYS staff accounts.
- Store data in Canada (Supabase Canada region).
- Have SIYS confirm the privacy wording on the forms before launch.

---

Built by Rachel (Rui) Hu for Struggle Is Your Success.
