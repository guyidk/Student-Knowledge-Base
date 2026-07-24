# Student Knowledge Base

A modern full-stack productivity application designed to help students organize their notes, manage assignments, and track their academic progress in one place.

Built with **Next.js**, **TypeScript**, **Prisma**, **PostgreSQL**, and **shadcn/ui**.

---

## Features

### Notes

* Create, edit, and delete notes
* Rich note organization
* Link notes directly to tasks
* Responsive note interface

### Tasks

* Create, edit, and delete tasks
* Task priorities (Low, Medium, High, Critical)
* Task statuses (Todo, In Progress, Done)
* Due dates
* Estimated completion time
* Expandable task table
* Interactive checklists
* Linked notes
* Progress rings
* Search tasks
* Filter by status and priority
* Sort by title, created date, updated date, due date, and priority
* Pagination with configurable page sizes

### Calendar

* Monthly calendar view
* View tasks by due date
* Interactive task popovers
* Daily task sidebar
* Navigate between months

### User Experience

* Responsive layout
* Modern UI built with shadcn/ui
* Smooth animations with Framer Motion
* Dark mode support
* Clean and intuitive interface

---

## Tech Stack

### Frontend

* Next.js 15
* React 19
* TypeScript
* Tailwind CSS
* shadcn/ui
* Framer Motion
* Lucide React
* date-fns

### Backend

* Next.js Server Actions
* Prisma ORM
* PostgreSQL

---

## Screenshots

### Dashboard

![alt text](image.png)
### Notes

*Add screenshot here*

### Tasks

*Add screenshot here*

### Calendar

*Add screenshot here*

---

## Project Structure

```
src/
│
├── app/
│   ├── dashboard/
│   ├── notes/
│   ├── tasks/
│   └── calendar/
│
├── components/
│   ├── calendar/
│   ├── notes/
│   ├── tasks/
│   └── ui/
│
├── actions/
├── lib/
├── prisma/
└── styles/
```

---

## Getting Started

### Clone the repository

```bash
git clone https://github.com/yourusername/student-knowledge-base.git
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
DATABASE_URL="your_database_url"
```

### Generate the Prisma client

```bash
npx prisma generate
```

### Run database migrations

```bash
npx prisma migrate dev
```

### Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

---

## What I Learned

Building this project gave me practical experience with:

* Building full-stack applications using Next.js App Router
* Server Actions
* Designing relational database schemas with Prisma
* Managing application state in React
* Creating reusable UI components
* Building responsive layouts with Tailwind CSS
* Implementing search, filtering, sorting, and pagination
* Working with date-based interfaces such as calendars
* Improving user experience through animations and interactive components

---

## Future Improvements

* User authentication
* Drag-and-drop calendar scheduling
* Recurring tasks
* Rich text editor for notes
* File attachments
* Notifications and reminders
* Collaboration features
* Mobile application

---

## License

This project is licensed under the MIT License.
