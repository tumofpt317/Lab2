import PropTypes from 'prop-types';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import '../styles/Header.css';

function Header({ cartCount = 0 }) {
  return (
    <header className="main-header">
      <Navbar bg="light" expand="lg" sticky="top" className="custom-navbar">
        <Container>
          <Navbar.Brand href="#home">Fashion Shop</Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
  <Nav className="mx-auto nav-center">
    <Nav.Link href="#home">Home</Nav.Link>
    <Nav.Link href="#products">Products</Nav.Link>
    <Nav.Link href="#contact">Contact</Nav.Link>

    <Nav.Link href="#cart" className="cart-link">
      <FaShoppingCart />
      <span className="cart-count">{cartCount}</span>
    </Nav.Link>
  </Nav>
</Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

Header.propTypes = {
  cartCount: PropTypes.number
};

export default Header;