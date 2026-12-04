USE movie_review_db;

-- Q1: movies with director and genres
SELECT m.title, m.release_year, d.name AS director,
       GROUP_CONCAT(g.genre_name SEPARATOR ', ') AS genres
FROM Movies m
JOIN Directors d     ON m.director_id = d.director_id
JOIN Movie_Genres mg ON m.movie_id = mg.movie_id
JOIN Genres g        ON mg.genre_id = g.genre_id
GROUP BY m.movie_id, m.title, m.release_year, d.name;

-- Q2: average rating and review count of each movie
SELECT m.title, ROUND(AVG(r.rating), 2) AS avg_rating, COUNT(r.review_id) AS total_reviews
FROM Movies m
JOIN Reviews r ON m.movie_id = r.movie_id
WHERE r.status = 'visible'
GROUP BY m.movie_id, m.title;

-- Q3: top 3 rated movies
SELECT m.title, ROUND(AVG(r.rating), 2) AS avg_rating
FROM Movies m
JOIN Reviews r ON m.movie_id = r.movie_id
WHERE r.status = 'visible'
GROUP BY m.movie_id, m.title
ORDER BY avg_rating DESC
LIMIT 3;

-- Q4: search movies by title
SELECT title, release_year FROM Movies WHERE title LIKE '%inter%';

-- Q5: filter movies by genre
SELECT m.title, m.release_year
FROM Movies m
JOIN Movie_Genres mg ON m.movie_id = mg.movie_id
JOIN Genres g        ON mg.genre_id = g.genre_id
WHERE g.genre_name = 'Sci-Fi';

-- Q6: visible reviews of one movie with reviewer names
SELECT u.name, r.rating, r.comment, r.review_date
FROM Reviews r
JOIN Users u ON r.user_id = u.user_id
WHERE r.movie_id = 1 AND r.status = 'visible'
ORDER BY r.review_date DESC;

-- Q7: all reviews written by one user
SELECT m.title, r.rating, r.comment, r.review_date
FROM Reviews r
JOIN Movies m ON r.movie_id = m.movie_id
WHERE r.user_id = 2;

-- Q8: movies that have no review yet
SELECT m.title
FROM Movies m
LEFT JOIN Reviews r ON m.movie_id = r.movie_id
WHERE r.review_id IS NULL;

-- Q9: most active reviewers
SELECT u.name, COUNT(r.review_id) AS total_reviews
FROM Users u
JOIN Reviews r ON u.user_id = r.user_id
GROUP BY u.user_id, u.name
ORDER BY total_reviews DESC;

-- Q10: number of movies in each genre
SELECT g.genre_name, COUNT(mg.movie_id) AS total_movies
FROM Genres g
LEFT JOIN Movie_Genres mg ON g.genre_id = mg.genre_id
GROUP BY g.genre_id, g.genre_name;

-- Q11: cast of a movie
SELECT m.title, a.name AS actor, c.character_name
FROM Movie_Cast c
JOIN Movies m ON c.movie_id = m.movie_id
JOIN Actors a ON c.actor_id = a.actor_id
WHERE m.title = 'Inception';

-- Q12: most helpful reviews
SELECT m.title, u.name AS reviewer, r.rating, COUNT(l.user_id) AS helpful_votes
FROM Reviews r
JOIN Movies m ON r.movie_id = m.movie_id
JOIN Users u ON r.user_id = u.user_id
LEFT JOIN Review_Likes l ON r.review_id = l.review_id
GROUP BY r.review_id, m.title, u.name, r.rating
ORDER BY helpful_votes DESC;

-- Q13: most saved movies
SELECT m.title, COUNT(w.user_id) AS times_saved
FROM Movies m
JOIN Watchlist w ON m.movie_id = w.movie_id
GROUP BY m.movie_id, m.title
ORDER BY times_saved DESC;

-- Q14: number of movies per actor
SELECT a.name, COUNT(c.movie_id) AS movies_count
FROM Actors a
LEFT JOIN Movie_Cast c ON a.actor_id = c.actor_id
GROUP BY a.actor_id, a.name
ORDER BY movies_count DESC;

-- Q15: watchlist of one user
SELECT u.name, m.title, w.added_at
FROM Watchlist w
JOIN Users u  ON w.user_id = u.user_id
JOIN Movies m ON w.movie_id = m.movie_id
WHERE u.user_id = 2;

-- Q16: admin hides and shows a review (demo only; run one at a time)
-- UPDATE Reviews SET status = 'hidden'  WHERE review_id = 3;
-- UPDATE Reviews SET status = 'visible' WHERE review_id = 3;