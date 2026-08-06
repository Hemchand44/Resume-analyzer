import mongoose from 'mongoose';

const statsSchema = new mongoose.Schema({
  resumesAnalyzed: { type: Number, default: 0 },
  jobOpportunities: { type: Number, default: 50000 }, // manually settable
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Stats', statsSchema);
