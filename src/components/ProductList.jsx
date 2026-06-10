import PropTypes from 'prop-types';
import '../styles/ProductList.css';
import { productList } from '../data/products.js';

function ProductList({ onAddToCart, addedProducts = [] }) {
  return (
    <section className="product-section">
      <div className="product-header">
        <h2>Product List</h2>
        <p>Explore our latest fashion products</p>
      </div>

      <div className="product-grid">
        {productList.map((product) => {
          const isAdded = addedProducts.includes(product.id);
          const isOutOfStock = product.status === 'Out of Stock';

          // Calculate button classes
          let buttonClass = 'add-cart-button';
          if (isOutOfStock) {
            buttonClass += ' out-of-stock-button';
          } else if (isAdded) {
            buttonClass += ' added-button';
          }

          // Calculate button text
          let buttonText = 'Add to Cart';
          if (isOutOfStock) {
            buttonText = 'Out of Stock';
          } else if (isAdded) {
            buttonText = 'Added';
          }

          return (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />

              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>

                <p
                  className={
                    product.status === 'In Stock'
                      ? 'product-status in-stock'
                      : 'product-status out-stock'
                  }
                >
                  {product.status}
                </p>

                <button
                  className={buttonClass}
                  disabled={isOutOfStock}
                  onClick={() => onAddToCart(product.id)}
                >
                  {buttonText}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

ProductList.propTypes = {
  onAddToCart: PropTypes.func.isRequired,
  addedProducts: PropTypes.arrayOf(PropTypes.number)
};

export default ProductList;