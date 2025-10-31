import { Container, Row, Col } from "react-bootstrap";

export default function Schwerpunkte() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full h-[90vh] bg-center bg-cover flex items-center"
        style={{
          backgroundImage: "url('./sch.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div> {/* Overlay mờ */}
        <Container className="relative z-10 text-white">
          <Row className="items-center">
            <Col lg={8} md={10}>
              <h4 className="text-red-400 font-light mb-3">Bergman Clinics</h4>
              <h1
                className="text-[90px] leading-[1.1] font-light text-white mb-6"
                style={{ fontFamily: "sans-serif" }}
              >
                Schwerpunkte
              </h1>
              <p className="text-gray-200 text-lg leading-relaxed max-w-2xl">
                In unseren spezialisierten Kliniken konzentrieren wir uns auf
                ausgewählte Behandlungen mit hoher Fallzahl. Diese Fokussierung
                ermöglicht es uns, Ihnen eine medizinisch exzellente Versorgung
                mit persönlicher Nähe anzubieten – effizient, geplant und mit
                kurzen Wartezeiten.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Focus Areas Section */}
      <section className="bg-white py-16">
        <Container>
          <Row className="g-4 justify-center">
            {[
              {
                title: "Augenheilkunde",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPTD03w5ItjBOdMlyk_zI44w1Yru4keDFG8A&s",
                icon: "./eye_icon.svg",
              },
              {
                title: "Orthopädie",
                img: "https://policum.berlin/assets/img/fachbereiche/sanecum-policum-orthopaedie.jpg",
                icon: "./ortho_icon.svg",
              },
              {
                title: "Dermatologie",
                img: "https://res.cloudinary.com/void-elsan/image/upload/f_auto/q_90/v1/inline-images/dermatologie-%28personnalise%29_0.jpg?_a=BAAAV6E0",
                icon: "./derma_icon.svg",
              },
              {
                title: "Ästhetik",
                img: "https://metimeaesthetik.de/wp-content/uploads/2023/12/Lips-by-Me-Time-Aesthetik-50-x-50-cm-2.jpg",
                icon: "./aesthetic_icon.svg",
              },
            ].map((item, i) => (
              <Col key={i} xs={12} sm={6} lg={3}>
                <div className="relative rounded-xl overflow-hidden group shadow-sm hover:shadow-lg transition-all duration-300">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-[300px] object-cover"
                  />
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white px-5 py-2 rounded-full shadow flex items-center space-x-2">
                
                    <span className="text-gray-800 font-medium text-sm">
                      {item.title}
                    </span>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Search Help Section */}
      <section className="bg-[#f7f7f7] py-20">
        <Container className="text-center">
          <h2 className="text-2xl font-medium text-gray-800 mb-8">
            Haben Sie nicht gefunden, wonach Sie gesucht haben?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Wie können wir Ihnen helfen?"
              className="flex-1 border border-gray-300 rounded-full py-3 px-6 text-gray-600 focus:outline-none"
            />
            <button className="bg-blue-700 text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-blue-800 transition">
              <img src="./clinic_find_icon.svg" alt="" className="w-5 h-5" />
              Klinik finden
            </button>
          </div>
        </Container>
      </section>
    </>
  );
}
