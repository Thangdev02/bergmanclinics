"use client"

import { Container, Row, Col } from "react-bootstrap"

export default function FeaturesSection() {
  return (
    <section className="features-section py-5">
      <Container>
        <Row className="g-4">
          <Col md={6} lg={3}>
            <div className="feature-card text-center">
              <div className="feature-icon">❤️</div>
              <h5 className="feature-title">Individuelle Betreuung</h5>
            </div>
          </Col>
          <Col md={6} lg={3}>
            <div className="feature-card text-center">
              <div className="feature-icon">☂️</div>
              <h5 className="feature-title">Kostenübernahme</h5>
            </div>
          </Col>
          <Col md={6} lg={3}>
            <div className="feature-card text-center">
              <div className="feature-icon">📋</div>
              <h5 className="feature-title">Qualität und Patientensicherheit</h5>
            </div>
          </Col>
          <Col md={6} lg={3}>
            <div className="feature-card text-center">
              <div className="feature-icon">⏰</div>
              <h5 className="feature-title">Wartezeiten</h5>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
