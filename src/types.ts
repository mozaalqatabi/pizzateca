export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  image: string;
  category: string;
}

export type Category = 'Breakfast' | 'Coffee' | 'Desserts' | 'Drinks';
