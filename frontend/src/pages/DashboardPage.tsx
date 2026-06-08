import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { foodItemApi } from '../lib/api';
import type { FoodItem } from '../types';
import { TrendingUp, Package, CheckCircle, XCircle, ChefHat, ArrowRight, Flame, DollarSign } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, color, delay }: {
  icon: React.ElementType; label: string; value: string | number; color: string; delay: number;
}) => (
  <div className="card p-5 animate-fade-up" style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-700/60 mb-1">{label}</p>
        <p className={`font-display text-3xl font-bold ${color}`}>{value}</p>
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color === 'text-saffron-500' ? 'bg-saffron-500/10' : color === 'text-forest-700' ? 'bg-green-100' : color === 'text-ember-500' ? 'bg-red-100' : 'bg-blue-100'}`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
    </div>
  </div>
);

export const DashboardPage = () => {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    foodItemApi.getAll().then(setItems).finally(() => setLoading(false));
  }, []);

  const totalItems = items.length;
  const available = items.filter(i => i.available).length;
  const unavailable = totalItems - available;
  const avgPrice = totalItems ? (items.reduce((s, i) => s + Number(i.price), 0) / totalItems).toFixed(2) : '0.00';
  const categories = [...new Set(items.map(i => i.category).filter(Boolean))];

  const recentItems = [...items].slice(0, 4);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="w-12 h-12 rounded-full border-4 border-saffron-200 border-t-saffron-500 animate-spin mx-auto mb-3" />
        <p className="text-charcoal-700/60 font-medium">Loading dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero */}
      <div className="mb-8 animate-fade-up">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-saffron-500 flex items-center justify-center">
            <ChefHat className="w-5 h-5 text-white" />
          </div>
          <h1 className="section-title">Dashboard</h1>
        </div>
        <p className="text-charcoal-700/60 ml-14 font-body">Your food menu at a glance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Package} label="Total Items" value={totalItems} color="text-charcoal-800" delay={0} />
        <StatCard icon={CheckCircle} label="Available" value={available} color="text-forest-700" delay={60} />
        <StatCard icon={XCircle} label="Unavailable" value={unavailable} color="text-ember-500" delay={120} />
        <StatCard icon={DollarSign} label="Avg. Price" value={`₹${avgPrice}`} color="text-saffron-500" delay={180} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Items */}
        <div className="lg:col-span-2 card animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="px-5 py-4 border-b border-cream-100 flex items-center justify-between">
            <h2 className="font-display font-semibold text-lg text-charcoal-900">Recent Items</h2>
            <Link to="/manage" className="text-saffron-500 hover:text-saffron-600 text-sm font-medium flex items-center gap-1 transition-colors">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-cream-50">
            {recentItems.length === 0 ? (
              <div className="py-12 text-center text-charcoal-700/50">
                <Package className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p>No items yet</p>
              </div>
            ) : recentItems.map(item => (
              <div key={item.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-cream-50 transition-colors">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-cream-100 flex-shrink-0">
                  <img
                    src={item.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'; }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-charcoal-900 truncate">{item.name}</p>
                  <p className="text-xs text-charcoal-700/50">{item.category || 'Uncategorized'}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-semibold text-saffron-500">₹{Number(item.price).toFixed(2)}</p>
                  <span className={`text-xs font-medium ${item.available ? 'text-forest-700' : 'text-ember-500'}`}>
                    {item.available ? 'In Stock' : 'Out'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="card animate-fade-up" style={{ animationDelay: '260ms', animationFillMode: 'both' }}>
          <div className="px-5 py-4 border-b border-cream-100">
            <h2 className="font-display font-semibold text-lg text-charcoal-900">Categories</h2>
          </div>
          <div className="p-5 space-y-3">
            {categories.length === 0 ? (
              <p className="text-charcoal-700/50 text-sm text-center py-6">No categories yet</p>
            ) : categories.map(cat => {
              const count = items.filter(i => i.category === cat).length;
              const pct = Math.round((count / totalItems) * 100);
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-charcoal-800">{cat}</span>
                    <span className="text-charcoal-700/50">{count} items</span>
                  </div>
                  <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                    <div className="h-full bg-saffron-500 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick actions */}
          <div className="px-5 pb-5">
            <Link to="/manage" className="btn-primary w-full flex items-center justify-center gap-2 text-sm">
              <ChefHat className="w-4 h-4" />
              Manage Menu
            </Link>
          </div>
        </div>
      </div>

      {/* Top calorie items */}
      {items.filter(i => i.calories).length > 0 && (
        <div className="mt-6 card animate-fade-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
          <div className="px-5 py-4 border-b border-cream-100">
            <h2 className="font-display font-semibold text-lg text-charcoal-900 flex items-center gap-2">
              <Flame className="w-4 h-4 text-ember-500" /> Top Calorie Items
            </h2>
          </div>
          <div className="p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[...items].filter(i => i.calories).sort((a, b) => (b.calories || 0) - (a.calories || 0)).slice(0, 5).map(item => (
              <div key={item.id} className="text-center p-3 rounded-xl bg-cream-50 hover:bg-cream-100 transition-colors">
                <p className="font-display font-bold text-xl text-ember-500">{item.calories}</p>
                <p className="text-xs text-charcoal-700/60 mt-0.5">cal</p>
                <p className="text-sm font-medium text-charcoal-800 mt-1 truncate">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
