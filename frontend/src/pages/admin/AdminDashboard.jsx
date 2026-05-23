import { useState, useEffect } from 'react';
import {
  adminGetStats, adminGetUsers, adminDeleteUser,
  adminGetProducts, adminDeleteProduct,
} from '../../services/api';
import toast from 'react-hot-toast';

const TABS = ['Overview', 'Users', 'Listings'];

export default function AdminDashboard() {
  const [tab, setTab] = useState('Overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [s, u, p] = await Promise.all([adminGetStats(), adminGetUsers(), adminGetProducts()]);
        setStats(s.data);
        setUsers(u.data);
        setProducts(p.data);
      } catch {
        toast.error('Failed to load admin data');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleDeleteUser = async (id, name) => {
    if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    try {
      await adminDeleteUser(id);
      setUsers(users.filter((u) => u._id !== id));
      toast.success('User removed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleDeleteProduct = async (id, title) => {
    if (!confirm(`Delete listing "${title}"?`)) return;
    try {
      await adminDeleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      toast.success('Listing removed');
    } catch {
      toast.error('Failed');
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading admin panel...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition ${tab === t ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'Overview' && stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: stats.totalUsers, emoji: '👥' },
            { label: 'Total Listings', value: stats.totalProducts, emoji: '🛍️' },
            { label: 'Active', value: stats.activeProducts, emoji: '✅' },
            { label: 'Sold', value: stats.soldProducts, emoji: '🤝' },
          ].map((s) => (
            <div key={s.label} className="card p-5 text-center">
              <span className="text-3xl">{s.emoji}</span>
              <p className="text-2xl font-bold text-gray-900 mt-2">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Users */}
      {tab === 'Users' && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Name</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden sm:table-cell">Email</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden md:table-cell">Joined</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-xs shrink-0">
                        {u.name?.[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{u.name}</p>
                        {u.isAdmin && <span className="badge bg-purple-100 text-purple-600 text-xs">Admin</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{u.email}</td>
                  <td className="px-4 py-3 text-gray-400 hidden md:table-cell">
                    {new Date(u.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {!u.isAdmin && (
                      <button onClick={() => handleDeleteUser(u._id, u.name)}
                        className="text-red-500 hover:text-red-600 text-xs font-medium">
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Products */}
      {tab === 'Listings' && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Title</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden sm:table-cell">Seller</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Price</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900 truncate max-w-[140px]">{p.title}</p>
                    <p className="text-xs text-gray-400 capitalize">{p.category}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell truncate max-w-[120px]">
                    {p.seller?.name}
                  </td>
                  <td className="px-4 py-3 text-gray-700 font-medium">₹{p.price}</td>
                  <td className="px-4 py-3">
                    <span className={`badge text-xs capitalize ${
                      p.status === 'active' ? 'bg-green-100 text-green-700' :
                      p.status === 'sold' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                    }`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleDeleteProduct(p._id, p.title)}
                      className="text-red-500 hover:text-red-600 text-xs font-medium">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
