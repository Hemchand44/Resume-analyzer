import express from 'express';
import multer from 'multer';
import { extractTextFromPDF } from '../utils/pdfParser.js';
import { analyzeResumeWithJD } from '../utils/llmService.js';
import Analysis from '../models/Analysis.js';
import Stats from '../models/Stats.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/analyze', upload.single('resume'), async (req, res) => {
  try {
    const resumeText = await extractTextFromPDF(req.file.path);
    const jdText = req.body.jobDescription;

    if (!jdText) {
      return res.status(400).json({ error: 'Job description is required' });
    }

    const analysis = await analyzeResumeWithJD(resumeText, jdText);
    const saved = await Analysis.create(analysis);

    // ── Auto-increment resumes analyzed counter ──
    await Stats.findOneAndUpdate(
      {},
      { $inc: { resumesAnalyzed: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true }
    );

    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to analyze resume' });
  }
});

export default router;