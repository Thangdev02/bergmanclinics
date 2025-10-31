// src/pages/JobDetail.jsx
import { Container, Button } from "react-bootstrap";
import { useParams, Link } from "react-router-dom";

const jobData = {
  1: {
    title: "Fachärzt:in (m/w/d) für Haut und Geschlechtskrankheiten",
    subtitle: "Festanstellung, Vollzeit · Dermatologikum Hamburg",
    aufgaben: [
      "Sie behandeln und betreuen Patient:innen souverän, fachkundig und kompetent und übernehmen eine interessante und abwechslungsreiche Tätigkeit in einem multidisziplinären Team mit geregelten Arbeitszeiten, wenig Verwaltungsarbeiten und attraktiver Vergütung.",
      "Hierbei zeichnet sich Ihre Arbeitsweise durch eine hohe Sorgfalt und Präzision in der ärztlichen Behandlung sowie ausgeprägte Fürsorge und Einfühlungsvermögen in der persönlichen Betreuung aus.",
      "Sie arbeiten aktiv an der Weiterentwicklung des Unternehmens mit, unterstützen die ärztliche Leitung und wirken an der Umsetzung administrativer Aufgaben und Ziele mit.",
      "Nachwuchsförderung und die kontinuierliche Weiterbildung unserer Mitarbeiter:innen sehen Sie als Grundpfeiler einer hochwertigen Patientenversorgung, die sich am aktuellen Wissensstand orientiert."
    ],
    profil: [
      "abgeschlossene Facharztausbildung für Haut- und Geschlechtskrankheiten",
      "sicheres, eigenverantwortliches und proaktives Handeln, Arbeiten und Auftreten",
      "Interesse und Freude an wissenschaftlicher Innovation",
      "partnerschaftliches Denken und teamfähiges, sorgfältiges Arbeiten",
      "empathischer und wertschätzender Umgang mit Patient:innen und Mitarbeiter:innen"
    ],
    warumWir: [
      "Arbeiten in exklusiven Räumlichkeiten in zentraler Lage der Hamburger Innenstadt mit idealer Verkehrsanbindung",
      "Gesicherte Entwicklungsperspektive und großen Gestaltungsspielraum in einem engagierten und motivierten Team mit planbaren Arbeitszeiten",
      "Hohe Reputation der Abteilung im regionalen und überregionalen Gesundheitsmarkt und Möglichkeit, auch wissenschaftlich tätig zu bleiben",
      "attraktives Vergütungspaket",
      "Unterstützung bei Wohnortwechsel/-umzug",
      "Betriebliche Altersvorsorge und weitere betriebliche Benefits",
      "Unterstützung bei Fortbildungen"
    ],
    ueberUns: `Bergman Clinics ist ein führender Anbieter von fachärztlichen Spezialistenzentren in Europa, mit Hauptsitz in den Niederlanden. Gemeinsam kümmern wir uns in Deutschland um mehr als 350.000 Patient:innen an über 15 Standorten. Unser Fokus liegt auf ambulanten Eingriffen und Operationen in den Bereichen Augenheilkunde, Dermatologie, Ästhetik und Orthopädie. Mit einem fortschrittlichen Konzept und hohen Qualitätsstandards trägt Bergman Clinics zur besseren Zugänglichkeit und Qualität der medizinischen Versorgung in Deutschland bei. Die Spezialisierung der Kliniken garantiert Fachkompetenz und Erfahrung, die zu ausgezeichneten Behandlungsergebnissen führen.`
  }
};

export default function JobDetail() {
  const { id } = useParams();
  const job = jobData[id];

  if (!job) return <div>Stelle nicht gefunden</div>;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-dark text-white py-2">
        <Container>
          <Link to="/karriere" className="text-white text-decoration-none">
            ← Alle Stellen anzeigen
          </Link>
        </Container>
      </div>

      <section className="py-5">
        <Container>
          <h1 className="text-red-600 display-5 fw-normal mb-1">{job.title}</h1>
          <p className="text-muted mb-5">{job.subtitle}</p>
          <hr className="my-5" />

          {/* IHRE AUFGABEN */}
          <h5 className="text-uppercase text-secondary mb-3">IHRE AUFGABEN</h5>
          <ul className="list-unstyled">
            {job.aufgaben.map((item, i) => (
              <li key={i} className="mb-3 text-gray-700">
                <span className="text-red-600 me-2">•</span> {item}
              </li>
            ))}
          </ul>

          <hr className="my-5" />

          {/* IHR PROFIL */}
          <h5 className="text-uppercase text-secondary mb-3">IHR PROFIL</h5>
          <p className="mb-3">
            Wir verstehen uns als Partner:in unserer Patient:innen, denn über langfristige Beziehungen sichern wir unseren Erfolg. Daher ist es unser Anspruch, unseren Patient:innen eine sichere und einwandfreie Versorgung von höchster Qualität zu bieten. Dieses Selbstverständnis sollte das Fundament Ihres Profils sein.
          </p>
          <p className="mb-3">Sie verfügen über:</p>
          <ul className="list-unstyled">
            {job.profil.map((item, i) => (
              <li key={i} className="mb-2 text-gray-700">
                <span className="text-red-600 me-2">•</span> {item}
              </li>
            ))}
          </ul>

          <hr className="my-5" />

          {/* WARUM WIR? */}
          <h5 className="text-uppercase text-secondary mb-3">WARUM WIR?</h5>
          <ul className="list-unstyled">
            {job.warumWir.map((item, i) => (
              <li key={i} className="mb-2 text-gray-700">
                <span className="text-red-600 me-2">•</span> {item}
              </li>
            ))}
          </ul>

          <hr className="my-5" />

          {/* ÜBER UNS */}
          <h5 className="text-uppercase text-secondary mb-3">ÜBER UNS</h5>
          <p className="text-gray-700 lead">{job.ueberUns}</p>

          {/* CTA Button */}
          <div className="text-center mt-5">
            <Button
              variant="dark"
              size="lg"
              className="px-5"
              style={{ backgroundColor: "#212529" }}
            >
              Auf diese Stelle bewerben
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}