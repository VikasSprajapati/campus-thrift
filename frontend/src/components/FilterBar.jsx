const CATEGORIES = ['tops', 'bottoms', 'dresses', 'shoes', 'accessories', 'outerwear', 'ethnic', 'other'];
const CONDITIONS = ['new', 'like-new', 'good', 'fair'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', '6 UK', '7 UK', '8 UK', '9 UK', '10 UK', '28', '30', '32', '34'];
const GENDERS = ['men', 'women', 'unisex'];

export default function FilterBar({ filters, onChange, onClear }) {
  const set = (key, val) => onChange({ ...filters, [key]: val === filters[key] ? '' : val });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">Filters</h3>
        <button onClick={onClear} className="text-xs text-primary-600 hover:underline">Clear all</button>
      </div>

      {/* Category */}
      <div>
        <p className="label">Category</p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => set('category', c)}
              className={`text-xs px-3 py-1.5 rounded-full border transition capitalize ${
                filters.category === c
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 text-gray-600 hover:border-primary-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <p className="label">Condition</p>
        <div className="flex flex-wrap gap-2">
          {CONDITIONS.map((c) => (
            <button
              key={c}
              onClick={() => set('condition', c)}
              className={`text-xs px-3 py-1.5 rounded-full border transition capitalize ${
                filters.condition === c
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 text-gray-600 hover:border-primary-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <p className="label">Gender</p>
        <div className="flex flex-wrap gap-2">
          {GENDERS.map((g) => (
            <button
              key={g}
              onClick={() => set('gender', g)}
              className={`text-xs px-3 py-1.5 rounded-full border transition capitalize ${
                filters.gender === g
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 text-gray-600 hover:border-primary-400'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="label">Price Range</p>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min ₹"
            value={filters.minPrice || ''}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className="input text-xs py-1.5"
          />
          <span className="text-gray-400 text-sm">–</span>
          <input
            type="number"
            placeholder="Max ₹"
            value={filters.maxPrice || ''}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className="input text-xs py-1.5"
          />
        </div>
      </div>
    </div>
  );
}
