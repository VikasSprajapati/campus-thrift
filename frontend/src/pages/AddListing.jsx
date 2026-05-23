import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct } from '../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['tops', 'bottoms', 'dresses', 'shoes', 'accessories', 'outerwear', 'ethnic', 'other'];
const CONDITIONS = ['new', 'like-new', 'good', 'fair'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', '6 UK', '7 UK', '8 UK', '9 UK', '10 UK', '28', '30', '32', '34'];
const GENDERS = ['men', 'women', 'unisex'];
const POPULAR_TAGS = ['vintage', 'oversized', 'streetwear', 'ethnic', 'formal', 'casual', 'Y2K', 'denim', 'sneakers', 'boho', 'minimal'];

export default function AddListing() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', category: '', brand: '',
    size: '', condition: '', color: '', price: '',
    negotiable: false, gender: 'unisex', status: 'active',
  });
  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) return toast.error('Max 5 images');
    setImages([...images, ...files]);
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews([...previews, ...urls]);
  };

  const removeImage = (i) => {
    setImages(images.filter((_, idx) => idx !== i));
    setPreviews(previews.filter((_, idx) => idx !== i));
  };

  const toggleTag = (tag) => {
    setSelectedTags(selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) return toast.error('Please add at least 1 image');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      images.forEach((img) => fd.append('images', img));
      if (selectedTags.length > 0) fd.append('tags', selectedTags.join(','));
      const { data } = await createProduct(fd);
      toast.success('Listing created!');
      navigate(`/product/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">List an Item</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Images */}
        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Photos <span className="text-red-500">*</span></h2>
          <div className="flex flex-wrap gap-3 mb-3">
            {previews.map((src, i) => (
              <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">✕</button>
              </div>
            ))}
            {previews.length < 5 && (
              <label className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition">
                <span className="text-2xl text-gray-400">+</span>
                <span className="text-xs text-gray-400 mt-1">Add Photo</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
              </label>
            )}
          </div>
          <p className="text-xs text-gray-400">Add up to 5 photos. First photo is the cover.</p>
        </div>

        {/* Basic Info */}
        <div className="card p-5 space-y-4">
          <h2 className="font-semibold text-gray-800">Item Details</h2>
          <div>
            <label className="label">Title <span className="text-red-500">*</span></label>
            <input name="title" value={form.title} onChange={handleChange} className="input" placeholder="e.g. Vintage Levi's Denim Jacket" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Category <span className="text-red-500">*</span></label>
              <select name="category" value={form.category} onChange={handleChange} className="input" required>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Brand</label>
              <input name="brand" value={form.brand} onChange={handleChange} className="input" placeholder="Zara, H&M, etc." />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Size <span className="text-red-500">*</span></label>
              <select name="size" value={form.size} onChange={handleChange} className="input" required>
                <option value="">Select size</option>
                {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Condition <span className="text-red-500">*</span></label>
              <select name="condition" value={form.condition} onChange={handleChange} className="input" required>
                <option value="">Select condition</option>
                {CONDITIONS.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Color</label>
              <input name="color" value={form.color} onChange={handleChange} className="input" placeholder="Blue, Black, etc." />
            </div>
            <div>
              <label className="label">Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} className="input">
                {GENDERS.map((g) => <option key={g} value={g} className="capitalize">{g}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Description <span className="text-red-500">*</span></label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4}
              className="input resize-none" placeholder="Describe the item – condition details, how you styled it, why you're selling..." required />
          </div>
        </div>

        {/* Tags */}
        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {POPULAR_TAGS.map((tag) => (
              <button type="button" key={tag} onClick={() => toggleTag(tag)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  selectedTags.includes(tag) ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-300 text-gray-600 hover:border-primary-400'
                }`}>
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="card p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">Pricing</h2>
          <div>
            <label className="label">Price (₹) <span className="text-red-500">*</span></label>
            <input name="price" type="number" value={form.price} onChange={handleChange} className="input" placeholder="0" min="0" required />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="negotiable" checked={form.negotiable} onChange={handleChange} className="w-4 h-4 accent-primary-600" />
            <span className="text-sm text-gray-700">Price is negotiable</span>
          </label>
          <div>
            <label className="label">Listing Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="input">
              <option value="active">Active – visible to buyers</option>
              <option value="draft">Draft – save for later</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
          {loading ? 'Publishing...' : 'Publish Listing'}
        </button>
      </form>
    </div>
  );
}
