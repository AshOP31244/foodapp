import axios from 'axios';
import type { FoodItem, FoodItemFormData } from '../types';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const foodItemApi = {
  getAll: async (name?: string): Promise<FoodItem[]> => {
    const params = name ? { Name: name } : {};
    const { data } = await api.get('/fooditem', { params });
    return data;
  },

  getById: async (id: number): Promise<FoodItem> => {
    const { data } = await api.get(`/fooditem/${id}`);
    return data;
  },

  create: async (formData: FoodItemFormData): Promise<FoodItem> => {
    const payload = {
      name: formData.name,
      description: formData.description || null,
      price: parseFloat(formData.price),
      category: formData.category || null,
      calories: formData.calories ? parseInt(formData.calories) : null,
      image_url: formData.image_url || null,
      available: formData.available,
    };
    const { data } = await api.post('/fooditem', payload);
    return data;
  },

  update: async (id: number, formData: Partial<FoodItemFormData>): Promise<FoodItem> => {
    const payload: Record<string, unknown> = {};
    if (formData.name !== undefined) payload.name = formData.name;
    if (formData.description !== undefined) payload.description = formData.description || null;
    if (formData.price !== undefined) payload.price = parseFloat(formData.price);
    if (formData.category !== undefined) payload.category = formData.category || null;
    if (formData.calories !== undefined) payload.calories = formData.calories ? parseInt(formData.calories) : null;
    if (formData.image_url !== undefined) payload.image_url = formData.image_url || null;
    if (formData.available !== undefined) payload.available = formData.available;
    const { data } = await api.put(`/fooditem/${id}`, payload);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/fooditem/${id}`);
  },

  deleteAll: async (): Promise<void> => {
    await api.delete('/fooditem');
  },
};
