import { useEffect, useState, useCallback } from 'react';
import { foodItemApi } from '../lib/api';
import type { FoodItem, FoodItemFormData } from '../types';
import { FoodCard } from '../components/FoodCard';
import { FoodFormModal } from '../components/FoodFormModal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ToastContainer } from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { Plus, Search, Trash2, ChefHat, RefreshCw, LayoutGrid, List } from 'lucide-react';

export const ManagePage = () => {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<FoodItem | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showDeleteAll, setShowDeleteAll] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  const fetchItems = useCallback(async (name?: string) => {
    setLoading(true);
    try {
      const data = await foodItemApi.getAll(name);
      setItems(data);
    } catch {
      addToast('Failed to load food items', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    fetchItems(searchInput || undefined);
  };

  const clearSearch = () => {
    setSearch('');
    setSearchInput('');
    fetchItems();
  };

  const handleCreate = async (form: FoodItemFormData) => {
    await foodItemApi.create(form);
    addToast(`"${form.name}" added successfully!`, 'success');
    fetchItems(search || undefined);
  };

  const handleUpdate = async (form: FoodItemFormData) => {
    if (!editItem) return;
    await foodItemApi.update(editItem.id, form);
    addToast(`"${form.name}" updated!`, 'success');
    fetchItems(search || undefined);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const item = items.find(i => i.id === deleteId);
    await foodItemApi.delete(deleteId);
    addToast(`"${item?.name}" deleted`, 'info');
    setDeleteId(null);
    fetchItems(search || undefined);
  };

  const handleDeleteAll = async () => {
    await foodItemApi.deleteAll();
    addToast('All food items deleted', 'info');
    setShowDeleteAll(false);
    fetchItems();
  };

  const openEdit = (item: FoodItem) => {
    setEditItem(item);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditItem(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 animate-fade-up">
        <div>
          <h1 className="section-title flex items-center gap-3">
            <ChefHat className="w-7 h-7 text-saffron-500" />
            Manage Items
          </h1>
          <p className="text-charcoal-700/60 text-sm mt-1">
            {items.length} item{items.length !== 1 ? 's' : ''} {search ? `matching "${search}"` : 'total'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button onClick={() => setShowDeleteAll(true)} className="btn-danger flex items-center gap-2 text-sm">
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Delete All</span>
            </button>
          )}
          <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6 animate-fade-up" style={{ animationDelay: '60ms', animationFillMode: 'both' }}>
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            className="input-field pl-10"
            placeholder="Search by name..."
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary text-sm px-4">Search</button>
        {search && (
          <button type="button" onClick={clearSearch} className="btn-secondary text-sm px-4 flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" /> Clear
          </button>
        )}
        {/* View toggle */}
        <div className="flex border border-cream-200 rounded-lg overflow-hidden bg-white">
          <button type="button" onClick={() => setViewMode('grid')} className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-saffron-500 text-white' : 'text-charcoal-700 hover:bg-cream-100'}`}>
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => setViewMode('list')} className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-saffron-500 text-white' : 'text-charcoal-700 hover:bg-cream-100'}`}>
            <List className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-10 h-10 rounded-full border-4 border-saffron-200 border-t-saffron-500 animate-spin mx-auto mb-3" />
            <p className="text-charcoal-700/60 text-sm">Loading...</p>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 animate-fade-in">
          <div className="w-20 h-20 rounded-2xl bg-cream-200 flex items-center justify-center mx-auto mb-4">
            <ChefHat className="w-9 h-9 text-charcoal-700/30" />
          </div>
          <h3 className="font-display text-xl font-semibold text-charcoal-900 mb-1">No items found</h3>
          <p className="text-charcoal-700/50 text-sm mb-4">{search ? 'Try a different search term' : 'Start by adding your first food item'}</p>
          {!search && (
            <button onClick={() => setShowForm(true)} className="btn-primary inline-flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add First Item
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <FoodCard key={item.id} item={item} onEdit={openEdit} onDelete={setDeleteId} index={i} />
          ))}
        </div>
      ) : (
        /* List view */
        <div className="card divide-y divide-cream-50 animate-fade-in">
          {items.map((item, i) => (
            <div key={item.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-cream-50 transition-colors animate-fade-up" style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'both' }}>
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-cream-100 flex-shrink-0">
                <img
                  src={item.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'; }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-charcoal-900 truncate">{item.name}</p>
                <div className="flex items-center gap-3 text-xs text-charcoal-700/50 mt-0.5">
                  {item.category && <span>{item.category}</span>}
                  {item.calories && <span>• {item.calories} cal</span>}
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <p className="font-mono font-semibold text-saffron-500">₹{Number(item.price).toFixed(2)}</p>
                <span className={`text-xs ${item.available ? 'text-forest-700' : 'text-ember-500'}`}>
                  {item.available ? 'Available' : 'Unavailable'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => openEdit(item)} className="p-2 rounded-lg text-charcoal-700 hover:bg-saffron-500 hover:text-white transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button onClick={() => setDeleteId(item.id)} className="p-2 rounded-lg text-charcoal-700 hover:bg-ember-500 hover:text-white transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <FoodFormModal
        isOpen={showForm}
        onClose={closeForm}
        onSubmit={editItem ? handleUpdate : handleCreate}
        editItem={editItem}
      />

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Delete Food Item"
        message={`Are you sure you want to delete "${items.find(i => i.id === deleteId)?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      <ConfirmDialog
        isOpen={showDeleteAll}
        title="Delete All Items"
        message="This will permanently delete ALL food items from the database. This action cannot be undone."
        confirmLabel="Delete All"
        onConfirm={handleDeleteAll}
        onCancel={() => setShowDeleteAll(false)}
      />

      <ToastContainer toasts={toasts.map(t => ({ ...t, onRemove: removeToast }))} onRemove={removeToast} />
    </div>
  );
};
