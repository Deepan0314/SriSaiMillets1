import ragiladoo  from '../assets/ragiLadoo.png';
import ragiSnacks from '../assets/ragiSnacks.png'
import ragiSweet from '../assets/ragiSweet.png'

export type Category =
'Millet Noodles' |
'Ragi Sweets' |
'Healthy Snacks' |
'Millet Flour' |
'Whole Millets' |
'Ready-to-Cook';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  category: Category;
  image: string;
  isBestSeller?: boolean;
}

export const categories: {name: Category;image: string;}[] = [
{
  name: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Ragi Sweets',
  image: ragiSweet,
  
},
{
  name: 'Healthy Snacks',
  image:ragiSnacks,
  },
{
  name: 'Millet Flour',
  image:
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Whole Millets',
  image:
  'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Ready-to-Cook',
  image:
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600'
}];


export const products: Product[] = [
{
  id: '1',
  name: 'Ragi Millet Noodles',
  description:
  'Finger millet goodness in every slurp — gluten-free & high in iron.',
  price: 130,
  rating: 4.9,
  reviews: 248,
  category: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '2',
  name: 'Foxtail Millet Noodles',
  description: 'Light, non-sticky noodles rich in plant protein.',
  price: 120,
  rating: 4.8,
  reviews: 156,
  category: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '3',
  name: 'Pearl Millet (Bajra) Noodles',
  description: 'Hearty, fibre-rich noodles with a nutty undertone.',
  price: 125,
  rating: 4.7,
  reviews: 92,
  category: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1623595119708-26b1f7500ddc?auto=format&fit=crop&q=80&w=800'
},
{
  id: '4',
  name: 'Multi-Millet Noodles',
  description: 'Five millets blended into one wholesome bowl.',
  price: 140,
  rating: 4.8,
  reviews: 134,
  category: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '5',
  name: 'Ragi Ladoo',
  description: 'Hand-rolled finger millet sweets with jaggery & ghee.',
  price: 220,
  rating: 4.9,
  reviews: 340,
  category: 'Ragi Sweets',
  image:ragiladoo,
  isBestSeller: true
},
{
  id: '6',
  name: 'Ragi Choco Cookies',
  description: 'Crunchy ragi cookies with real cocoa — kid approved.',
  price: 180,
  rating: 4.8,
  reviews: 211,
  category: 'Ragi Sweets',
  image:
  'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800'
},
{
  id: '7',
  name: 'Ragi Malt Mix',
  description: 'Sprouted ragi drink mix — energise mornings naturally.',
  price: 260,
  rating: 4.9,
  reviews: 187,
  category: 'Ragi Sweets',
  image:
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '8',
  name: 'Ragi Halwa Mix',
  description: 'Traditional ragi halwa, ready in 10 minutes.',
  price: 195,
  rating: 4.7,
  reviews: 76,
  category: 'Ragi Sweets',
  image:
  'https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=800'
},
{
  id: '9',
  name: 'Stone-Ground Ragi Flour',
  description: 'Cold-milled finger millet flour for soft, healthy rotis.',
  price: 140,
  rating: 4.9,
  reviews: 312,
  category: 'Millet Flour',
  image:
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '10',
  name: 'Jowar Murukku',
  description: 'Crispy sorghum spirals — guilt-free tea-time crunch.',
  price: 110,
  rating: 4.6,
  reviews: 89,
  category: 'Healthy Snacks',
  image:
  'https://images.unsplash.com/photo-1604058220021-995f3a093259?auto=format&fit=crop&q=80&w=800'
},
{
  id: '11',
  name: 'Unpolished Little Millet',
  description: 'Whole grain, low GI — perfect for everyday cooking.',
  price: 160,
  rating: 4.8,
  reviews: 142,
  category: 'Whole Millets',
  image:
  'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800'
},
{
  id: '12',
  name: 'Millet Khichdi Mix',
  description: 'One-pot wholesome meal — just add water & simmer.',
  price: 175,
  rating: 4.7,
  reviews: 103,
  category: 'Ready-to-Cook',
  image:
  'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800'
}];


export const testimonials = [
{
  id: 1,
  name: 'Priya Sharma',
  location: 'Mumbai',
  rating: 5,
  text: "The ragi millet noodles are a weeknight saviour. My kids slurp them up and I love that there's no maida or preservatives — pure goodness."
},
{
  id: 2,
  name: 'Rahul Verma',
  location: 'Bangalore',
  rating: 5,
  text: 'Started my mornings with their Ragi Malt Mix three months ago — more energy, better digestion, no afternoon slump. Game changer.'
},
{
  id: 3,
  name: 'Anita Desai',
  location: 'Delhi',
  rating: 5,
  text: 'The ragi ladoos taste exactly like the ones my grandmother used to make. Authentic, beautifully packed, and delivered fresh every time.'
}];