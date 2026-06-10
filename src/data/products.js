import image1 from '../images/image1.jpg?url';
import image2 from '../images/image2.jpg?url';
import image3 from '../images/image3.jpg?url';

import pro1 from '../images/pro1.jpg?url';
import pro2 from '../images/pro2.jpg?url';
import pro3 from '../images/pro3.jpg?url';
import pro4 from '../images/pro4.jpg?url';
import pro5 from '../images/pro5.jpg?url';
import pro6 from '../images/pro6.jpg?url';

// Banner/Carousel Slides Data
export const bannerSlides = [
  {
    id: 1,
    image: image1,
    title: 'Fashion Collection 2026',
    description: 'Discover the latest fashion trends for the new season.'
  },
  {
    id: 2,
    image: image2,
    title: 'Summer Sale Up To 50%',
    description: 'Enjoy special discounts on selected fashion products.'
  },
  {
    id: 3,
    image: image3,
    title: 'New Arrivals',
    description: 'Explore our newest clothing collection.'
  }
];

// Product Categories
export const productCategories = [
  { id: 1, name: 'Men', icon: '👕' },
  { id: 2, name: 'Women', icon: '👗' },
  { id: 3, name: 'Accessories', icon: '👜' }
];

// Products List
export const productList = [
  {
    id: 1,
    image: pro1,
    name: 'Classic White Shirt',
    price: '200.000 VND',
    status: 'In Stock'
  },
  {
    id: 2,
    image: pro2,
    name: 'Denim Jacket',
    price: '250.000 VND',
    status: 'In Stock'
  },
  {
    id: 3,
    image: pro3,
    name: 'Black Hoodie',
    price: '390.000 VND',
    status: 'In Stock'
  },
  {
    id: 4,
    image: pro4,
    name: 'Summer Dress',
    price: '490.000 VND',
    status: 'In Stock'
  },
  {
    id: 5,
    image: pro5,
    name: 'Casual Sneakers',
    price: '609.000 VND',
    status: 'In Stock'
  },
  {
    id: 6,
    image: pro6,
    name: 'Leather Handbag',
    price: '509.000 VND',
    status: 'In Stock'
  }
];

// Legacy products array for backward compatibility
export const products = [
  {
    id: 1,
    name: 'Classic T-Shirt',
    category: 'Men',
    price: 29.99,
    image: 'https://via.placeholder.com/250x250?text=T-Shirt',
    description: 'Comfortable and stylish classic t-shirt'
  },
  {
    id: 2,
    name: 'Summer Dress',
    category: 'Women',
    price: 49.99,
    image: 'https://via.placeholder.com/250x250?text=Dress',
    description: 'Light and breezy summer dress'
  },
  {
    id: 3,
    name: 'Denim Jacket',
    category: 'Men',
    price: 79.99,
    image: 'https://via.placeholder.com/250x250?text=Jacket',
    description: 'Classic denim jacket for all seasons'
  },
  {
    id: 4,
    name: 'Designer Bag',
    category: 'Women',
    price: 99.99,
    image: 'https://via.placeholder.com/250x250?text=Bag',
    description: 'Elegant designer shoulder bag'
  },
  {
    id: 5,
    name: 'Casual Sneakers',
    category: 'Men',
    price: 89.99,
    image: 'https://via.placeholder.com/250x250?text=Sneakers',
    description: 'Comfortable casual sneakers'
  },
  {
    id: 6,
    name: 'Silk Scarf',
    category: 'Women',
    price: 39.99,
    image: 'https://via.placeholder.com/250x250?text=Scarf',
    description: 'Premium silk scarf with elegant patterns'
  }
];
