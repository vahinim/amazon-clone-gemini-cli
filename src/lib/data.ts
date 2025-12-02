export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  isPrime: boolean;
  isBestSeller: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    title: 'Echo Dot (5th Gen) | Digital Cloud Audio - Charcoal',
    price: 49.99,
    originalPrice: 79.99,
    description: 'Our best sounding Echo Dot yet – Enjoy an improved audio experience compared to any previous Echo Dot with Alexa for clearer vocals, deeper bass and vibrant sound in any room.',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/echo/400/400',
    rating: 4.7,
    reviews: 12500,
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '2',
    title: "Men's Cotton T-Shirt",
    price: 19.99,
    description: 'Soft, breathable cotton t-shirt for everyday wear. Available in multiple colors.',
    category: 'Clothing',
    image: 'https://picsum.photos/seed/tshirt/400/400',
    rating: 4.3,
    reviews: 890,
    isPrime: true,
    isBestSeller: false,
  },
  {
    id: '3',
    title: 'Gaming Laptop 15.6" 144Hz',
    price: 999.00,
    originalPrice: 1299.00,
    description: 'High performance gaming laptop with latest GPU and fast refresh rate screen.',
    category: 'Computers',
    image: 'https://picsum.photos/seed/laptop/400/400',
    rating: 4.8,
    reviews: 450,
    isPrime: false,
    isBestSeller: false,
  },
  {
    id: '4',
    title: 'The Great Gatsby - Classic Novel',
    price: 12.50,
    description: 'A classic novel of the Jazz Age.',
    category: 'Books',
    image: 'https://picsum.photos/seed/book/400/400',
    rating: 4.6,
    reviews: 3200,
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '5',
    title: 'Wireless Noise Cancelling Headphones',
    price: 249.99,
    originalPrice: 299.99,
    description: 'Immerse yourself in music with industry-leading noise cancellation.',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphones/400/400',
    rating: 4.5,
    reviews: 2100,
    isPrime: true,
    isBestSeller: false,
  },
  {
    id: '6',
    title: '4K Ultra HD Smart TV 55"',
    price: 399.99,
    description: 'Experience your favorite movies and shows in stunning 4K resolution.',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/tv/400/400',
    rating: 4.4,
    reviews: 1500,
    isPrime: false,
    isBestSeller: false,
  },
  {
    id: '7',
    title: 'Coffee Maker Programmable',
    price: 45.00,
    originalPrice: 59.99,
    description: 'Wake up to fresh coffee with this programmable coffee maker.',
    category: 'Home',
    image: 'https://picsum.photos/seed/coffee/400/400',
    rating: 4.2,
    reviews: 300,
    isPrime: true,
    isBestSeller: false,
  },
  {
    id: '8',
    title: 'Running Shoes - Lightweight',
    price: 65.00,
    description: 'Comfortable and lightweight running shoes for daily exercise.',
    category: 'Clothing',
    image: 'https://picsum.photos/seed/shoes/400/400',
    rating: 4.5,
    reviews: 120,
    isPrime: true,
    isBestSeller: false,
  },
];

export const categories = ['Electronics', 'Clothing', 'Computers', 'Books', 'Home', 'Beauty', 'Toys'];

export const mockUser = {
  name: 'Demo User',
  email: 'demo@example.com',
};