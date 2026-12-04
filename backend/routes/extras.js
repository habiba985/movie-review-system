const express = require('express');
const router = express.Router();
const db = require('../db');

function fail(res, err) {
  console.error(err);
  res.status(500).json({ message: err.message });
}

// ---------- Cast ----------
router.get('/movies/:id/cast', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT a.actor_id, a.name, c.character_name
         FROM Movie_Cast c
         JOIN Actors a ON c.actor_id = a.actor_id
        WHERE c.movie_id = ?
        ORDER BY a.name`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) { fail(res, err); }
});

// ---------- Watchlist ----------
router.get('/watchlist/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT m.movie_id, m.title, m.release_year, m.duration_min, d.name AS director, w.added_at,
              (SELECT ROUND(AVG(r.rating), 1) FROM Reviews r
                WHERE r.movie_id = m.movie_id AND r.status = 'visible') AS avg_rating
         FROM Watchlist w
         JOIN Movies m    ON w.movie_id = m.movie_id
         JOIN Directors d ON m.director_id = d.director_id
        WHERE w.user_id = ?
        ORDER BY w.added_at DESC`,
      [req.params.userId]
    );
    res.json(rows);
  } catch (err) { fail(res, err); }
});

router.get('/watchlist/:userId/:movieId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT 1 FROM Watchlist WHERE user_id = ? AND movie_id = ?',
      [req.params.userId, req.params.movieId]
    );
    res.json({ in_watchlist: rows.length > 0 });
  } catch (err) { fail(res, err); }
});

router.post('/watchlist', async (req, res) => {
  try {
    const { user_id, movie_id } = req.body;
    if (!user_id || !movie_id) {
      return res.status(400).json({ message: 'user_id and movie_id are required' });
    }
    await db.query('INSERT INTO Watchlist (user_id, movie_id) VALUES (?, ?)', [user_id, movie_id]);
    res.status(201).json({ message: 'Added to watchlist' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Already in your watchlist' });
    if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(404).json({ message: 'User or movie not found' });
    fail(res, err);
  }
});

router.delete('/watchlist/:userId/:movieId', async (req, res) => {
  try {
    await db.query(
      'DELETE FROM Watchlist WHERE user_id = ? AND movie_id = ?',
      [req.params.userId, req.params.movieId]
    );
    res.json({ message: 'Removed from watchlist' });
  } catch (err) { fail(res, err); }
});

// ---------- Helpful (likes) ----------
router.get('/reviews/movie/:movieId/likes', async (req, res) => {
  try {
    const userId = Number(req.query.user_id) || 0;
    const [rows] = await db.query(
      `SELECT r.review_id,
              COUNT(l.user_id) AS like_count,
              COALESCE(MAX(l.user_id = ?), 0) AS liked_by_me
         FROM Reviews r
         LEFT JOIN Review_Likes l ON l.review_id = r.review_id
        WHERE r.movie_id = ? AND r.status = 'visible'
        GROUP BY r.review_id`,
      [userId, req.params.movieId]
    );
    res.json(rows);
  } catch (err) { fail(res, err); }
});

router.post('/likes', async (req, res) => {
  try {
    const { user_id, review_id } = req.body;
    if (!user_id || !review_id) {
      return res.status(400).json({ message: 'user_id and review_id are required' });
    }

    const [reviews] = await db.query('SELECT user_id FROM Reviews WHERE review_id = ?', [review_id]);
    if (reviews.length === 0) {
      return res.status(404).json({ message: 'Review not found' });
    }
    if (reviews[0].user_id === Number(user_id)) {
      return res.status(400).json({ message: 'You cannot like your own review' });
    }

    await db.query('INSERT INTO Review_Likes (user_id, review_id) VALUES (?, ?)', [user_id, review_id]);
    res.status(201).json({ message: 'Liked' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'You already liked this review' });
    if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(404).json({ message: 'User or review not found' });
    fail(res, err);
  }
});

router.delete('/likes/:userId/:reviewId', async (req, res) => {
  try {
    await db.query(
      'DELETE FROM Review_Likes WHERE user_id = ? AND review_id = ?',
      [req.params.userId, req.params.reviewId]
    );
    res.json({ message: 'Like removed' });
  } catch (err) { fail(res, err); }
});

module.exports = router;