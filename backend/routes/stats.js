const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [[row]] = await db.query(
      `SELECT (SELECT COUNT(*) FROM Movies) AS movies,
              (SELECT COUNT(*) FROM Reviews WHERE status = 'visible') AS reviews,
              (SELECT COUNT(*) FROM Users) AS members,
              (SELECT COUNT(*) FROM Actors) AS actors`
    );
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;