const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['tops', 'bottoms', 'dresses', 'shoes', 'accessories', 'outerwear', 'ethnic', 'other'],
    },
    brand: { type: String, default: '', trim: true },
    size: { type: String, required: true },
    condition: {
      type: String,
      required: true,
      enum: ['new', 'like-new', 'good', 'fair'],
    },
    color: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    negotiable: { type: Boolean, default: false },
    images: [{ type: String }],
    tags: [{ type: String }],
    gender: {
      type: String,
      enum: ['men', 'women', 'unisex'],
      default: 'unisex',
    },
    status: {
      type: String,
      enum: ['active', 'sold', 'draft'],
      default: 'active',
    },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text', brand: 'text', tags: 'text' });
productSchema.index({ category: 1, price: 1, status: 1, seller: 1 });

module.exports = mongoose.model('Product', productSchema);
