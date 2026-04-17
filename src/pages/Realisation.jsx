import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";
import "../styles/realisation.css";

function Realisations() {
  const projects = [
    {
      id: 1,
      image: "/assets/event1.jpg",
      title: "Annual Meetings 2023",
      category: "Conférence",
      description: "Gestion complète d’un événement premium pour 500+ invités.",
      badge: "Premium",
    },
    {
      id: 2,
      image: "/assets/event2.jpg",
      title: "Rabat Gaming City",
      category: "Salon",
      description: "Stand interactif et expérience immersive sur mesure.",
      badge: "Tendance",
    },
    {
      id: 3,
      image: "/assets/event3.jpg",
      title: "Gala de Charité",
      category: "Soirée",
      description: "Soirée élégante conçue pour 300 invités.",
    },
    {
      id: 4,
      image: "/assets/event4.jpg",
      title: "Tech Summit 2024",
      category: "Corporate",
      description: "Coordination, speakers et logistique événementielle.",
      badge: "Nouveau",
    },
    {
      id: 5,
      image: "/assets/event5.jpeg",
      title: "Festival Mawazine",
      category: "Festival",
      description: "Gestion VIP, backstage et expérience visiteurs.",
    },
    {
      id: 6,
      image: "/assets/event6.jpeg",
      title: "Mariage Royal",
      category: "Mariage",
      description: "Décoration, planification et émotion sur mesure.",
      badge: "Signature",
    },
  ];

  const filters = [
    "Tous",
    "Corporate",
    "Mariage",
    "Festival",
    "Conférence",
    "Soirée",
  ];

  return (
    <main className="realisations-premium">
      {/* HERO */}
      <section className="realisations-hero-premium">
        <div className="realisations-container">
          <motion.div
            className="realisations-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-kicker">Nos réalisations</span>

            <h1>
              Des projets qui illustrent notre
              <span> exigence créative</span>
            </h1>

            <p>
              Découvrez une sélection d’événements imaginés et réalisés avec
              précision, élégance et sens du détail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="filters-wrap">
        <div className="realisations-container">
          <div className="projects-filters-premium">
            {filters.map((item, index) => (
              <button
                key={index}
                className={`filter-btn-premium ${index === 0 ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="projects-section-premium">
        <div className="realisations-container">
          <div className="projects-grid-premium">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <EventCard
                  image={project.image}
                  title={project.title}
                  category={project.category}
                  description={project.description}
                  badge={project.badge}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="realisations-cta-wrap">
        <div className="realisations-container">
          <motion.div
            className="realisations-cta-premium"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="realisations-cta-content">
              <span className="section-kicker">Votre événement demain</span>

              <h2>Vous avez une idée ? Créons ensemble quelque chose d’unique.</h2>

              <p>
                Nous transformons vos ambitions en expériences mémorables grâce à
                une exécution premium et une vision créative forte.
              </p>
            </div>

            <div className="realisations-cta-actions">
              <Link to="/contact" className="btn-gold-real">
                Discuter de votre projet
              </Link>

              <Link to="/services" className="btn-glass-real">
                Voir nos services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default Realisations;