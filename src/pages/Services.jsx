import { motion } from "framer-motion";
import "../styles/services.css";

function Services() {
  // Données des services
  const servicesData = [
  {
    icon: "fas fa-briefcase",
    number: "01",
    title: "Événements d'entreprise",
    description:
      "Séminaires, conférences, lancements de produits et team building conçus pour renforcer votre image et marquer les esprits."
  },
  {
    icon: "fas fa-bullhorn",
    number: "02",
    title: "Lancement de produits",
    description:
      "Organisation complète de lancements innovants pour promouvoir vos produits et attirer votre public cible."
  },
  {
    icon: "fas fa-birthday-cake",
    number: "03",
    title: "Anniversaires & fêtes privées",
    description:
      "Des célébrations uniques et personnalisées pour rendre vos moments spéciaux inoubliables."
  },
  {
    icon: "fas fa-music",
    number: "04",
    title: "Concerts & spectacles",
    description:
      "Gestion technique et organisation complète de concerts, shows et événements artistiques."
  },
  {
    icon: "fas fa-palette",
    number: "05",
    title: "Événements culturels",
    description:
      "Festivals, expositions et manifestations culturelles organisés avec créativité et professionnalisme."
  },
  {
    icon: "fas fa-tasks",
    number: "06",
    title: "Coordination logistique",
    description:
      "Gestion complète de la logistique, fournisseurs, planning et organisation pour un événement sans stress."
  },
  {
    icon: "fas fa-lightbulb",
    number: "07",
    title: "Design & décoration événementielle",
    description:
      "Création d’ambiances visuelles, décoration et scénographie adaptées à votre image."
  },
  {
    icon: "fas fa-camera",
    number: "08",
    title: "Photographie & couverture média",
    description:
      "Capture professionnelle de vos événements avec photos et vidéos de haute qualité."
  },
  {
    icon: "fas fa-users",
    number: "09",
    title: "Gestion des invités",
    description:
      "Invitation, accueil, gestion des participants et organisation complète de l'expérience client."
  }

  ];

  // Variantes d'animation
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1]
      }
    })
  };

  return (
    <section className="services">

      {/* Éléments décoratifs */}
      <div className="services-shapes">
        <div className="services-shape services-shape-1"></div>
        <div className="services-shape services-shape-2"></div>
        <div className="services-shape services-shape-3"></div>
      </div>

      {/* Conteneur interne */}
      <div className="services-inner">

        {/* HERO */}
        <motion.div
          className="services-hero"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Nos <span>Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Des solutions sur mesure pour tous vos événements, 
            de la conception à la réalisation.
          </motion.p>
        </motion.div>

        {/* GRILLE SERVICES */}
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{ y: -15, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="service-number">{service.number}</div>
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="/contact" className="service-btn">En savoir plus</a>
            </motion.div>
          ))}
        </div>

        {/* CTA SECTION */}
        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Prêt à créer votre événement ?</h2>
          <p>Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé.</p>
          <a href="/contact" className="cta-btn">Demander un devis</a>
        </motion.div>

      </div> {/* Fin services-inner */}

    </section>
  );
}

export default Services;