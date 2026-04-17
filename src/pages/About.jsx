import { motion } from "framer-motion";
import "../styles/about.css";

function About() {
  // Variantes d'animation pour les cartes
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1]
      }
    })
  };

  return (
    <section className="about">

      {/* Éléments décoratifs */}
      <div className="about-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Conteneur interne pour centrer le contenu */}
      <div className="about-inner">

        {/* HERO */}
        <motion.div
          className="about-hero"
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            À propos de <span className="highlight">Eventastic</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Nous transformons vos événements en expériences uniques et mémorables.
            Mariages, événements professionnels, festivals ou célébrations privées,
            notre équipe crée des moments magiques.
          </motion.p>
        </motion.div>

        {/* STORY */}
        <div className="about-container">
          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -80, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="about-image">
              <img src="/assets/event4.jpg" alt="Eventastic event" />
              <div className="image-overlay"></div>
            </div>
            <div className="image-badge">
              <span>✨ Depuis 2016</span>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Notre <span className="highlight">Histoire</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Depuis plusieurs années, Eventastic accompagne entreprises et
              particuliers dans l'organisation d'événements haut de gamme.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Notre objectif est simple : offrir une expérience exceptionnelle,
              parfaitement organisée et sans stress.
            </motion.p>

            {/* STATS */}
            <div className="about-stats">
              <motion.div 
                className="stat-card"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3>250+</h3>
                <p>Événements réalisés</p>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3>150+</h3>
                <p>Clients satisfaits</p>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3>10+</h3>
                <p>Années d'expérience</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

      </div> {/* Fin about-inner */}

      {/* MISSION - pleine largeur */}
      <motion.div 
        className="mission"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-inner">
          <div className="mission-content">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Notre Mission
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              "Concevoir des événements uniques, créatifs et parfaitement organisés
              en respectant les besoins de chaque client."
            </motion.p>
            <motion.div 
              className="mission-quote"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              ✦ ✦ ✦
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* TEAM */}
      <div className="team">
        <div className="about-inner">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Notre <span className="highlight">Équipe</span>
          </motion.h2>

          <div className="team-grid">
            {[
              { name: "Redouane", role: "Event Manager", desc: "10 ans d'expertise dans l'événementiel" },
              { name: "Fatima", role: "Creative Designer", desc: "La créativité au service de vos rêves" },
              { name: "Yassine", role: "Logistics Manager", desc: "Tout est sous contrôle, toujours" }
            ].map((member, index) => (
              <motion.div
                key={index}
                className="team-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{ y: -15, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="card-image-wrapper">
                  <img src="/assets/team1.jpg" alt={member.name} />
                  <div className="card-social">
                    <a href="#"><i className="fab fa-linkedin-in"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                  </div>
                </div>
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p className="desc">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CLIENTS - pleine largeur */}
      <motion.div 
        className="clients"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-inner">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ils nous ont <span className="highlight">fait confiance</span>
          </motion.h2>

          <div className="clients-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <motion.div
                key={item}
                className="client-item"
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <img src="/assets/client1.png" alt={`Client ${item}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

    </section>
  );
}

export default About;