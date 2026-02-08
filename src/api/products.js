import axios from 'axios';

const BASE_URL = 'https://idendispensary.com';
const API_URL = `${BASE_URL}/api/reseller/products`;

export const imageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${BASE_URL}${path}`;
};

export async function fetchProducts() {
  const { data } = await axios.get(API_URL);
  if (data.success) return data.products;
  throw new Error('Failed to fetch products');
}

export function getCategories(products) {
  const set = new Set(products.map((p) => p.category).filter(Boolean));
  return [...set].sort();
}

export function getBrands(products) {
  const set = new Set(products.map((p) => p.brand).filter(Boolean));
  return [...set].sort();
}
