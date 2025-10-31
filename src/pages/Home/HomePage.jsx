import { Container, Row, Col, Button } from "react-bootstrap";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
  className="relative w-full h-[90vh] flex items-center bg-cover bg-center"
  style={{ backgroundImage: "url('./hospital.jpg')" }}
>
  {/* Overlay mờ nhẹ để chữ nổi bật */}
  <div className="absolute inset-0 bg-[#f7f7f7]/70"></div>

  <div className="relative z-10 container mx-auto px-6 lg:px-20">
    <div className="max-w-3xl">
      <h1 className="text-5xl lg:text-6xl font-light text-red-600 leading-tight" style={{fontSize:'82px'}}>
        Spezialisiert.<br />Hochwertig.<br />Persönlich.
      </h1>
      <p className="text-gray-700 leading-relaxed mt-6" style={{fontSize:'24px'}}>
        Bergman Clinics ist Ihr Partner für spezialisierte Behandlungen mit höchsten Qualitätsansprüchen.
        Gemeinsam sorgen wir für exzellente medizinische Versorgung an zahlreichen Standorten in Europa.
      </p>

      {/* Specialties */}
      <div className="flex flex-wrap gap-3 mt-6">
        {["Ästhetik", "Augenheilkunde", "Dermatologie", "Orthopädie"].map((item, i) => (
          <div
            key={i}
            className="flex items-center bg-white border rounded-full px-4 py-2 shadow-sm hover:shadow transition"
          >
            <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center mr-2">
              <span className="text-xs text-red-600">+</span>
            </div>
            <span className="font-medium text-gray-800">{item}</span>
          </div>
        ))}
      </div>

      {/* Button */}
     
    </div>
  </div>
</section>


      {/* Klinikstandorte Section */}
      <section className="bg-white py-20">
        <Container>
          <Row className="items-center">
            <Col lg={6} className="mb-8 lg:mb-0">
              <h2 className="text-4xl font-semibold text-red-600 mb-4">Klinikstandorte</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Unser Versprechen: Schnelle Terminvergabe und hochwertige Behandlungen. Wir sind Vertragspartner aller gesetzlichen und privaten Krankenkassen.
              </p>

              {/* Locations list */}
              <div className="flex flex-wrap gap-3">
                {[
                  "Aschaffenburg", "Berlin", "Bonn", "Bremen", "Büdingen",
                  "Glinde", "Hamburg", "Hamburg-Eppendorf", "Hamburg-Farmsen",
                  "Hamburg-Tonndorf", "Heidelberg", "Kronshagen", "Lüneburg",
                  "Stuttgart", "Weinheim"
                ].map((loc, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm transition"
                  >
                    {loc}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <a href="#" className="text-blue-700 font-medium hover:underline">
                  › Liste aller Klinikstandorte
                </a>
              </div>
            </Col>

            {/* Map */}
            <Col lg={6}>
              <div className=" rounded-2xl p-6 flex flex-col items-center justify-center h-[400px]">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/BlankMap-World.png/1200px-BlankMap-World.png" alt="" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
  <Container>
    <Row className="g-4">
      {[
        { icon: "./volunteer_activism.svg", title: "Individuelle Betreuung" },
        { icon: "./umbrella_open.svg", title: "Kostenübernahme" },
        { icon: "./acute.svg", title: "Qualität und Patientensicherheit" },
        { icon: "./diagnosis.svg", title: "Wartezeiten" },
      ].map((item, i) => (
        <Col key={i} md={6} lg={3}>
          <div className="bg-white rounded-xl text-center p-6 shadow-sm hover:shadow-md transition-all duration-300">
            {/* SVG Icon */}
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-500 rounded-full flex items-center justify-center">
              <img
                src={item.icon}
                alt={item.title}
                className="w-10 h-10 object-contain invert brightness-0 saturate-0 opacity-90"
              />
            </div>

            {/* Title */}
            <h5 className="font-semibold text-gray-800 text-lg leading-snug">
              {item.title}
            </h5>
          </div>
        </Col>
      ))}
    </Row>
  </Container>
</section>


      {/* News Section */}
     {/* News Section */}
<section className="bg-white py-24">
  <Container>
    <Row className="items-center">
      {/* LEFT: News List */}
      <Col lg={6} className="space-y-8">
        <h2 className="text-[52px] font-light text-red-600 mb-10">
          Aktuelles & Presse
        </h2>

        {[
          {
            img: "./dessert.jpeg",
            title: "Jubiläum – 8 Jahre Dermatologikum Zürich",
          },
          {
            img: "./doctor.jpg",
            title:
              "Verleihung der Walter Lever Medaille an Prof. Dr. Almut Böer-Auer",
          },
          {
            img: "./hpt.jpeg",
            title:
              "Dermatologikum Berlin wird Teil der Bergman Clinics",
          },
        ].map((news, i) => (
          <div
            key={i}
            className="flex items-start gap-6 border-b border-gray-100 pb-6 last:border-none"
          >
            <img
              src={news.img}
              alt={news.title}
              className="w-[110px] h-[90px] object-cover rounded-md"
            />
            <div>
              <h5 className="text-gray-800 text-lg font-normal mb-2 leading-snug">
                {news.title}
              </h5>
              <a
                href="#"
                className="text-gray-600 text-sm hover:text-blue-700 transition"
              >
                › Mehr lesen
              </a>
            </div>
          </div>
        ))}
      </Col>

      {/* RIGHT: Main Image */}
      <Col lg={6} className="relative mt-10 lg:mt-0">
        <div className="overflow-hidden rounded-2xl">
          <img
            src="./femalephone.jpg"
            alt="Main"
            className="w-full h-[500px] object-cover"
          />
        </div>

     
      </Col>
    </Row>
  </Container>
</section>

    </>
  );
}
