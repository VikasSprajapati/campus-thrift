import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import FilterBar from '../components/FilterBar';
import { Link } from 'react-router-dom';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [sort, setSort] = useState('newest');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    condition: '',
    gender: '',
    minPrice: '',
    maxPrice: '',
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { sort, ...filters };
      if (keyword) params.keyword = keyword;
      const { data } = await getProducts(params);
      setProducts(data.products);
      setTotal(data.total);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [keyword, sort, filters]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const clearFilters = () => {
    setFilters({ category: '', condition: '', gender: '', minPrice: '', maxPrice: '' });
    setKeyword('');
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Search + Sort */}
      <div className="flex gap-3 mb-6">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search for clothes, brands, styles..."
            className="input flex-1"
          />
          <button type="submit" className="btn-primary px-5">Search</button>
        </form>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`md:hidden flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-medium transition ${
            activeFilterCount > 0 ? 'border-primary-500 text-primary-600 bg-primary-50' : 'border-gray-300 text-gray-600'
          }`}
        >
          Filters {activeFilterCount > 0 && <span className="badge bg-primary-600 text-white text-xs">{activeFilterCount}</span>}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters – desktop */}
        <aside className="hidden md:block w-64 shrink-0">
          <FilterBar filters={filters} onChange={setFilters} onClear={clearFilters} />
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Mobile Filter Drawer */}
          {showFilters && (
            <div className="md:hidden mb-4">
              <FilterBar filters={filters} onChange={setFilters} onClear={() => { clearFilters(); setShowFilters(false); }} />
            </div>
          )}

          {/* Sort + count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              {loading ? 'Loading...' : `${total} item${total !== 1 ? 's' : ''} found`}
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm border border-gray-300 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[...Array(9)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <EmptyState
              emoji="🛍️"
              title="No items found"
              subtitle="Try adjusting your search or filters"
              action={<button onClick={clearFilters} className="btn-outline">Clear Filters</button>}
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {products.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
