import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyListings, getProfile, updateProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [listings, setListings] = useState([]);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', college: '', bio: '', location: '' });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');

  useEffect(() => {
    getProfile().then(({ data }) => {
      setForm({ name: data.name, college: data.college || '', bio: data.bio || '', location: data.location || '' });
      setPhotoPreview(data.profilePhoto || '');
    });
    getMyListings().then(({ data }) => setListings(data));
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photoFile) fd.append('profilePhoto', photoFile);
      const { data } = await updateProfile(fd);
      updateUser(data);
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const activeListings = listings.filter((l) => l.status === 'active');
  const soldListings = listings.filter((l) => l.status === 'sold');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Card */}
      <div className="card p-6 mb-8">
        <div className="flex items-start gap-5">
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
              {photoPreview ? (
                <img src={photoPreview} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">
                  {user?.name?.[0]}
                </div>
              )}
            </div>
            {editing && (
              <label className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center cursor-pointer">
                <span className="text-white text-xs">+</span>
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
            )}
          </div>

          <div className="flex-1 min-w-0">
            {!editing ? (
              <>
                <h1 className="text-xl font-bold text-gray-900">{user?.name}</h1>
                <p className="text-sm text-gray-500 mt-0.5">{user?.email}</p>
                {form.college && <p className="text-sm text-gray-600 mt-1">🎓 {form.college}</p>}
                {form.location && <p className="text-sm text-gray-500 mt-0.5">📍 {form.location}</p>}
                {form.bio && <p className="text-sm text-gray-700 mt-2">{form.bio}</p>}
                <button onClick={() => setEditing(true)} className="btn-outline text-sm py-1.5 px-4 mt-3">
                  Edit Profile
                </button>
              </>
            ) : (
              <form onSubmit={handleSave} className="space-y-3 w-full">
                <div>
                  <label className="label">Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" required />
                </div>
                <div>
                  <label className="label">College / University</label>
                  <input value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} className="input" placeholder="IIT Bombay" />
                </div>
                <div>
                  <label className="label">Location</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input" placeholder="Mumbai" />
                </div>
                <div>
                  <label className="label">Bio</label>
                  <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={2} className="input resize-none" maxLength={200} />
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={saving} className="btn-primary py-1.5 px-4 text-sm">{saving ? 'Saving...' : 'Save'}</button>
                  <button type="button" onClick={() => setEditing(false)} className="btn-outline py-1.5 px-4 text-sm">Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100 text-center">
          <div>
            <p className="text-xl font-bold text-gray-900">{listings.length}</p>
            <p className="text-xs text-gray-500">Total Listed</p>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{activeListings.length}</p>
            <p className="text-xs text-gray-500">Active</p>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{soldListings.length}</p>
            <p className="text-xs text-gray-500">Sold</p>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">My Listings</h2>
        <Link to="/add-listing" className="btn-primary text-sm py-1.5 px-4">+ Add New</Link>
      </div>

      {listings.length === 0 ? (
        <EmptyState emoji="🛍️" title="No listings yet" subtitle="Start selling to the campus community!"
          action={<Link to="/add-listing" className="btn-primary">List First Item</Link>} />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {listings.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
