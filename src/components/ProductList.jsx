import PropTypes from 'prop-types';
import '../styles/ProductList.css';
import { productList } from '../data/products.js';
import ProductCard from './ProductCard';

function ProductList({ onAddToCart, addedProducts = [] }) {
  return (
    <section className="product-section">
      <div className="product-header">
        <h2>Product List</h2>
        <p>Explore our latest fashion products</p>
      </div>

      <div className="product-grid">
        {productList.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAdded={addedProducts.includes(product.id)}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

ProductList.propTypes = {
  onAddToCart: PropTypes.func.isRequired,
  addedProducts: PropTypes.arrayOf(PropTypes.number),
};

export default ProductList;