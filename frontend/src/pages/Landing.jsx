import { Link } from 'react-router-dom';

const CATEGORIES = [
  { label: 'Tops', emoji: '👕', value: 'tops' },
  { label: 'Bottoms', emoji: '👖', value: 'bottoms' },
  { label: 'Dresses', emoji: '👗', value: 'dresses' },
  { label: 'Shoes', emoji: '👟', value: 'shoes' },
  { label: 'Accessories', emoji: '👜', value: 'accessories' },
  { label: 'Outerwear', emoji: '🧥', value: 'outerwear' },
  { label: 'Ethnic', emoji: '🥻', value: 'ethnic' },
  { label: 'Other', emoji: '✨', value: 'other' },
];

export default function Landing() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 py-20 px-4 text-center">
        <span className="inline-block badge bg-primary-100 text-primary-600 mb-4 text-sm px-4 py-1">
          🌿 Sustainable · Affordable · Stylish
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
          Buy & Sell Fashion<br />
          <span className="text-primary-600">On Campus</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
          Campus Thrift is where students discover pre-loved fashion, list items in minutes, and shop sustainably.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/shop" className="btn-primary text-base py-3 px-8">Browse Items</Link>
          <Link to="/register" className="btn-outline text-base py-3 px-8">Start Selling</Link>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto py-12 px-4 grid grid-cols-3 gap-6 text-center">
        {[
          { value: '500+', label: 'Items Listed' },
          { value: '200+', label: 'Happy Sellers' },
          { value: '₹0', label: 'Platform Fee' },
        ].map((s) => (
          <div key={s.label}>
            <p className="text-3xl font-bold text-primary-600">{s.value}</p>
            <p className="text-gray-500 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Shop by Category</h2>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.value}
              to={`/shop?category=${cat.value}`}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl border border-gray-100 hover:border-primary-300 hover:bg-primary-50 transition group"
            >
              <span className="text-3xl">{cat.emoji}</span>
              <span className="text-xs font-medium text-gray-700 group-hover:text-primary-600">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', emoji: '📸', title: 'List Your Item', desc: 'Snap a photo, fill in the details, and post your listing in under 2 minutes.' },
              { step: '2', emoji: '💬', title: 'Connect with Buyers', desc: 'Buyers contact you directly via email. No middlemen, no commission.' },
              { step: '3', emoji: '🤝', title: 'Complete the Deal', desc: 'Meet on campus, exchange the item, and you both win.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-2xl mx-auto mb-4">
                  {item.emoji}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center bg-primary-600">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to thrift?</h2>
        <p className="text-primary-100 mb-8 max-w-md mx-auto">Join hundreds of students already buying and selling on Campus Thrift.</p>
        <Link to="/register" className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-xl hover:bg-primary-50 transition inline-block">
          Create Free Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        <p>© 2025 Campus Thrift · Made with 💜 for students</p>
      </footer>
    </div>
  );
}
