import PropTypes from 'prop-types';

function ProductCard({ product, isAdded, onAddToCart }) {
  const isOutOfStock = product.status === 'Out of Stock';

  let buttonClass = 'add-cart-button';
  if (isOutOfStock) {
    buttonClass += ' out-of-stock-button';
  } else if (isAdded) {
    buttonClass += ' added-button';
  }

  let buttonText = 'Add to Cart';
  if (isOutOfStock) {
    buttonText = 'Out of Stock';
  } else if (isAdded) {
    buttonText = 'Added';
  }

  return (
    <div className="product-card">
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
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  isAdded: PropTypes.bool.isRequired,
  onAddToCart: PropTypes.func.isRequired,
};

export default ProductCard;