import express from 'express';
import { authenticateWithGoogle } from '../config/passport.js';

const router = express.Router();

router.post('/google-auth', async (req, res) => {
  const { token } = req.body;

  try {
    if (!token) {
      return res.status(400).json({ error: 'Token is required' });
    }

    const user = await authenticateWithGoogle(token);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;




