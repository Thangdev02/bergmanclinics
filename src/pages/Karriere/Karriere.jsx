// src/pages/Karriere.jsx
import { Container, Row, Col, Form, Button, Pagination, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaArrowUp,FaEye } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";



export default function Karriere() {
    
  const jobs = [
    { id: 1, title: "Fachärzt:in (m/w/d) für Haut und Geschlechtskrankheiten", location: "Dermatologikum by Bergman Clinics – Hamburg – Dermatologie – Vollzeit" },
    { id: 2, title: "Office Administration (m/w/d) – Herzstück unseres Büros in Hamburg", location: "Bergman Clinics Holding – Hamburg – Verwaltung – Teilzeit" },
    { id: 3, title: "Kunsttherapeut:in (m/w/d) – Bergman Clinics Mathilden Gesundheitszentrum, Fachklinik Psychiatrie Büdingen", location: "Bergman Clinics Mathilden Gesundheitszentrum Fachklinik – Büdingen – Therapie – Vollzeit oder Teilzeit" },
    { id: 4, title: "Gestalttherapeut:in (m/w/d) – Bergman Clinics Mathilden Gesundheitszentrum, Fachklinik Psychiatrie Büdingen", location: "Bergman Clinics Mathilden Gesundheitszentrum Fachklinik – Büdingen – Therapie – Vollzeit oder Teilzeit" },
    { id: 5, title: "Musiktherapeut:in (m/w/d) – Bergman Clinics Mathilden Gesundheitszentrum, Fachklinik Psychiatrie Büdingen", location: "Bergman Clinics Mathilden Gesundheitszentrum Fachklinik – Büdingen – Therapie – Vollzeit oder Teilzeit" },
    { id: 6, title: "Auszubildende zur Medizinischen Fachangestellten (MFA) (m/w/d)", location: "Dermatologikum by Bergman Clinics – Hamburg – Medizinisches Personal – Vollzeit" },
    { id: 7, title: "Teilzeit (50 %) in Qualitätsmanagement / Patientensicherheit (m/w/d)", location: "Bergman Clinics Mathilden Gesundheitszentrum Fachklinik – Büdingen, Bergman Clinics Hofgartenklinik – Aschaffenburg – Qualitätsmanagement – Teilzeit" },
    { id: 8, title: "Küchenhilfe (m/w/d) in Teilzeit", location: "Bergman Clinics Mathilden Gesundheitszentrum Fachklinik – Büdingen – Klinisches Hauspersonal – Teilzeit" },
    { id: 9, title: "Ärzt:in / Arzt (m/w/d) für Haartransplantationen", location: "proaesthetic Schönheitsklinik – Heidelberg – Haartransplantation – Vollzeit" },
    { id: 10, title: "Laborant:in (m/w/d) für das Histologielabor am Dermatologikum Hamburg", location: "Dermatologikum by Bergman Clinics – Hamburg – Labor – Vollzeit oder Teilzeit" },
  ];

  return (
    <>
      {/* HERO BANNER */}
      <section className="position-relative w-100 overflow-hidden" style={{ height: "80vh", minHeight: "500px" }}>
        <div className="position-absolute start-0 top-0 bottom-0 bg-light" style={{ width: "50%", zIndex: 1 }}></div>
        <img src="/kar.avif" alt="Team" className="w-100 h-100 position-absolute top-0 start-0 object-fit-cover" style={{ zIndex: 0 }} />
        <div className="position-relative z-10 h-100 d-flex align-items-center">
          <Container>
            <Row>
              <Col lg={6}>
                <p className="text-red-600 fw-medium mb-2">Bergman Clinics</p>
                <h1 className="display-1 text-red-600 fw-light mb-4" style={{ fontSize: "82px" }}>Karriere</h1>
                <p className="text-gray-700 lead" style={{ maxWidth: "500px" }}>
                  Werden Sie Teil unseres Teams und tragen Sie dazu bei, die medizinische Versorgung Tag für Tag zu verbessern. Entdecken Sie unsere aktuellen Stellenangebote und starten Sie Ihre Karriere in einem dynamischen und wertschätzenden Umfeld.
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* DANH SÁCH CÔNG VIỆC */}
      <section className="py-12 bg-gray-50">
        <Container>
          <h2 className="text-4xl font-light text-red-600 mb-5">Unsere Stellenangebote</h2>

          <Row className="mb-4 g-3">
            <Col md={4}><Form.Select><option>Alle Standorte</option></Form.Select></Col>
            <Col md={4}><Form.Select><option>Alle Abteilungen</option></Form.Select></Col>
            <Col md={4}>
              <div className="input-group">
                <Form.Control type="text" placeholder="Suchen" />
                <Button variant="outline-secondary">Search</Button>
              </div>
            </Col>
          </Row>

          <div className="space-y-3">
            {jobs.map((job) => (
              <Link key={job.id} to={`/karriere/${job.id}`} className="text-decoration-none">
                <div className="bg-white p-4 rounded border hover:shadow-sm transition d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="text-red-600 mb-1">{job.title}</h5>
                    <p className="text-muted small mb-0">{job.location}</p>
                  </div>
                  <span className="text-red-600">Right Arrow</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="d-flex justify-content-center mt-5">
            <Pagination>
              <Pagination.Item active>1</Pagination.Item>
              <Pagination.Item>2</Pagination.Item>
              <Pagination.Ellipsis />
              <Pagination.Item>6</Pagination.Item>
              <Pagination.Next>Nächste Seite</Pagination.Next>
            </Pagination>
          </div>
        </Container>
      </section>

      {/* CTA KLINIK FINDEN */}
      <div className="text-center py-5">
        <Button variant="primary" size="lg" className="rounded-pill px-5" style={{ backgroundColor: "#003087", border: "none" }}>
          Klinik finden
        </Button>
      </div>

      {/* WARUM BERGMAN CLINICS */}

{/* === WARUM BERGMAN CLINICS? === */}
<section className="py-12 bg-white">
  <Container>
    <h2 className="text-4xl text-red-600 mb-5">Warum Bergman Clinics?</h2>
    <p className="lead text-gray-700 mb-5">
      Bergman Clinics ist eines der führenden Kliniknetzwerke in Europa. Wir helfen Menschen, ein besseres Leben zu führen und bieten unseren Patient:innen die qualitativ beste Versorgung im jeweiligen Fachgebiet. Wir sind der beste Arbeitgeber für alle, die unsere Leidenschaft teilen, ein zukunftssicheres Gesundheitssystem zu gestalten. Um dies zu erreichen, folgen wir unserem „Polarstern“ bestehend aus unserer Bestimmung, Vision, Mission und unseren Unternehmenswerten und Verhaltensweisen.
    </p>

    <Row className="text-center g-5">
      <Col md={4}>
        <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-red-100 text-red-600 mb-3" style={{ width: "80px", height: "80px" }}>
          <LuTarget size={40} />
        </div>
        <h5 className="text-red-600">Unsere Bestimmung</h5>
        <p>Wir helfen Menschen, ein besseres Leben zu führen.</p>
      </Col>

      <Col md={4}>
        <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-red-100 text-red-600 mb-3" style={{ width: "80px", height: "80px" }}>
          <FaEye size={40} />
        </div>
        <h5 className="text-red-600">Unsere Vision</h5>
        <p>Wir bringen beste Versorgung zu 1 Million Patient:innen im Jahr 2027.</p>
      </Col>

      <Col md={4}>
        <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-red-100 text-red-600 mb-3" style={{ width: "80px", height: "80px" }}>
          <FaArrowUp size={40} />
        </div>
        <h5 className="text-red-600">Unsere Mission</h5>
        <p>Patient für Patient leisten wir einen positiven Beitrag zu einem zukunftssicheren Gesundheitssystem.</p>
      </Col>
    </Row>
  </Container>
</section>

      {/* BENEFITS */}
      <section className="py-12 bg-gray-50">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <img src="https://www.capco.com/-/media/CapcoMedia/Subfolder-Unsorted/Capco-2/Careers-imagery/German-Careers-Page-Benefits.ashx?h=1770&w=2880&hash=B7F3DC27180CD4BE62188A1615EB71D3&usecustomfunctions=1&centercrop=1" alt="Team" className="img-fluid rounded shadow" />
            </Col>
            <Col lg={6}>
              <h3 className="text-red-600 mb-4">Unsere Benefits</h3>
              <p className="mb-4">Wir bieten eine ganze Reihe an Benefits:</p>
              <ul className="list-unstyled">
                {[
                  "Regelmäßige Initiativen und Schulungen, um Sie in Ihrer Entwicklung und auf Ihrem Weg nach besten Kräften zu unterstützen",
                  "Wir fördern die Vereinbarkeit von Familie und Beruf",
                  "Wir begleiten Sie aktiv auf Ihrem Karriereweg",
                  "In Zusammenarbeit mit Corporate Benefits und Become1 bieten wir darüber hinaus weitere flexible Vorteile wie digitale Gutscheine, monatliche Sachbezüge und attraktive Angebote"
                ].map((item, i) => (
                  <li key={i} className="mb-3 d-flex align-items-start">
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* UNSERE WERTE */}
      <section className="py-12 bg-white">
        <Container>
          <h3 className="text-red-600 mb-5">Gemeinsam. Füreinander. Unsere Werte</h3>
          <p className="lead mb-5">
            Die Bergman Clinics streben nach höchster medizinischer Qualität. Unser Fokus liegt auf der maximalen Zufriedenheit unserer Patient:innen, Kunden und Partner mit unseren umfassenden Leistungen. Auch Selbstzahler, etwa in den Bereichen der Ästhetik oder Dermatologie, können sich darauf verlassen, bei uns stets in besten Händen zu sein, zu fairen Konditionen. Um all dies zu leisten, setzen wir auf Mitarbeiter, die unsere Werte teilen und leben.
          </p>

          <Row className="text-center g-5">
          <Col md={4} style={{ display: "flex", alignItems: "center",flexDirection: "column" }}>

              <img src="/think-ideas.svg" alt="Denken" className="mb-3" style={{ width: "80px" }} />
              <h5 className="text-red-600">Vorausschauendes Denken & Ehrgeiz</h5>
              <p>Wir lernen kontinuierlich dazu, halten stets Ausschau nach dem nächsten Gipfel, und streben nach ständiger Verbesserung.</p>
            </Col>
            <Col md={4} style={{ display: "flex", alignItems: "center",flexDirection: "column" }}>

              <img src="/heart.svg" alt="Transparenz" className="mb-3" style={{ width: "80px" }} />
              <h5 className="text-red-600">Transparenz & Herzlichkeit</h5>
              <p>Wir sind offen, klar und rücksichtsvoll. Wir gehen von positiven Absichten aus und sind neugierig. Wir sind einfühlsam, direkt und handeln authentisch.</p>
            </Col>
            <Col md={4} style={{ display: "flex", alignItems: "center",flexDirection: "column" }}>
              <img src="/cogwheel.svg" alt="Exzellenz" className="mb-3" style={{ width: "80px" }} />
              <h5 className="text-red-600">Effektivität & Exzellenz</h5>
              <p>Wir streben danach, Experten in allem zu sein, was wir tun. Wir wachsen über uns hinaus, um beste Ergebnisse zu liefern. Wir streben stets nach Effizienz, ohne Kompromisse bei Qualität und Sicherheit.</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ERFAHREN SIE MEHR */}
      <section className="py-12 bg-light">
        <Container>
          <h3 className="text-red-600 mb-5 text-center">Erfahren Sie mehr über uns!</h3>
          <Row className="g-4 justify-content-center">
            <Col md={4}>
              <Card className="border-0 shadow-sm text-center" >
                <Card.Img style={{ height: "300px" }} variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtd4pESkPzMi7o_jOhP5lS9EL4vXlfDHAtKQ&s" />
                <Card.Body>
                  <Card.Title><Link to="/vision" className="text-decoration-none text-dark">Right Arrow Unsere Vision</Link></Card.Title>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="border-0 shadow-sm text-center">
                <Card.Img style={{ height: "300px" }} variant="top" src="https://adamell.de/cdn/shop/files/unsere-geschichte-zeitleiste-druck-auf-leinwand-personalisiertes-geschenk-fur-paar-746865.png?v=1745088124" />
                <Card.Body>
                  <Card.Title><Link to="/geschichte" className="text-decoration-none text-dark">Right Arrow Unsere Geschichte</Link></Card.Title>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="border-0 shadow-sm text-center">
                <Card.Img style={{ height: "300px" }} variant="top" src="https://uptownbasel.ch/wp-content/uploads/2021/10/Unsere-Unternehmen.jpg" />
                <Card.Body>
                  <Card.Title><Link to="/unternehmen" className="text-decoration-none text-dark">Right Arrow Unser Unternehmen</Link></Card.Title>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* WIR FREUEN UNS AUF SIE */}
      <section className="py-12 bg-white">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h3 className="text-red-600 mb-4">Wir freuen uns auf Sie!</h3>
              <p className="lead">
                Vielfalt und Integration sind Fundament unseres Unternehmens. Wir bieten ein Umfeld, in dem alle unsere Mitarbeitenden darauf vertrauen können, dass sie mit Respekt behandelt werden – unabhängig von Alter, Nationalität, ethnischem Hintergrund, Behinderung, Geschlecht oder sexueller Orientierung, Religion oder Weltanschauung. Personen mit Schwerbehinderung werden bei gleicher Eignung, Befähigung und fachlicher Leistung vorrangig berücksichtigt.
              </p>
            </Col>
            <Col lg={6}>
              <img src="https://e3.365dm.com/19/10/1600x900/skynews-handshake-business_4801338.jpg?20191011021750" alt="Team" className="img-fluid rounded shadow" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="bg-light py-5 border-top">
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <p className="mb-0 small text-muted">
                Presse | Impressum | Datenschutzerklärung &nbsp;&nbsp;
                <a href="#" className="text-dark">Facebook</a> <a href="#" className="text-dark">Instagram</a> <a href="#" className="text-dark">LinkedIn</a>
              </p>
              <p className="mt-2 small text-muted">© Bergman Clinics – 2025</p>
            </Col>
            <Col md={4} className="text-md-end">
              <Button variant="primary" className="rounded-pill px-4" style={{ backgroundColor: "#003087", border: "none" }}>
                Klinik finden
              </Button>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
}