"use client"

import { useState } from "react"
import { Navbar, Nav, Container } from "react-bootstrap"
import { Link } from "react-router-dom"
import "./Header.css"

export default function Header() {
  const [expanded, setExpanded] = useState(false)

  return (
    <Navbar expand="lg" sticky="top" className="navbar-custom" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
          <div className="logo-box">
            <span className="logo-text">BERGMAN</span>
            <span className="logo-subtitle">CLINICS</span>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="ms-auto nav-items">
            <Nav.Link as={Link} to="/schwerpunkte" className="nav-link-custom">
              Schwerpunkte
            </Nav.Link>
            <Nav.Link as={Link} to="/behandlungen" className="nav-link-custom">
              Behandlungen
            </Nav.Link>
            <Nav.Link as={Link} to="/standorte" className="nav-link-custom">
              Klinikstandorte
            </Nav.Link>
            <Nav.Link as={Link} to="/karriere" className="nav-link-custom">
              Karriere
            </Nav.Link>
            <Nav.Link as={Link} to="/uber-uns" className="nav-link-custom">
              Über uns
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
