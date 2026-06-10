import { Navbar, Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} md={10} sm={12}>
            <Card className="footer-card">
              <Card.Body>
                <div className="footer-title">
                  <Badge bg="dark" className="footer-badge">
                    Student Information
                  </Badge>
                </div>

                <Row>
                  <Col md={6} sm={12}>
                    <p>
                      <strong>Student Name:</strong> Nguyễn Hoàng Tú
                    </p>
                    <p>
                      <strong>Student ID:</strong> HE190852
                    </p>
                  </Col>

                  <Col md={6} sm={12}>
                    <p>
                      <strong>Class Name:</strong> SE2008
                    </p>
                    <p>
                      <strong>Email:</strong> hoangtubf18@gmail.com
                    </p>
                  </Col>
                </Row>

                <div className="footer-button-box">
                  <Button variant="dark" size="sm">
                    Contact Student
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Navbar bg="dark" variant="dark" className="footer-navbar">
        <Container className="justify-content-center">
          <Navbar.Text>
            © 2026 Fashion Shop Project. All rights reserved.
          </Navbar.Text>
        </Container>
      </Navbar>
    </footer>
  );
}

export default Footer;