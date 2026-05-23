import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, toggleFavorite, checkFavorite, deleteProduct, markAsSold } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

function ContactModal({ email, title, onClose }) {
  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    toast.success('Email copied!');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-bold text-gray-900 text-lg mb-1">Contact Seller</h3>
        <p className="text-sm text-gray-500 mb-4">
          Send an email to the seller about <span className="font-medium text-gray-700">"{title}"</span>
        </p>

        <div className="bg-gray-50 rounded-xl px-4 py-3 flex items-center justify-between gap-3 mb-4">
          <span className="text-gray-800 font-medium text-sm truncate">{email}</span>
          <button onClick={copyEmail} className="text-primary-600 text-xs font-semibold hover:underline shrink-0">
            Copy
          </button>
        </div>

        <a
          href={`mailto:${email}?subject=Interested in "${title}" on Campus Thrift`}
          className="btn-primary w-full text-center py-2.5 block mb-3"
        >
          Open Email App
        </a>
        <button onClick={onClose} className="w-full text-sm text-gray-500 hover:text-gray-700 py-1">
          Close
        </button>
      </div>
    </div>
  );
}

const conditionLabel = { 'new': 'New', 'like-new': 'Like New', 'good': 'Good', 'fair': 'Fair' };

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [favorited, setFavorited] = useState(false);
  const [favLoading, setFavLoading] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getProductById(id);
        setProduct(data);
        if (user) {
          const { data: fav } = await checkFavorite(id);
          setFavorited(fav.favorited);
        }
      } catch {
        toast.error('Product not found');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, user]);

  const handleFavorite = async () => {
    if (!user) { toast.error('Please login to save items'); navigate('/login'); return; }
    setFavLoading(true);
    try {
      const { data } = await toggleFavorite(id);
      setFavorited(data.favorited);
      toast.success(data.favorited ? 'Saved to favorites ♡' : 'Removed from favorites');
    } catch {
      toast.error('Something went wrong');
    } finally {
      setFavLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this listing?')) return;
    try {
      await deleteProduct(id);
      toast.success('Listing deleted');
      navigate('/profile');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleMarkSold = async () => {
    try {
      await markAsSold(id);
      setProduct({ ...product, status: 'sold' });
      toast.success('Marked as sold!');
    } catch {
      toast.error('Failed to update');
    }
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-200 rounded-2xl" />
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  const isOwner = user?._id === product.seller?._id;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-3">
            {product.images?.[activeImg] ? (
              <img src={product.images[activeImg]} alt={product.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl text-gray-300">👕</div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition ${activeImg === i ? 'border-primary-500' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {product.status === 'sold' && (
            <span className="badge bg-red-100 text-red-600 mb-3 text-sm">Sold</span>
          )}

          <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.title}</h1>
          <p className="text-3xl font-bold text-primary-600 mb-1">₹{product.price.toLocaleString()}</p>
          {product.negotiable && <p className="text-sm text-amber-600 mb-4">Price is negotiable</p>}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="badge bg-gray-100 text-gray-600 capitalize">{product.category}</span>
            <span className="badge bg-gray-100 text-gray-600">Size {product.size}</span>
            <span className="badge bg-gray-100 text-gray-600 capitalize">{conditionLabel[product.condition]}</span>
            {product.gender !== 'unisex' && (
              <span className="badge bg-gray-100 text-gray-600 capitalize">{product.gender}</span>
            )}
            {product.brand && <span className="badge bg-primary-50 text-primary-600">{product.brand}</span>}
          </div>

          {product.color && <p className="text-sm text-gray-600 mb-2"><span className="font-medium">Color:</span> {product.color}</p>}

          <p className="text-gray-700 text-sm leading-relaxed mb-4">{product.description}</p>

          {/* Extra tags */}
          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-6">
              {product.tags.map((tag) => (
                <span key={tag} className="badge bg-purple-50 text-purple-600 text-xs">#{tag}</span>
              ))}
            </div>
          )}

          {/* Actions */}
          {!isOwner && product.status !== 'sold' && (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (!user) { toast.error('Please login to contact seller'); navigate('/login'); return; }
                  setShowContact(true);
                }}
                className="btn-primary flex-1 py-3"
              >
                Contact Seller
              </button>
              <button
                onClick={handleFavorite}
                disabled={favLoading}
                className={`btn-outline px-4 py-3 text-xl transition ${favorited ? 'text-red-500 border-red-300 bg-red-50' : ''}`}
              >
                {favorited ? '♥' : '♡'}
              </button>
            </div>
          )}

          {showContact && product.seller?.email && (
            <ContactModal
              email={product.seller.email}
              title={product.title}
              onClose={() => setShowContact(false)}
            />
          )}

          {isOwner && (
            <div className="flex flex-col gap-2">
              {product.status === 'active' && (
                <button onClick={handleMarkSold} className="btn-outline py-2.5">Mark as Sold</button>
              )}
              <Link to={`/edit-listing/${id}`} className="btn-primary text-center py-2.5">Edit Listing</Link>
              <button onClick={handleDelete} className="text-red-500 text-sm hover:underline py-1">Delete Listing</button>
            </div>
          )}

          {/* Seller card */}
          <Link to={`/seller/${product.seller?._id}`} className="mt-6 flex items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
              {product.seller?.profilePhoto ? (
                <img src={product.seller.profilePhoto} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xl font-bold text-gray-400">
                  {product.seller?.name?.[0]}
                </div>
              )}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{product.seller?.name}</p>
              {product.seller?.college && <p className="text-xs text-gray-500">{product.seller?.college}</p>}
              <p className="text-xs text-primary-600 mt-0.5">View profile →</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
