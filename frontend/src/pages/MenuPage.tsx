import { useEffect, useState } from 'react';
import { foodItemApi } from '../lib/api';
import type { FoodItem } from '../types';
import { Search, BookOpen, Flame, Tag, Filter } from 'lucide-react';

const CATEGORIES = ['All', 'Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Snack', 'Breakfast', 'Salad', 'Soup', 'Side Dish', 'Special'];

export const MenuPage = () => {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [filtered, setFiltered] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    foodItemApi.getAll().then(data => {
      const avail = data.filter(i => i.available);
      setItems(avail);
      setFiltered(avail);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = items;
    if (activeCategory !== 'All') result = result.filter(i => i.category === activeCategory);
    if (search) result = result.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));
    setFiltered(result);
  }, [search, activeCategory, items]);

  const categories = ['All', ...CATEGORIES.slice(1).filter(c => items.some(i => i.category === c))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 bg-saffron-500/10 text-saffron-600 px-4 py-1.5 rounded-full text-sm font-medium mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          Our Menu
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal-900 mb-3">
          Taste the <span className="text-saffron-500 italic">Difference</span>
        </h1>
        <p className="text-charcoal-700/60 max-w-md mx-auto">Freshly crafted dishes made with the finest ingredients</p>
      </div>

      {/* Search & filters */}
      <div className="mb-6 space-y-3 animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            className="input-field pl-10"
            placeholder="Search dishes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 justify-center flex-wrap">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activeCategory === c ? 'bg-saffron-500 text-white shadow-sm' : 'bg-white border border-cream-200 text-charcoal-700 hover:border-saffron-400'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card h-72 animate-pulse">
              <div className="h-44 bg-cream-200" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-cream-200 rounded w-3/4" />
                <div className="h-3 bg-cream-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Filter className="w-12 h-12 mx-auto mb-3 text-charcoal-700/20" />
          <p className="text-charcoal-700/50 font-medium">No dishes found</p>
          <button onClick={() => { setSearch(''); setActiveCategory('All'); }} className="mt-3 text-saffron-500 text-sm font-medium hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="card group animate-fade-up overflow-hidden"
              style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'both' }}
            >
              <div className="relative h-48 overflow-hidden bg-cream-100">
                <img
                  src={item.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <span className="font-mono font-bold text-white text-lg">₹{Number(item.price).toFixed(2)}</span>
                  {item.category && (
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  )}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold text-lg text-charcoal-900 leading-tight mb-1">{item.name}</h3>
                {item.description && <p className="text-sm text-charcoal-700/60 line-clamp-2 leading-relaxed mb-2">{item.description}</p>}
                {item.calories && (
                  <div className="flex items-center gap-1 text-xs text-charcoal-700/50">
                    <Flame className="w-3 h-3 text-ember-400" />
                    {item.calories} calories
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
