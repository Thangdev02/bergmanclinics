// src/pages/Karriere.jsx
import { Container, Row, Col, Form, Button, Pagination, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaArrowUp,FaEye } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";



export default function UberUns() {
    
 
  return (
    <>
      {/* HERO BANNER */}
      <section
  className="position-relative w-100 overflow-hidden"
  style={{ height: "85vh", minHeight: "600px" }}
>
  {/* Ảnh nền bệnh viện - full width */}
  <img
    src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?cs=srgb&dl=pexels-pixabay-263402.jpg&fm=jpg"
    alt="Bergman Clinics Gebäude"
    className="w-100 h-100 position-absolute top-0 start-0 object-fit-cover"
    style={{ zIndex: 0 }}
  />

  {/* Lớp mờ trắng bên trái (50% chiều rộng) */}
  <div
    className="position-absolute start-0 top-0 bottom-0"
    style={{
      width: "50%",
      background: "linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 70%, transparent 100%)",
      zIndex: 1,
    }}
  ></div>

  {/* Dòng đỏ nhỏ trên cùng (giống Figma) */}
  <div
    className="position-absolute start-0 top-0 bg-red-600"
    style={{ height: "6px", width: "80px", zIndex: 2 }}
  ></div>

  {/* Nội dung text - căn trái, trên lớp nền mờ */}
  <div className="position-relative z-10 h-100 d-flex align-items-center">
    <Container>
      <Row>
        <Col lg={6}>
          <p className="text-red-600 fw-medium mb-2" style={{ fontSize: "18px" }}>
            Bergman Clinics
          </p>
          <h1
            className="text-red-600 fw-light mb-4"
            style={{
              fontSize: "92px",
              lineHeight: "1",
              letterSpacing: "-2px",
            }}
          >
            Über uns
          </h1>
          <p
            className="text-gray-700 lead"
            style={{
              fontSize: "20px",
              maxWidth: "520px",
              lineHeight: "1.6",
            }}
          >
            Wir sind das größte Netz von Schwerpunktkliniken für planbare medizinische Behandlungen in Nordeuropa.
          </p>
        </Col>
      </Row>
    </Container>
  </div>
</section>
      {/* DANH SÁCH CÔNG VIỆC */}
     

      {/* BENEFITS */}
      <section className="py-12 bg-gray-50">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <img src="https://www.capco.com/-/media/CapcoMedia/Subfolder-Unsorted/Capco-2/Careers-imagery/German-Careers-Page-Benefits.ashx?h=1770&w=2880&hash=B7F3DC27180CD4BE62188A1615EB71D3&usecustomfunctions=1&centercrop=1" alt="Team" className="img-fluid rounded shadow" />
            </Col>
            <Col lg={6}>
              <h3 className="text-red-600 mb-4">Unser Netzwerk aus Schwerpunktkliniken</h3>
            <p>Bergman Clinics ist ein führendes Netzwerk spezialisierter Fachkliniken in Europa, das sich auf innovative, ambulante Behandlungen konzentriert. Mit hohen Qualitätsstandards und einer patientenzentrierten Versorgung setzen wir neue Maßstäbe in den Bereichen Augenheilkunde, Dermatologie, Ästhetik und Orthopädie – für eine verbesserte Lebensqualität unserer Patient:innen.</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* UNSERE WERTE */}
     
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

     
    </>
  );
}