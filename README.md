# Quory Platform - RESTful API Demo

A simple, modern web application demonstrating RESTful routing and CRUD operations using Node.js, Express, and EJS. The app features a premium dark-themed glassmorphic UI.

## Features

- **Create**: Add new posts to the feed.
- **Read**: View a feed of all posts or see individual post details.
- **Update**: Edit existing posts.
- **Delete**: Remove posts from the feed.
- **Modern UI**: Fully styled with responsive, dark-mode CSS using Flexbox and Grid.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS, EJS (Embedded JavaScript Templates)
- **Data Storage**: In-memory array (no database required to run)

## Prerequisites

- Node.js installed on your machine.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   node index.js
   ```

3. **View the app**:
   Open your browser and navigate to: [http://localhost:8080/posts](http://localhost:8080/posts)

## Folder Structure

- `index.js` - Main server file and route definitions.
- `views/` - EJS templates for the frontend (`index.ejs`, `show.ejs`, `edit.ejs`, `form.ejs`).
- `public/` - Static assets including the stylesheet (`style.css`).
