export type Category = {
  id: string;
  name: string;
  image: string;
};

// Unsplash photos, resized by URL
const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&q=60`;

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: photo('1456735190827-d1262f71b8a3') },
  { id: 'electronics', name: 'Electronics', image: photo('1498049794561-7780e7231661') },
  { id: 'dorm-living', name: 'Dorm & Living', image: photo('1555854877-bab0e564b8d5') },
  { id: 'snacks-beverages', name: 'Snacks & Beverages', image: photo('1621939514649-280e2ee25f60') },
  { id: 'campus-merch', name: 'Campus Merch', image: photo('1556821840-3a63f95609a7') },
  { id: 'health-care', name: 'Health & Care', image: photo('1602143407151-7111542de6e8') },
];
