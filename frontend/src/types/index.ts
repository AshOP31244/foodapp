export interface FoodItem {
  id: number;
  name: string;
  description: string | null;
  price: number;
  category: string | null;
  calories: number | null;
  image_url: string | null;
  available: boolean;
  created_at: string;
  updated_at: string;
}

export interface FoodItemFormData {
  name: string;
  description: string;
  price: string;
  category: string;
  calories: string;
  image_url: string;
  available: boolean;
}

export type Category = 
  | 'Appetizer'
  | 'Main Course'
  | 'Dessert'
  | 'Beverage'
  | 'Snack'
  | 'Breakfast'
  | 'Salad'
  | 'Soup'
  | 'Side Dish'
  | 'Special';
