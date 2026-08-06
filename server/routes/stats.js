import express from 'express';
import Stats from '../models/Stats.js';
import Review from '../models/Review.js';

const router = express.Router();

// ─── Helper: get or create the single Stats document ───────────────────────
async function getStats() {
  let stats = await Stats.findOne();
  if (!stats) stats = await Stats.create({});
  return stats;
}

// ─── GET /api/stats ─ return live stats to frontend ────────────────────────
router.get('/stats', async (req, res) => {
  try {
    const stats = await getStats();
    const reviews = await Review.find();

    const totalReviews = reviews.length;
    const avgRating =
      totalReviews > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
        : null;

    const improvedCount = reviews.filter((r) => r.scoreImproved).length;
    const improvedPercent =
      totalReviews > 0 ? Math.round((improvedCount / totalReviews) * 100) : null;

    res.json({
      resumesAnalyzed: stats.resumesAnalyzed,
      jobOpportunities: stats.jobOpportunities,
      usersImprovedPercent: improvedPercent,   // e.g. 87
      avgRating: avgRating,                     // e.g. "4.8"
      totalReviews,
    });
  } catch (err) {
    console.error('Stats fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ─── POST /api/stats/increment-resume ─ called after every analysis ────────
router.post('/stats/increment-resume', async (req, res) => {
  try {
    const stats = await Stats.findOneAndUpdate(
      {},
      { $inc: { resumesAnalyzed: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true, new: true }
    );
    res.json({ resumesAnalyzed: stats.resumesAnalyzed });
  } catch (err) {
    console.error('Increment error:', err);
    res.status(500).json({ error: 'Failed to increment' });
  }
});

// ─── POST /api/review ─ submit a rating + scoreImproved ────────────────────
router.post('/review', async (req, res) => {
  try {
    const { rating, scoreImproved, comment } = req.body;

    if (!rating || scoreImproved === undefined) {
      return res.status(400).json({ error: 'rating and scoreImproved are required' });
    }

    const review = await Review.create({ rating, scoreImproved, comment: comment || '' });
    res.json({ success: true, review });
  } catch (err) {
    console.error('Review error:', err);
    res.status(500).json({ error: 'Failed to save review' });
  }
});

// ─── PATCH /api/stats/jobs ─ admin: manually update job count ──────────────
router.patch('/stats/jobs', async (req, res) => {
  try {
    const { count } = req.body;
    const stats = await Stats.findOneAndUpdate(
      {},
      { $set: { jobOpportunities: count, updatedAt: new Date() } },
      { upsert: true, new: true }
    );
    res.json({ jobOpportunities: stats.jobOpportunities });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update jobs count' });
  }
});

export default router;
