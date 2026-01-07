# Notes App

Simple notes application built with Next.js, MongoDB and Tailwind CSS.

## Features
- Add a new note (title + content)
- See a list of all notes
- Edit existing notes
- Delete notes

Each note stores a creation timestamp in MongoDB.

## Running the app

1. Install dependencies:

```bash
npm install
```

2. Configure MongoDB in a `.env.local` file:

```bash
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=notes_app
```

3. Start the dev server:

```bash
npm run dev
```

4. Open the app at `http://localhost:3000`.
