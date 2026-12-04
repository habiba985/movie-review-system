# Movie Review System

A beginner-friendly Database Management System course project. Users can browse movies, read and write reviews, and keep a watchlist. Admins manage movies and moderate reviews.

## Features
- Register and login (passwords are stored as bcrypt hashes)
- Browse, search, filter by genre and sort movies
- Movie details with cast, average rating and reviews
- Write, edit and delete your own review (one review per user per movie)
- "Helpful" votes on reviews
- Personal watchlist
- Admin page: add, edit and delete movies; hide or show reviews
- Colourful responsive UI with dark mode

## Tech stack
HTML, CSS, JavaScript | Node.js + Express | MySQL

## Database (10 tables)
Users, Directors, Genres, Movies, Movie_Genres, Actors, Movie_Cast, Reviews, Watchlist, Review_Likes

## How to run
1. In MySQL Workbench, run `Database/schema.sql` and then `Database/sample_data.sql`.
2. In the `backend` folder, copy `.env.example` to `.env` and fill in your MySQL password.
3. Start the server:
   ```
   cd backend
   npm install
   node server.js
   ```
4. Open http://localhost:3000/index.html

The sample users have fake password hashes, so register a new account to log in. To make an account an admin, run:
`UPDATE Users SET role = 'admin' WHERE email = 'your@email.com';`