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

## Connecting Supabase

This replaces demo mode with a real database and real logins. Do this after the requirements in [Open questions](#open-questions-for-siys) are confirmed.

### 1. Create the project

1. Create a project at [supabase.com](https://supabase.com). Choose the **Canada (Central)** region.
2. Open **SQL Editor → New query**, paste all of `supabase/schema.sql`, and click **Run**.
3. Check **Table Editor**. You should see: `cohorts`, `profiles`, `applications`, `volunteers`, `events`, `unit_progress`, `journal_entries`.

### 2. What the schema sets up

| Table             | Stores                                               |
| ----------------- | ---------------------------------------------------- |
| `cohorts`         | Each class and its class code                        |
| `profiles`        | Each user's name and role (`student` or `staff`)     |
| `applications`    | Program applications                                 |
| `volunteers`      | Volunteer sign-ups                                   |
| `events`          | Events                                               |
| `unit_progress`   | Each student's worksheet answers and completed units |
| `journal_entries` | Student journals                                     |

Access rules (Row Level Security):

- Anyone can **submit** an application or volunteer form, but only staff can **read** them.
- Students can only see and change **their own** progress and journal.
- Only staff can see class codes and manage events. Everyone can read events.
- Youth under 18 must include a guardian contact, enforced by the database.

### 3. Add the connection keys

From **Project Settings → API**, copy the **Project URL** and the **publishable** (or **anon**) key. Create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_KEY=your-publishable-key
```

Add the same two variables in Vercel under **Settings → Environment Variables**.

> **Never** use the `service_role` or `secret` key in this project. `.env.local` is already excluded from Git.

### 4. Remaining code changes

1. `npm install @supabase/supabase-js`
2. Create `src/lib/supabase.js` with the Supabase client.
3. Replace the functions in `src/lib/store.js` with Supabase queries. The pages use `useStore()` and `updateStore()`, so they do not need to change.
4. Replace the demo login in `src/app/login/LoginForm.jsx` with Supabase Auth, and check the class code with the `check_class_code` database function.
5. Redirect visitors who are not logged in away from `/dashboard` and `/student`, and allow only `staff` into `/dashboard`.
6. Create the first staff account in **Authentication → Users**, then give it the staff role:

```sql
insert into profiles (id, full_name, role)
values ('<user id from Authentication>', 'Staff Name', 'staff');
```

---

## Privacy and youth safety

Many SIYS participants are under 18.

- Collect only what the program needs.
- Applicants under 18 must give a parent or guardian contact.
- Students can only see their own work. Staff access is limited to SIYS staff accounts.
- Store data in Canada (Supabase Canada region).
- Have SIYS confirm the privacy wording on the forms before launch.

---

## Open questions for SIYS

1. Do all students have an email address, or should they log in with first name and class code only?
2. Should students' worksheets be saved to the database so staff can see them, or stay on the student's own device?
3. Who uses the staff dashboard, and do they all need the same access?
4. Should staff get an email when a new application arrives?
5. Which donation platform does SIYS use?
6. Is there existing data to import, such as Excel sheets or Microsoft Forms responses?
7. Are the stats and youth stories on the homepage final?

---

Built by Rachel (Rui) Hu for Struggle Is Your Success.
