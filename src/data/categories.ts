import type { Category } from '@/types/category';

// Unsplash photos, resized by URL
const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&q=60`;

// Temporary until A10: ids here and in products.ts match the database ids
export const categories: Category[] = [
  { id: '16', name: 'Stationery', image: photo('1456735190827-d1262f71b8a3') },
  { id: '18', name: 'Electronics', image: photo('1498049794561-7780e7231661') },
  { id: '19', name: 'Dorm & Living', image: photo('1555854877-bab0e564b8d5') },
  { id: '20', name: 'Snacks & Beverages', image: photo('1621939514649-280e2ee25f60') },
  { id: '21', name: 'Campus Merch', image: photo('1556821840-3a63f95609a7') },
  { id: '22', name: 'Health & Care', image: photo('1602143407151-7111542de6e8') },
];
