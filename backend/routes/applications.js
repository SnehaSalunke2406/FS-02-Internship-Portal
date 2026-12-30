const express = require('express');
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const db = require('../db');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();
const uploadDir = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomBytes(5).toString('hex')}${safeExt}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const isPdf = file.mimetype === 'application/pdf' && path.extname(file.originalname).toLowerCase() === '.pdf';
    cb(isPdf ? null : new Error('Resume must be a PDF file.'), isPdf);
  }
});

const domains = ['Full Stack', 'Data Analytics', 'AI/ML'];
const publicFields = `application_id, full_name, email, phone, college, degree, branch,
 graduation_year, cgpa, domain, status, created_at, updated_at`;

router.post('/', upload.single('resume'), async (req, res, next) => {
  try {
    const { fullName, email, phone, college, degree, branch, graduationYear, cgpa, domain } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Please upload your PDF resume.' });
    if (![fullName,email,phone,college,degree,branch,graduationYear,cgpa,domain].every(v => String(v || '').trim())) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'All fields are required.' });
    }
    if (!domains.includes(domain)) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Please select a valid internship domain.' });
    }
    const year = Number(graduationYear), score = Number(cgpa);
    if (!Number.isInteger(year) || year < 2020 || year > 2040 || !Number.isFinite(score) || score < 0 || score > 10) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Enter a valid graduation year and CGPA (0–10).' });
    }
    const applicationId = `INT-${new Date().getFullYear()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    await db.execute(
      `INSERT INTO applications
      (application_id, full_name, email, phone, college, degree, branch, graduation_year, cgpa, domain, resume_filename)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [applicationId, fullName.trim(), email.trim().toLowerCase(), phone.trim(), college.trim(),
       degree.trim(), branch.trim(), year, score, domain, req.file.filename]
    );
    res.status(201).json({ message: 'Application submitted successfully.', applicationId });
  } catch (err) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    next(err);
  }
});

router.get('/track/:applicationId', async (req, res, next) => {
  try {
    const [rows] = await db.execute(
      `SELECT application_id, full_name, domain, status, created_at, updated_at
       FROM applications WHERE application_id = ?`,
      [req.params.applicationId.trim().toUpperCase()]
    );
    if (!rows.length) return res.status(404).json({ message: 'Application ID not found.' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.get('/', adminAuth, async (req, res, next) => {
  try {
    const [rows] = await db.query(`SELECT ${publicFields}, resume_filename FROM applications ORDER BY created_at DESC`);
    res.json(rows);
  } catch (err) { next(err); }
});

router.patch('/:applicationId/status', adminAuth, async (req, res, next) => {
  try {
    const allowed = ['Pending', 'Shortlisted', 'Selected', 'Rejected'];
    const { status } = req.body;
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid application status.' });
    const [result] = await db.execute('UPDATE applications SET status = ? WHERE application_id = ?', [status, req.params.applicationId]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application status updated.' });
  } catch (err) { next(err); }
});

router.get('/:applicationId/resume', adminAuth, async (req, res, next) => {
  try {
    const [rows] = await db.execute('SELECT resume_filename FROM applications WHERE application_id = ?', [req.params.applicationId]);
    if (!rows.length) return res.status(404).json({ message: 'Application not found.' });
    const filePath = path.join(uploadDir, path.basename(rows[0].resume_filename));
    if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'Resume file is missing.' });
    res.download(filePath, `resume-${req.params.applicationId}.pdf`);
  } catch (err) { next(err); }
});

module.exports = router;
