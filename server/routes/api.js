import express from 'express';
// import admin from '../config/firebase-config.js'; // Use admin for auth middleware if needed

const router = express.Router();

router.get('/hello', (req, res) => {
  res.json({ message: 'Hello from MERN Backend! The DB and API are ready to rock.' });
});

export default router;
