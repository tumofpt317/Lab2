
import PropTypes from 'prop-types';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import '../styles/Header.css';

function Header({ cartCount = 0 }) {
  return (
    <header>
      <Navbar bg="light" sticky="top" className="navbar-custom">
        <Container fluid className="d-flex align-items-center justify-content-between">
          {/* Logo */}
          <Navbar.Brand href="#" className="brand-logo mb-0">
            Shop Fashion
          </Navbar.Brand>

          {/* Navigation Items */}
          <Nav className="mx-auto gap-3">
            <Nav.Link href="#home" className="nav-link-custom">Home</Nav.Link>
            <Nav.Link href="#products" className="nav-link-custom">Products</Nav.Link>
            <Nav.Link href="#men" className="nav-link-custom">Men</Nav.Link>
            <Nav.Link href="#women" className="nav-link-custom">Women</Nav.Link>
            <Nav.Link href="#contact" className="nav-link-custom">Contact</Nav.Link>
          </Nav>

          <Nav.Link href="#cart" className="cart-icon-container">
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && (
              <span className="cart-badge">
                {cartCount}
              </span>
            )}
          </Nav.Link>
        </Container>
      </Navbar>
    </header>
  );
}

Header.propTypes = {
  cartCount: PropTypes.number
};

export default Header;

