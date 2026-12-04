const db = require('../db');
//const requireAdmin = require('../middleware/admin');

async function requireAdmin(req, res, next) {
  try {
    const userId = req.headers['x-user-id'];
    if (!userId) {
      return res.status(401).json({ message: 'Please login as admin' });
    }

    const [rows] = await db.query(
      'SELECT role, status FROM Users WHERE user_id = ?',
      [userId]
    );

    if (rows.length === 0 || rows[0].role !== 'admin' || rows[0].status !== 'active') {
      return res.status(403).json({ message: 'Admin access only' });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
}

module.exports = requireAdmin;