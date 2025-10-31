import { Container, Row, Col } from "react-bootstrap"
import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer-custom">
      <Container>
        <Row className="py-5">
          <Col md={6} className="mb-4">
            <div className="footer-links">
              <a href="#" className="footer-link">
                Presse
              </a>
              <span className="separator">•</span>
              <a href="#" className="footer-link">
                Impressum
              </a>
              <span className="separator">•</span>
              <a href="#" className="footer-link">
                Datenschutzerklärung
              </a>
            </div>
          </Col>
          <Col md={6} className="text-md-end mb-4">
            <div className="social-links">
              <a href="#" className="social-icon" title="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="social-icon" title="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-icon" title="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </Col>
        </Row>

        <Row className="border-top pt-4">
          <Col md={6} className="footer-copyright">
            <p>© Bergman Clinics - 2025</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p>
              <a href="#" className="footer-link">
                Webdesign
              </a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
