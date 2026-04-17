import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import "../styles/home.css";

const services = [
  {
    title: "Événements d’entreprise",
    desc: "Des expériences corporate élégantes pour valoriser votre image et marquer vos invités.",
  },
  {
    title: "Mariages & célébrations",
    desc: "Une organisation raffinée et sensible pour transformer chaque moment en souvenir inoubliable.",
  },
  {
    title: "Événements culturels",
    desc: "Une mise en scène immersive et une coordination précise pour des événements vivants et mémorables.",
  },
];

const stats = [
  { value: "250+", label: "Événements réalisés" },
  { value: "150+", label: "Clients satisfaits" },
  { value: "10+", label: "Années d’expertise" },
  { value: "100%", label: "Engagement & précision" },
];

const Home = () => {
  return (
    <main className="home-premium">
      <Hero />

      {/* INTRO */}
      <section className="home-section home-intro">
        <div className="home-container">
          <motion.div
            className="home-intro-grid"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="home-intro-left">
              <span className="section-kicker">Signature BZ EventServices</span>
              <h2>
                Nous créons des événements qui allient
                <span> élégance, émotion et excellence</span>
              </h2>
            </div>

            <div className="home-intro-right">
              <p>
                De la conception à la réalisation, nous imaginons des expériences
                sur mesure pour les entreprises, les familles et les institutions
                qui recherchent une exécution irréprochable et une identité forte.
              </p>

              <Link to="/about" className="home-link-arrow">
                Découvrir notre univers
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-stats-grid">
            {stats.map((item, index) => (
              <motion.div
                key={index}
                className="home-stat-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                whileHover={{ y: -8 }}
              >
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="home-section home-services-preview">
        <div className="home-container">
          <motion.div
            className="home-section-head"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-kicker">Nos expertises</span>
            <h2>
              Des prestations pensées pour offrir une
              <span> expérience haut de gamme</span>
            </h2>
            <p>
              Chaque projet est conçu avec exigence, créativité et maîtrise du détail.
            </p>
          </motion.div>

          <div className="home-services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="home-service-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="service-number">0{index + 1}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link to="/services" className="service-link">
                  Voir plus
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-section">
        <div className="home-container">
          <motion.div
            className="home-cta-box"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="home-cta-content">
              <span className="section-kicker">Votre projet commence ici</span>
              <h2>Confiez-nous votre événement et laissez place à l’exception</h2>
              <p>
                Nous vous accompagnons pour concevoir une expérience élégante,
                fluide et mémorable, fidèle à votre vision.
              </p>
            </div>

            <div className="home-cta-actions">
              <Link to="/contact" className="home-btn home-btn-primary">
                Nous contacter
              </Link>
              <Link to="/realisation" className="home-btn home-btn-secondary">
                Voir nos réalisations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;