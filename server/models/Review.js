import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  rating: { type: Number, min: 1, max: 5, required: true },
  scoreImproved: { type: Boolean, required: true }, // Did your score improve?
  comment: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Review', reviewSchema);
