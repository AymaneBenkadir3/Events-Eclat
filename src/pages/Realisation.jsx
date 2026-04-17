import { motion } from "framer-motion";
import EventCard from "../components/EventCard";
import "../styles/realisation.css";

function Realisations() {
  // Données des projets
  const projects = [
    {
      id: 1,
      image: "/assets/event1.jpg",
      title: "Annual Meetings 2023",
      category: "Conférence",
      description: "Organisation et gestion complète de l'événement pour 500+ participants.",
      badge: "Nouveau"
    },
    {
      id: 2,
      image: "/assets/event2.jpg",
      title: "Rabat Gaming City",
      category: "Salon",
      description: "Conception et installation du stand gaming interactif.",
      badge: "Tendance"
    },
    {
      id: 3,
      image: "/assets/event3.jpg",
      title: "Gala de Charité",
      category: "Soirée",
      description: "Organisation d'une soirée de gala pour 300 invités.",
    },
    {
      id: 4,
      image: "/assets/event4.jpg",
      title: "Tech Summit 2024",
      category: "Conférence",
      description: "Gestion logistique et coordination des intervenants.",
      badge: "Nouveau"
    },
    {
      id: 5,
      image: "/assets/event5.jpeg",
      title: "Festival Mawazine",
      category: "Festival",
      description: "Coordination des espaces VIP et backstage.",
    },
    {
      id: 6,
      image: "/assets/event6.jpeg",
      title: "Mariage Royal",
      category: "Mariage",
      description: "Décoration et planification complète de la cérémonie.",
      badge: "Premium"
    },
    {
      id: 7,
      image: "/assets/event7.jpeg",
      title: "Séminaire d'entreprise",
      category: "Corporate",
      description: "Organisation d'un séminaire pour 200 employés.",
    },
    {
      id: 8,
      image: "/assets/event8.jpeg",
      title: "Exposition d'art",
      category: "Exposition",
      description: "Scénographie et installation des œuvres.",
    },
    {
      id: 9,
      image: "/assets/event9.jpeg",
      title: "Lancement de produit",
      category: "Corporate",
      description: "Événement de lancement pour une marque internationale.",
      badge: "Nouveau"
    },
    {
      id: 10,
      image: "/assets/event10.jpeg",
      title: "Conférence internationale",
      category: "Conférence",
      description: "Événement de lancement pour une marque internationale.",
      badge: "Nouveau"
    },
    {
      id: 11,
      image: "/assets/event11.jpeg",
      title: "Lancement de produit",
      category: "Corporate",
      description: "Événement de lancement pour une marque internationale.",
      badge: "Nouveau"
    }
  ];

  // Variantes d'animation pour les cartes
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
    <section className="realisations">

      {/* Éléments décoratifs */}
      <div className="realisations-shapes">
        <div className="realisations-shape realisations-shape-1"></div>
        <div className="realisations-shape realisations-shape-2"></div>
        <div className="realisations-shape realisations-shape-3"></div>
      </div>

      {/* Conteneur interne pour centrer */}
      <div className="realisations-inner">

        {/* HERO SECTION */}
        <motion.div
          className="realisations-hero"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Nos <span>Réalisations</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Découvrez quelques-uns des événements que nous avons conçus et réalisés 
            pour nos clients, avec passion et créativité.
          </motion.p>
        </motion.div>

        {/* FILTRES (optionnel) */}
        <motion.div 
          className="projects-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button className="filter-btn active">Tous</button>
          <button className="filter-btn">Conférences</button>
          <button className="filter-btn">Salons</button>
          <button className="filter-btn">Soirées</button>
          <button className="filter-btn">Mariages</button>
          <button className="filter-btn">Corporate</button>
        </motion.div>

        {/* GRILLE DE PROJETS */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{ y: -15, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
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

        {/* SECTION CTA */}
        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Vous avez un projet en tête ?</h2>
          <p>Confiez-nous la réalisation de votre prochain événement et laissez-nous créer quelque chose d'unique.</p>
          <a href="/contact" className="cta-btn">Discuter de votre projet</a>
        </motion.div>

      </div> {/* Fin realisations-inner */}

    </section>
  );
}

export default Realisations;