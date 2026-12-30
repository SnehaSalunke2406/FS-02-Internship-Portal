require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const db = require('./db');
const applications = require('./routes/applications');
const auth = require('./routes/auth');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 250 }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'FS-02 Internship Portal API' }));
app.use('/api/auth', auth);
app.use('/api/applications', applications);

app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'Resume must be 5 MB or smaller.' });
  if (err.message === 'Resume must be a PDF file.') return res.status(400).json({ message: err.message });
  if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Application could not be created. Please submit again.' });
  res.status(500).json({ message: 'Server error. Check backend configuration and database connection.' });
});

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.includes('replace_this')) {
    console.warn('WARNING: Set a private JWT_SECRET in backend/.env before using the admin dashboard.');
  }
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const [rows] = await db.execute('SELECT id FROM admins WHERE username = ?', [username]);
  if (!rows.length) {
    const hash = await bcrypt.hash(password, 12);
    await db.execute('INSERT INTO admins (username, password_hash) VALUES (?, ?)', [username, hash]);
    console.log(`Created admin account: ${username}`);
  }
  const port = Number(process.env.PORT || 5000);
  app.listen(port, () => console.log(`API running at http://localhost:${port}`));
}
start().catch(err => { console.error('Startup failed. Check MySQL and .env:', err.message); process.exit(1); });
