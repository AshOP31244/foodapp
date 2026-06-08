import { useState, useEffect } from 'react';
import { X, ChefHat } from 'lucide-react';
import type { FoodItem, FoodItemFormData } from '../types';

const CATEGORIES = [
  'Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Snack',
  'Breakfast', 'Salad', 'Soup', 'Side Dish', 'Special'
];

interface FoodFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FoodItemFormData) => Promise<void>;
  editItem?: FoodItem | null;
}

const emptyForm: FoodItemFormData = {
  name: '', description: '', price: '', category: '',
  calories: '', image_url: '', available: true,
};

export const FoodFormModal = ({ isOpen, onClose, onSubmit, editItem }: FoodFormModalProps) => {
  const [form, setForm] = useState<FoodItemFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; price?: string; calories?: string }>({});

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name,
        description: editItem.description || '',
        price: String(editItem.price),
        category: editItem.category || '',
        calories: editItem.calories ? String(editItem.calories) : '',
        image_url: editItem.image_url || '',
        available: editItem.available,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editItem, isOpen]);

  const validate = () => {
    const e: { name?: string; price?: string; calories?: string } = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.price || isNaN(parseFloat(form.price)) || parseFloat(form.price) < 0) e.price = 'Valid price is required';
    if (form.calories && (isNaN(parseInt(form.calories)) || parseInt(form.calories) < 0)) e.calories = 'Must be a positive number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit(form);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal-900/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-saffron-500 to-saffron-600">
          <div className="flex items-center gap-2 text-white">
            <ChefHat className="w-5 h-5" />
            <h2 className="font-display font-bold text-lg">{editItem ? 'Edit Food Item' : 'Add New Item'}</h2>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide mb-1.5">Name *</label>
              <input
                className={`input-field ${errors.name ? 'border-ember-500 ring-1 ring-ember-400/30' : ''}`}
                placeholder="e.g. Butter Chicken"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              />
              {errors.name && <p className="text-ember-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide mb-1.5">Price (₹) *</label>
              <input
                type="number" min="0" step="0.01"
                className={`input-field ${errors.price ? 'border-ember-500 ring-1 ring-ember-400/30' : ''}`}
                placeholder="0.00"
                value={form.price}
                onChange={e => setForm(p => ({ ...p, price: e.target.value }))}
              />
              {errors.price && <p className="text-ember-500 text-xs mt-1">{errors.price}</p>}
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide mb-1.5">Category</label>
              <select
                className="input-field"
                value={form.category}
                onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
              >
                <option value="">Select category...</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Calories */}
            <div>
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide mb-1.5">Calories</label>
              <input
                type="number" min="0"
                className={`input-field ${errors.calories ? 'border-ember-500 ring-1 ring-ember-400/30' : ''}`}
                placeholder="e.g. 450"
                value={form.calories}
                onChange={e => setForm(p => ({ ...p, calories: e.target.value }))}
              />
              {errors.calories && <p className="text-ember-500 text-xs mt-1">{errors.calories}</p>}
            </div>

            {/* Available */}
            <div className="flex items-center gap-3 pt-1">
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide">Available</label>
              <button
                type="button"
                onClick={() => setForm(p => ({ ...p, available: !p.available }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.available ? 'bg-forest-700' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${form.available ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
              <span className="text-sm text-charcoal-700/70">{form.available ? 'Yes' : 'No'}</span>
            </div>

            {/* Image URL */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide mb-1.5">Image URL</label>
              <input
                className="input-field"
                placeholder="https://..."
                value={form.image_url}
                onChange={e => setForm(p => ({ ...p, image_url: e.target.value }))}
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-charcoal-700 uppercase tracking-wide mb-1.5">Description</label>
              <textarea
                rows={3}
                className="input-field resize-none"
                placeholder="Describe the dish..."
                value={form.description}
                onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-6 py-4 bg-cream-50 border-t border-cream-200">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary flex-1 disabled:opacity-60">
            {loading ? 'Saving...' : editItem ? 'Update Item' : 'Add Item'}
          </button>
        </div>
      </div>
    </div>
  );
};
