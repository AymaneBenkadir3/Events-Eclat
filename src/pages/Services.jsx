import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/services.css";

function Services() {
  const servicesData = [
    {
      icon: "fas fa-briefcase",
      number: "01",
      title: "Événements d’entreprise",
      description:
        "Séminaires, conférences, lancements et expériences corporate conçus pour valoriser votre image.",
    },
    {
      icon: "fas fa-ring",
      number: "02",
      title: "Mariages & célébrations",
      description:
        "Des moments élégants et mémorables pensés dans les moindres détails.",
    },
    {
      icon: "fas fa-music",
      number: "03",
      title: "Concerts & spectacles",
      description:
        "Organisation technique, scénographie et coordination complète de vos shows.",
    },
    {
      icon: "fas fa-palette",
      number: "04",
      title: "Événements culturels",
      description:
        "Festivals, expositions et expériences artistiques créées avec sens et créativité.",
    },
    {
      icon: "fas fa-camera",
      number: "05",
      title: "Photo & couverture média",
      description:
        "Captation premium photo et vidéo pour sublimer chaque instant.",
    },
    {
      icon: "fas fa-tasks",
      number: "06",
      title: "Coordination logistique",
      description:
        "Gestion fluide des équipes, prestataires, planning et déroulement complet.",
    },
  ];

  return (
    <main className="services-premium">
      {/* HERO */}
      <section className="services-hero-premium">
        <div className="services-container">
          <motion.div
            className="services-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-kicker">Nos expertises</span>

            <h1>
              Des services pensés pour créer des
              <span> événements d’exception</span>
            </h1>

            <p>
              Nous imaginons, planifions et réalisons des expériences élégantes,
              immersives et parfaitement orchestrées pour chaque type d’événement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* GRID */}
      <section className="services-grid-section">
        <div className="services-container">
          <div className="services-grid-premium">
            {servicesData.map((service, index) => (
              <motion.div
                key={index}
                className="service-card-premium"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="service-top">
                  <div className="service-icon-premium">
                    <i className={service.icon}></i>
                  </div>

                  <div className="service-number-premium">
                    {service.number}
                  </div>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <Link to="/contact" className="service-link-premium">
                  En savoir plus
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta-premium-wrap">
        <div className="services-container">
          <motion.div
            className="services-cta-premium"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="services-cta-content">
              <span className="section-kicker">Votre projet commence ici</span>
              <h2>Prêt à transformer votre idée en événement mémorable ?</h2>
              <p>
                Contactez-nous pour concevoir une expérience premium, fluide et
                parfaitement adaptée à vos ambitions.
              </p>
            </div>

            <div className="services-cta-actions">
              <Link to="/contact" className="btn-gold-service">
                Demander un devis
              </Link>

              <Link to="/realisation" className="btn-glass-service">
                Voir nos réalisations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default Services;