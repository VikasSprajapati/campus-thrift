import { Link } from 'react-router-dom';

const conditionColors = {
  'new': 'bg-green-100 text-green-700',
  'like-new': 'bg-blue-100 text-blue-700',
  'good': 'bg-yellow-100 text-yellow-700',
  'fair': 'bg-orange-100 text-orange-700',
};

const conditionLabel = {
  'new': 'New',
  'like-new': 'Like New',
  'good': 'Good',
  'fair': 'Fair',
};

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="card group hover:shadow-md transition-shadow duration-200 block">
      {/* Image */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-gray-300">👕</div>
        )}
        {product.status === 'sold' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-800 font-bold px-3 py-1 rounded-full text-sm">SOLD</span>
          </div>
        )}
        {product.negotiable && (
          <span className="absolute top-2 left-2 badge bg-accent/20 text-amber-700 text-xs">Negotiable</span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="font-semibold text-gray-900 text-sm truncate">{product.title}</p>
        <p className="text-xs text-gray-500 mt-0.5 truncate">{product.brand || product.category}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-primary-600 font-bold text-base">₹{product.price.toLocaleString()}</span>
          <span className={`badge text-xs ${conditionColors[product.condition] || 'bg-gray-100 text-gray-600'}`}>
            {conditionLabel[product.condition] || product.condition}
          </span>
        </div>

        <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
          <span className="w-4 h-4 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {product.seller?.profilePhoto ? (
              <img src={product.seller.profilePhoto} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-400 text-xs">{product.seller?.name?.[0]}</span>
            )}
          </span>
          <span className="truncate">{product.seller?.name}</span>
          <span>· Size {product.size}</span>
        </div>
      </div>
    </Link>
  );
}
