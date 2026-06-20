const pool = require('../config/database');

const getProfile = async (req, res) => {
  try {
    const [user] = await pool.query(
      'SELECT id, email, name FROM users WHERE id = ?',
      [req.userId]
    );

    if (user.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

module.exports = {
  getProfile
};
