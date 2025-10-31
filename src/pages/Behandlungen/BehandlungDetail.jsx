import React from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { CiHome } from "react-icons/ci";

// Dữ liệu chi tiết bệnh (có thể tách ra file riêng)
const behandlungDetail = {
  "ac-gelenk": {
    title: "AC-Gelenk",
    description: `Die Verbindung zwischen dem Schlüsselbein und einem Teil des Schulterblatts wird als AC-Gelenk, Acromio-Clavicular-Gelenk, bezeichnet. Das Schultergelenk ist als Kugelgelenk besonders beweglich und setzt sich aus Schulterblattgelenkpfanne (Cavitas glenoidalis) und Oberarmkopf (Caput humeri) zusammen. Für die Funktionalität des Schultergelenks sind zum einen die knöchernen Strukturen wichtig, zum anderen aber auch eine ganze Reihe von Muskeln, Kapseln und Sehnen.`,
    image: "/ac-gelenk.avif",
    benefits: [
      "Individuelle Betreuung",
      "Kostenübernahme",
      "Qualität und Patientensicherheit",
      "Wartezeiten",
    ],
  },
  "acp-therapie": {
    title: "ACP Therapie",
    description: "Autologes Conditioniertes Plasma (ACP) ist eine moderne Therapieform...",
    image: "/acp.jpg",
    benefits: ["Schnelle Heilung", "Natürliche Behandlung", "Wenig Nebenwirkungen"],
  },
  // Thêm các bệnh khác...
};

// Component chi tiết
export default function BehandlungDetail() {
  const { slug } = useParams(); // Lấy slug từ URL
  const data = behandlungDetail[slug] || {
    title: "Nicht gefunden",
    description: "Diese Behandlung existiert nicht.",
    image: null,
    benefits: [],
  };

  return (
    <section className="py-5 bg-white">
      <Container>
        <Row>
          {/* Nội dung bên trái */}
          <Col lg={8}>
            <h1 className="text-red-600 mb-4" style={{ fontSize: "2.5rem", fontWeight: "600" }}>
              {data.title}
            </h1>

            <p className="lead text-gray-700 mb-4" style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
              {data.description}
            </p>

            {/* Lợi ích */}
            <div className="d-flex gap-4 mb-5 flex-wrap">
              {data.benefits.map((benefit, i) => (
                <span key={i} className="text-danger fw-medium d-flex align-items-center gap-1">
                  <span style={{ color: "#dc2626" }}>Check</span> {benefit}
                </span>
              ))}
            </div>

            {/* Übersicht - Tabs */}
            <h3 className="text-red-600 mb-3" style={{ fontSize: "1.5rem" }}>
              Übersicht
            </h3>
            <Row className="g-3 mb-5">
              {[
                "Ursachen und Symptome",
                "Überweisung Hausarzt",
                "Forschung und Diagnose",
                "Behandlung",
                "Ergebnis und Nachsorge",
              ].map((tab, i) => (
                <Col key={i} xs={6} md={3}>
                  <div
                    className="border rounded p-3 text-center pointer"
                    style={{
                      transition: "all 0.2s",
                      cursor: "pointer",
                      fontSize: "0.95rem",
                    }}
                    onMouseEnter={(e) => (e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")}
                    onMouseLeave={(e) => (e.target.style.boxShadow = "none")}
                  >
                    {tab} <span className="text-primary ms-1">Right Arrow</span>
                  </div>
                </Col>
              ))}
            </Row>

            {/* Nội dung liên quan */}
            <div className="mt-5 p-4 bg-light rounded">
              <h4 className="text-red-600 mb-3">Schulter-Impingement</h4>
              <p className="text-gray-700">
                Vor allem bei Sportlern, aber auch bei Menschen, die in ihrem Beruf verschiedene Arbeiten über Kopf ausführen müssen, tritt das sogenannte Schulter-Impingement häufig auf. Beim Impingement-Syndrom kommt es in erster Linie zu einer schmerzhaften Einklemmung der Sehnen...
              </p>
            </div>
          </Col>

          {/* Hình ảnh + CTA bên phải */}
          <Col lg={4}>
            {data.image && (
              <img
                src={data.image}
                alt={data.title}
                className="img-fluid rounded shadow mb-4"
                style={{ objectFit: "cover", height: "280px", width: "100%" }}
              />
            )}

            <div className="text-end">
              <Link
                to="/klinik-finden"
                className="btn btn-primary rounded-pill px-4 py-2 text-white d-inline-flex align-items-center gap-2"
                style={{ backgroundColor: "#1d4ed8", border: "none" }}
              >
                <CiHome size={18} />
                Klinik finden
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}