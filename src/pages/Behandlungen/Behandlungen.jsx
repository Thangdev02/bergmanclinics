import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { CiHome } from "react-icons/ci";

const bodyParts = [
  "Augen", "Körper", "Haut", "Hals", "Hand", "Rücken",
  "Schulter", "Kopf", "Hüfte", "Beine"
];

const behandlungenData = {
    A: [
      { name: "AC-Gelenk", slug: "ac-gelenk" },
      { name: "ACP Therapie", slug: "acp-therapie" },
      { name: "Alterssichtigkeit (Presbyopie)", slug: "alterssichtigkeit" },
      { name: "Arthrose Sprunggelenk", slug: "arthrose-sprunggelenk" },
      { name: "Arthroskopie", slug: "arthroskopie" },
      { name: "Augenlidchirurgie", slug: "augenlidchirurgie" },
    ],
    B: [
      { name: "Bandscheibenendoprothese", slug: "bandscheibenendoprothese" },
      { name: "Bandscheibenvorfall", slug: "bandscheibenvorfall" },
    ],
    D: [
      { name: "Diabetische Makulopathie", slug: "diabetische-makulopathie" },
      { name: "Diabetische Retinopathie", slug: "diabetische-retinopathie" },
    ],
    F: [
      { name: "Facettengeleksarthrose", slug: "facettengeleksarthrose" },
      { name: "Floaters", slug: "floaters" },
      { name: "Frozen Shoulder", slug: "frozen-shoulder" },
    ],
    G: [
      { name: "Glaukom", slug: "glaukom" },
      { name: "Grauer Star", slug: "grauer-star" },
    ],
    H: [
      { name: "Hallux rigidus", slug: "hallux-rigidus" },
      { name: "Hallux valgus", slug: "hallux-valgus" },
      { name: "Hals", slug: "hals" },
      { name: "Hammerzeh", slug: "hammerzeh" },
      { name: "Hornhautchirurgie", slug: "hornhautchirurgie" },
      { name: "Hüftdysplasie", slug: "hueftdysplasie" },
      { name: "Hüftendoprothetik", slug: "hueftendoprothetik" },
      { name: "Hüftkopnekrose", slug: "hueftkopfnekrose" },
      { name: "Hüftverschleiß und Hüftprothese", slug: "hueftverschleiss-und-hueftprothese" },
    ],
    I: [
      { name: "Impingement der Schulter", slug: "impingement-schulter" },
      { name: "Instabile Kniescheibe", slug: "instabile-kniescheibe" },
      { name: "IVOM", slug: "ivom" },
    ],
    K: [
      { name: "Kalkablagerung in der Schulter", slug: "kalkablagerung-schulter" },
      { name: "Kalkschulter", slug: "kalkschulter" },
      { name: "Katarakt", slug: "katarakt" },
      { name: "Knieendoprothetik", slug: "knieendoprothetik" },
      { name: "Knieverletzungen", slug: "knieverletzungen" },
      { name: "Knieverschleiß", slug: "knieverschleiss" },
      { name: "Knorpelschaden Knie", slug: "knorpelschaden-knie" },
      { name: "Koxarthrose (Arthrose Hüfte)", slug: "koxarthrose" },
      { name: "Kreuzbandruptur", slug: "kreuzbandruptur" },
    ],
    L: [
      { name: "Lymphödem", slug: "lymphoedem" },
    ],
    M: [
      { name: "Magnetfeldtherapie", slug: "magnetfeldtherapie" },
      { name: "Makuladegeneration", slug: "makuladegeneration" },
      { name: "Makulaloch", slug: "makulaloch" },
      { name: "Mandel entfernen", slug: "mandel-entfernen" },
      { name: "Mandel entfernen bei Kindern", slug: "mandel-entfernen-kinder" },
      { name: "Membranen auf der Netzhaut", slug: "membranen-netzhaut" },
      { name: "Meniskusschaden", slug: "meniskusschaden" },
      { name: "Morton-Neurom", slug: "morton-neurom" },
      { name: "MTP-1-Arthrodese", slug: "mtp-1-arthrodese" },
    ],
    N: [
      { name: "Nasenbluten", slug: "nasenbluten" },
      { name: "Nasennebenhöhlen", slug: "nasennebenhoehlen" },
      { name: "Nasenpolypen", slug: "nasenpolypen" },
      { name: "Nasenscheidewand", slug: "nasenscheidewand" },
      { name: "Netzhaut- und Glaskörperchirurgie", slug: "netzhaut-glaskoerperchirurgie" },
      { name: "Netzhautablösung", slug: "netzhautabloesung" },
    ],
    O: [
      { name: "Offenes Bein", slug: "offenes-bein" },
      { name: "Ohrenerkrankungen", slug: "ohrenerkrankungen" },
    ],
    P: [
      { name: "Premium Intraokularlinsen", slug: "premium-intraokularlinsen" },
      { name: "Psychiatrie & Psychotherapie", slug: "psychiatrie-psychotherapie" },
    ],
    R: [
      { name: "Rotatorenmanschettenruptur", slug: "rotatorenmanschettenruptur" },
    ],
    S: [
      { name: "Schädigung des hinteren Kreuzbandes", slug: "schaedigung-hinteres-kreuzband" },
      { name: "Schädigung des vorderen Kreuzbandes", slug: "schaedigung-vorderes-kreuzband" },
      { name: "Schielprobleme", slug: "schielprobleme" },
      { name: "Schmerzbehandlung", slug: "schmerzbehandlung" },
      { name: "Schnarchen und Schlafapnoe", slug: "schnarchen-schlafapnoe" },
      { name: "Schulterendoprothetik", slug: "schulterendoprothetik" },
      { name: "Schulterluxation", slug: "schulterluxation" },
      { name: "Spondylolisthesis", slug: "spondylolisthesis" },
      { name: "Stimmbandstörungen", slug: "stimmbandstoerungen" },
    ],
    T: [
      { name: "Thrombophlebitis", slug: "thrombophlebitis" },
      { name: "Trommelfelle bei Kindern", slug: "trommelfelle-kinder" },
      { name: "Trommelfellperformation", slug: "trommelfellperformation" },
      { name: "Tumorerkrankungen", slug: "tumorerkrankungen" },
    ],
    V: [
      { name: "Venenverschluss am Auge", slug: "venenverschluss-auge" },
    ],
    W: [
      { name: "Wirbelbruch", slug: "wirbelbruch" },
      { name: "Wirbelsäulenverengung im unteren Rücken", slug: "wirbelsaeulenverengung-unterer-ruecken" },
    ],
  };

export default function Behandlungen() {
  const navigate = useNavigate();
  const [selectedLetter, setSelectedLetter] = useState("A");

  const handleBehandlungClick = (slug) => {
    navigate(`/behandlung/${slug}`);
  };

  return (
    <>
      {/* === Chọn vùng cơ thể === */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center text-red-600 mb-5" style={{ fontSize: "2.5rem" }}>
            Wählen Sie den Körperbereich aus
          </h2>

          <Row className="justify-content-center mb-5">
            {bodyParts.map((part, i) => (
              <Col key={i} xs={6} md={2} lg={1} className="text-center mb-3">
                <button className="btn btn-link text-dark p-2">
                  {part}
                </button>
              </Col>
            ))}
          </Row>

          <div className="text-center mb-5 d-flex justify-content-center">
            <img
              src="./cautruc.png"
              alt="Körper"
              style={{ maxWidth: "520px", width: "100%" }}
            />
          </div>

          <div className="text-end">
            <button
              onClick={() => navigate("/klinik-finden")}
              className="btn btn-primary rounded-pill px-4 py-2 text-white d-inline-flex align-items-center gap-2"
            >
              <CiHome size={18} />
              Klinik finden
            </button>
          </div>
        </Container>
      </section>

      {/* === Danh sách bệnh === */}
      <section className="py-5">
        <Container>
          <h2 className="text-center text-red-600 mb-5" style={{ fontSize: "2.5rem" }}>
            Alle Beschwerden und Behandlungen
          </h2>

          <div className="position-relative max-w-md mx-auto mb-5">
            <input
              type="text"
              placeholder="Wie können wir Ihnen helfen?"
              className="form-control rounded-pill ps-5 pe-5"
              style={{ height: "50px" }}
            />
            <span className="position-absolute end-0 top-50 translate-middle-y me-4 text-muted">
              Search
            </span>
          </div>

          <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
            {Object.keys(behandlungenData).map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`btn rounded-pill px-4 ${
                  selectedLetter === letter
                    ? "btn-danger text-white"
                    : "btn-outline-secondary"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <Row>
            {behandlungenData[selectedLetter]?.map((item, i) => (
              <Col md={4} key={i} className="mb-3">
                <button
                  onClick={() => handleBehandlungClick(item.slug)}
                  className="w-100 text-start btn btn-link text-dark d-flex justify-content-between align-items-center p-3 rounded hover-bg-light"
                  style={{ textDecoration: "none" }}
                >
                  <span>{item.name}</span>
                  <span>Right Arrow</span>
                </button>
              </Col>
            ))}
          </Row>

          <div className="text-end mt-4">
            <button
              onClick={() => navigate("/klinik-finden")}
              className="btn btn-primary rounded-pill px-4 py-2 text-white d-inline-flex align-items-center gap-2"
            >
              <CiHome size={18} />
              Klinik finden
            </button>
          </div>
        </Container>
      </section>
    </>
  );
}