import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  matchScore: Number,
  missingKeywords: [String],
  weakBullets: [
    {
      original: String,
      suggested: String,
    }
  ],
  improvedResume: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Analysis', analysisSchema);