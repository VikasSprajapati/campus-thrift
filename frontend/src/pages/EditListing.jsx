import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductById, updateProduct } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CATEGORIES = ['tops', 'bottoms', 'dresses', 'shoes', 'accessories', 'outerwear', 'ethnic', 'other'];
const CONDITIONS = ['new', 'like-new', 'good', 'fair'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', '6 UK', '7 UK', '8 UK', '9 UK', '10 UK', '28', '30', '32', '34'];
const GENDERS = ['men', 'women', 'unisex'];
const POPULAR_TAGS = ['vintage', 'oversized', 'streetwear', 'ethnic', 'formal', 'casual', 'Y2K', 'denim', 'sneakers', 'boho', 'minimal'];

export default function EditListing() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [newImages, setNewImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', category: '', brand: '',
    size: '', condition: '', color: '', price: '',
    negotiable: false, gender: 'unisex', status: 'active',
  });

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getProductById(id);
        if (data.seller._id !== user._id) { navigate('/'); return; }
        setForm({
          title: data.title, description: data.description, category: data.category,
          brand: data.brand || '', size: data.size, condition: data.condition,
          color: data.color || '', price: data.price, negotiable: data.negotiable,
          gender: data.gender, status: data.status,
        });
        setSelectedTags(data.tags || []);
        setPreviews(data.images || []);
      } catch {
        toast.error('Product not found');
        navigate('/profile');
      } finally {
        setFetching(false);
      }
    };
    fetch();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const toggleTag = (tag) => {
    setSelectedTags(selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      newImages.forEach((img) => fd.append('images', img));
      fd.append('tags', selectedTags.join(','));
      await updateProduct(id, fd);
      toast.success('Listing updated!');
      navigate(`/product/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Listing</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Current images */}
        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Photos</h2>
          <div className="flex flex-wrap gap-3 mb-3">
            {previews.map((src, i) => (
              <div key={i} className="w-24 h-24 rounded-xl overflow-hidden border border-gray-200">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <label className="btn-outline text-sm cursor-pointer inline-block">
            Replace Photos
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
          </label>
        </div>

        {/* Same fields as AddListing */}
        <div className="card p-5 space-y-4">
          <h2 className="font-semibold text-gray-800">Item Details</h2>
          <div>
            <label className="label">Title</label>
            <input name="title" value={form.title} onChange={handleChange} className="input" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="input" required>
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Brand</label>
              <input name="brand" value={form.brand} onChange={handleChange} className="input" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Size</label>
              <select name="size" value={form.size} onChange={handleChange} className="input" required>
                {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Condition</label>
              <select name="condition" value={form.condition} onChange={handleChange} className="input" required>
                {CONDITIONS.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Color</label>
              <input name="color" value={form.color} onChange={handleChange} className="input" />
            </div>
            <div>
              <label className="label">Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} className="input">
                {GENDERS.map((g) => <option key={g} value={g} className="capitalize">{g}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input resize-none" required />
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {POPULAR_TAGS.map((tag) => (
              <button type="button" key={tag} onClick={() => toggleTag(tag)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  selectedTags.includes(tag) ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-300 text-gray-600'
                }`}>
                #{tag}
              </button>
            ))}
          </div>
        </div>

        <div className="card p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">Pricing</h2>
          <div>
            <label className="label">Price (₹)</label>
            <input name="price" type="number" value={form.price} onChange={handleChange} className="input" min="0" required />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="negotiable" checked={form.negotiable} onChange={handleChange} className="w-4 h-4 accent-primary-600" />
            <span className="text-sm text-gray-700">Price is negotiable</span>
          </label>
          <div>
            <label className="label">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="input">
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
