import { Pencil, Trash2, Flame, Tag, ToggleLeft, ToggleRight } from 'lucide-react';
import type { FoodItem } from '../types';

const categoryColors: Record<string, string> = {
  'Appetizer': 'bg-amber-100 text-amber-800',
  'Main Course': 'bg-orange-100 text-orange-800',
  'Dessert': 'bg-pink-100 text-pink-800',
  'Beverage': 'bg-blue-100 text-blue-800',
  'Snack': 'bg-yellow-100 text-yellow-800',
  'Breakfast': 'bg-lime-100 text-lime-800',
  'Salad': 'bg-green-100 text-green-800',
  'Soup': 'bg-red-100 text-red-800',
  'Side Dish': 'bg-violet-100 text-violet-800',
  'Special': 'bg-rose-100 text-rose-800',
};

const FOOD_PLACEHOLDERS = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
];

interface FoodCardProps {
  item: FoodItem;
  onEdit: (item: FoodItem) => void;
  onDelete: (id: number) => void;
  index?: number;
}

export const FoodCard = ({ item, onEdit, onDelete, index = 0 }: FoodCardProps) => {
  const placeholder = FOOD_PLACEHOLDERS[index % FOOD_PLACEHOLDERS.length];
  const catStyle = item.category ? categoryColors[item.category] || 'bg-gray-100 text-gray-700' : '';

  return (
    <div className="card group animate-fade-up" style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}>
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-cream-100">
        <img
          src={item.image_url || placeholder}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { (e.target as HTMLImageElement).src = placeholder; }}
        />
        {/* Availability badge */}
        <div className={`absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium shadow-sm
          ${item.available ? 'bg-forest-700 text-white' : 'bg-gray-500 text-white'}`}>
          {item.available ? <ToggleRight className="w-3 h-3" /> : <ToggleLeft className="w-3 h-3" />}
          {item.available ? 'Available' : 'Unavailable'}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-display font-semibold text-lg text-charcoal-900 leading-tight line-clamp-1">{item.name}</h3>
          <span className="font-mono text-saffron-500 font-semibold text-base whitespace-nowrap">₹{Number(item.price).toFixed(2)}</span>
        </div>

        {item.description && (
          <p className="text-sm text-charcoal-700/70 line-clamp-2 mb-3 leading-relaxed">{item.description}</p>
        )}

        <div className="flex items-center gap-2 flex-wrap mb-4">
          {item.category && (
            <span className={`badge ${catStyle}`}>
              <Tag className="w-2.5 h-2.5 mr-1" />
              {item.category}
            </span>
          )}
          {item.calories && (
            <span className="badge bg-cream-200 text-charcoal-700">
              <Flame className="w-2.5 h-2.5 mr-1 text-ember-500" />
              {item.calories} cal
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-cream-100">
          <button
            onClick={() => onEdit(item)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium bg-cream-100 hover:bg-saffron-500 hover:text-white text-charcoal-700 transition-all duration-200"
          >
            <Pencil className="w-3.5 h-3.5" />
            Edit
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium bg-cream-100 hover:bg-ember-500 hover:text-white text-charcoal-700 transition-all duration-200"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
