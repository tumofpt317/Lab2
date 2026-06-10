import { useState } from 'react';
import Header from './components/Header'
import Banner from './components/Banner'
import ProductList from './components/ProductList'
import Footer from './components/Footer'

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [addedProducts, setAddedProducts] = useState([]);

  const handleAddToCart = (productId) => {
    if (!addedProducts.includes(productId)) {
      setAddedProducts([...addedProducts, productId]);
      setCartCount(cartCount + 1);
    }
  };

  return (
    <div>
      <Header cartCount={cartCount} />
      <Banner />
      <ProductList onAddToCart={handleAddToCart} addedProducts={addedProducts} />
      <Footer />
    </div>
  )
}

export default App
