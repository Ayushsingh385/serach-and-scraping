import { Router } from 'express';
import { searchJobs, getTrendingJobs } from '../scraper.js';

const router = Router();

// In-memory saved jobs store
const savedJobs = new Map();

// ── Search jobs ────────────────────────────────────────────────────
router.get('/search', async (req, res) => {
  try {
    const { q = '', location = '', type = '' } = req.query;
    const jobs = await searchJobs({ query: q, location, type });
    res.json({ success: true, count: jobs.length, jobs });
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ success: false, error: 'Search failed' });
  }
});

// ── Trending / featured jobs ───────────────────────────────────────
router.get('/trending', (req, res) => {
  try {
    const jobs = getTrendingJobs();
    res.json({ success: true, count: jobs.length, jobs });
  } catch (err) {
    console.error('Trending error:', err);
    res.status(500).json({ success: false, error: 'Failed to get trending jobs' });
  }
});

// ── Save a job ─────────────────────────────────────────────────────
router.post('/save', (req, res) => {
  try {
    const job = req.body;
    if (!job || !job.id) {
      return res.status(400).json({ success: false, error: 'Job data with id required' });
    }
    savedJobs.set(job.id, { ...job, savedAt: new Date().toISOString(), status: 'saved' });
    res.json({ success: true, message: 'Job saved', job: savedJobs.get(job.id) });
  } catch (err) {
    console.error('Save error:', err);
    res.status(500).json({ success: false, error: 'Failed to save job' });
  }
});

// ── Update saved job status ────────────────────────────────────────
router.patch('/saved/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!savedJobs.has(id)) {
    return res.status(404).json({ success: false, error: 'Saved job not found' });
  }
  const job = savedJobs.get(id);
  job.status = status || job.status;
  savedJobs.set(id, job);
  res.json({ success: true, job });
});

// ── Get saved jobs ─────────────────────────────────────────────────
router.get('/saved', (req, res) => {
  const jobs = Array.from(savedJobs.values()).sort(
    (a, b) => new Date(b.savedAt) - new Date(a.savedAt)
  );
  res.json({ success: true, count: jobs.length, jobs });
});

// ── Delete saved job ───────────────────────────────────────────────
router.delete('/saved/:id', (req, res) => {
  const { id } = req.params;
  if (!savedJobs.has(id)) {
    return res.status(404).json({ success: false, error: 'Job not found' });
  }
  savedJobs.delete(id);
  res.json({ success: true, message: 'Job removed' });
});

export default router;
