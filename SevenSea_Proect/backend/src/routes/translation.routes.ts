import express from 'express';
import fetch from 'node-fetch';

const router = express.Router();

const TRANSLATE_API_URL = 'http://147.93.107.44/translate/translate';

router.post('/translate', async (req, res) => {
  try {
    const { q, source, target, format } = req.body;

    const response = await fetch(TRANSLATE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ q, source, target, format })
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ error: 'Translation failed' });
  }
});

export default router; 