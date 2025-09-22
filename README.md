# Student Schedule Web App

A full-stack web application for managing student schedules built with React, Express, and SQLite.

## Features

- ✅ View all schedule entries in a clean table format
- ✅ Add new schedule entries with form validation
- ✅ Edit existing schedule entries
- ✅ Delete schedule entries with confirmation
- ✅ Responsive design with Tailwind CSS
- ✅ Time validation (end time must be after start time)
- ✅ Day of week selection
- ✅ Optional description field

## Tech Stack

- **Frontend**: React with TypeScript and Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS for modern, responsive design

## Project Structure

```
student-schedule-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── types/          # TypeScript type definitions
│   │   └── App.tsx         # Main App component
│   └── package.json
├── server/                 # Express backend
│   └── index.js           # Server entry point
├── prisma/                # Database schema
│   └── schema.prisma      # Prisma schema definition
├── dev.db                 # SQLite database file
└── package.json           # Root package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Set up the database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

### Running the Application

1. **Start both frontend and backend concurrently:**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - React frontend on `http://localhost:3000`

2. **Or run them separately:**

   **Backend only:**
   ```bash
   npm run server
   ```

   **Frontend only:**
   ```bash
   npm run client
   ```

### Database Management

- **View database in Prisma Studio:**
  ```bash
  npm run db:studio
  ```

- **Reset database:**
  ```bash
  npx prisma db push --force-reset
  ```

## API Endpoints

- `GET /schedule` - Get all schedule entries
- `POST /schedule` - Create a new schedule entry
- `PUT /schedule/:id` - Update a schedule entry
- `DELETE /schedule/:id` - Delete a schedule entry
- `GET /health` - Health check endpoint

## Schedule Entry Schema

Each schedule entry includes:
- `title` (required) - The title of the schedule item
- `dayOfWeek` (required) - Day of the week
- `startTime` (required) - Start time in HH:MM format
- `endTime` (required) - End time in HH:MM format
- `location` (required) - Location of the event
- `description` (optional) - Additional description

## Usage

1. **Adding a Schedule Entry:**
   - Click the "Add New Entry" button
   - Fill in the required fields (title, day, start time, end time, location)
   - Optionally add a description
   - Click "Create"

2. **Editing a Schedule Entry:**
   - Click the "Edit" button next to any entry in the table
   - Modify the fields as needed
   - Click "Update"

3. **Deleting a Schedule Entry:**
   - Click the "Delete" button next to any entry
   - Confirm the deletion in the popup

## Development

The application uses:
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Prisma** for database operations
- **Express** for the REST API
- **React Hooks** for state management

## License

MIT
