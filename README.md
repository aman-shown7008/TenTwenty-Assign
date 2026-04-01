README.md
# Ticktock – Timesheet Management App

A small SaaS-style Timesheet Management application built with Next.js, TypeScript, TailwindCSS, and NextAuth.  
This application allows users to log in, view timesheets, create/update entries, and manage weekly timesheets.

---

# Live Demo
(Deploy on Vercel and paste link here)

---

# Login Credentials (Dummy Auth)
Email: john@example.com  
Password: password

---

# Setup Instructions

## 1. Clone Repository
```bash
git clone <your-repo-link>
cd ticktock-timesheet
2. Install Dependencies
npm install
3. Environment Variables

Create a .env.local file in the root:

NEXTAUTH_SECRET=mysupersecret123
NEXTAUTH_URL=http://localhost:3000
4. Run Development Server
npm run dev

Open:

http://localhost:3000/login
Frameworks / Libraries Used
Technology	Purpose
Next.js 14 (App Router)	Frontend + API
TypeScript	Type safety
TailwindCSS	Styling
NextAuth	Authentication
React Hook Form	Form handling
Zod	Form validation
Axios	API calls
Jest + Testing Library	Unit testing
Features
Authentication
Login using NextAuth (Credentials Provider)
Dummy authentication
Session stored securely
Protected dashboard routes
Dashboard
Timesheet table
Status filter
Date filter (UI)
Pagination
Status badges (Completed, Incomplete, Missing)
Actions (View, Update, Create)
Weekly Timesheet Page
View tasks per day
Add new task
Edit task
Delete task
Hours tracking
Weekly progress bar (out of 40 hours)
Add/Edit Entry Modal
Project selection
Work type selection
Task description
Hours stepper
Form validation
Create & Update entry
API Routes
/api/auth → NextAuth
/api/timesheets → Dummy timesheet list
/api/entries → Create / Update / Delete entries
Testing
Basic unit test included for StatusBadge component
Folder Structure
app/
  api/
    auth/
    timesheets/
    entries/
  dashboard/
    timesheet/[week]/
  login/
components/
  AddEntryModal.tsx
  Navbar.tsx
  StatusBadge.tsx
  TaskMenu.tsx
  TimesheetTable.tsx
  WeekTimesheet.tsx
lib/
  auth.ts
types/
  timesheet.ts
Assumptions / Notes
Authentication is dummy (no real database).
Timesheet data is mocked.
Entries are stored in memory (temporary storage).
Date filter is UI only (not fully implemented backend filtering).
Pagination is handled on frontend.
The app is structured to be scalable and easily connected to a real backend/database.
The focus was on clean UI, component structure, and proper data flow.
Code Structure Notes
Components are reusable and modular.
API calls are handled via internal Next.js API routes.
Forms use React Hook Form + Zod for validation.
Authentication handled via NextAuth.
Protected routes handled via Next.js proxy.
State managed via React hooks.
Clean and readable folder structure.
Time Spent
Task	Time
Project setup	1 hr
Authentication	1.5 hr
Dashboard table	2 hr
Weekly timesheet page	2 hr
Add/Edit modal	1.5 hr
API routes	1 hr
Testing	0.5 hr
README + cleanup	0.5 hr

Total: ~10 hours

Future Improvements
Connect to real database (PostgreSQL / MongoDB)
Implement real date filtering
Add user roles
Add timesheet submission/approval flow
Add charts/analytics
Improve unit test coverage
Add E2E tests
Author

Made with Love BY Aman-Mishra

License

This project is for assessment/demo purposes
