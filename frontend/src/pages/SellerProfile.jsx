import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getSellerProfile } from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

export default function SellerProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSellerProfile(id)
      .then(({ data }) => setData(data))
      .catch(() => toast.error('Seller not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="card p-6 mb-6 animate-pulse">
        <div className="flex gap-4">
          <div className="w-20 h-20 rounded-full bg-gray-200" />
          <div className="space-y-2 flex-1">
            <div className="h-6 bg-gray-200 rounded w-1/3" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </div>
  );

  if (!data) return null;

  const { user, listings } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Seller Info */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 shrink-0">
            {user.profilePhoto ? (
              <img src={user.profilePhoto} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">
                {user.name?.[0]}
              </div>
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{user.name}</h1>
            {user.college && <p className="text-sm text-gray-600 mt-0.5">🎓 {user.college}</p>}
            {user.location && <p className="text-sm text-gray-500 mt-0.5">📍 {user.location}</p>}
            {user.bio && <p className="text-sm text-gray-700 mt-2">{user.bio}</p>}
            <p className="text-xs text-gray-400 mt-2">
              Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 text-center">
          <p className="text-lg font-bold text-gray-900">{listings.length}</p>
          <p className="text-xs text-gray-500">Active Listings</p>
        </div>
      </div>

      {/* Listings */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">Items for Sale</h2>

      {listings.length === 0 ? (
        <EmptyState emoji="🛍️" title="No active listings" subtitle="This seller hasn't listed anything yet." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {listings.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
