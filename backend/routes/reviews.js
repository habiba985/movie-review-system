const express = require('express');
const router = express.Router();
const db = require('../db');

function validRating(r) {
  return Number.isInteger(r) && r >= 1 && r <= 10;
}

// সব review (admin পাতার জন্য)
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.review_id, r.rating, r.comment, r.review_date, r.status,
              u.name AS user_name, m.title
         FROM Reviews r
         JOIN Users u  ON r.user_id = u.user_id
         JOIN Movies m ON r.movie_id = m.movie_id
        ORDER BY r.review_date DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// একটা movie-র দৃশ্যমান review
router.get('/movie/:movieId', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.review_id, r.user_id, r.rating, r.comment, r.review_date, u.name AS user_name
         FROM Reviews r
         JOIN Users u ON r.user_id = u.user_id
        WHERE r.movie_id = ? AND r.status = 'visible'
        ORDER BY r.review_date DESC`,
      [req.params.movieId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// একজন user-এর নিজের সব review
router.get('/user/:userId', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.review_id, r.movie_id, m.title, r.rating, r.comment, r.review_date, r.status
         FROM Reviews r
         JOIN Movies m ON r.movie_id = m.movie_id
        WHERE r.user_id = ?
        ORDER BY r.review_date DESC`,
      [req.params.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// review দেওয়া
router.post('/', async (req, res) => {
  try {
    const { user_id, movie_id, rating, comment } = req.body;

    if (!user_id || !movie_id || !validRating(rating)) {
      return res.status(400).json({
        message: 'user_id, movie_id and a whole-number rating from 1 to 10 are required'
      });
    }

    const [users] = await db.query('SELECT status FROM Users WHERE user_id = ?', [user_id]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (users[0].status === 'blocked') {
      return res.status(403).json({ message: 'Your account is blocked' });
    }

    await db.query(
      'INSERT INTO Reviews (user_id, movie_id, rating, comment) VALUES (?, ?, ?, ?)',
      [user_id, movie_id, rating, comment || null]
    );
    res.status(201).json({ message: 'Review added' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'You have already reviewed this movie' });
    }
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ message: 'Movie not found' });
    }
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// নিজের review edit (শুধু যে লিখেছে সে)
router.put('/:id', async (req, res) => {
  try {
    const { user_id, rating, comment } = req.body;

    if (!user_id || !validRating(rating)) {
      return res.status(400).json({
        message: 'user_id and a whole-number rating from 1 to 10 are required'
      });
    }

    const [result] = await db.query(
      'UPDATE Reviews SET rating = ?, comment = ? WHERE review_id = ? AND user_id = ?',
      [rating, comment || null, req.params.id, user_id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Review not found or it is not yours' });
    }
    res.json({ message: 'Review updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// নিজের review মোছা (শুধু যে লিখেছে সে): /api/reviews/5?user_id=6
router.delete('/:id', async (req, res) => {
  try {
    const userId = req.query.user_id;
    if (!userId) {
      return res.status(400).json({ message: 'user_id is required' });
    }

    const [result] = await db.query(
      'DELETE FROM Reviews WHERE review_id = ? AND user_id = ?',
      [req.params.id, userId]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Review not found or it is not yours' });
    }
    res.json({ message: 'Review deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// admin: review লুকানো বা আবার দেখানো (body: {"status":"hidden"} বা "visible")
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['visible', 'hidden'].includes(status)) {
      return res.status(400).json({ message: "status must be 'visible' or 'hidden'" });
    }

    const [result] = await db.query(
      'UPDATE Reviews SET status = ? WHERE review_id = ?',
      [status, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.json({ message: 'Review status updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;