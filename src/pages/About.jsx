import { motion } from "framer-motion";
import "../styles/about.css";

function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const teamMembers = [
    {
      name: "Redouane",
      role: "Event Manager",
      desc: "Expert en pilotage d’événements prestigieux, avec une exigence forte sur l’expérience client et le détail.",
      image: "/assets/team1.jpg",
    },
    {
      name: "Fatima",
      role: "Creative Designer",
      desc: "Elle imagine des univers visuels élégants et transforme chaque concept en moment marquant et mémorable.",
      image: "/assets/team1.jpg",
    },
    {
      name: "Yassine",
      role: "Logistics Manager",
      desc: "Il assure une coordination irréprochable pour offrir une expérience fluide, raffinée et sans imprévus.",
      image: "/assets/team1.jpg",
    },
  ];

  const stats = [
    { value: "250+", label: "Événements réalisés" },
    { value: "150+", label: "Clients satisfaits" },
    { value: "10+", label: "Années d’expertise" },
  ];

  return (
    <section className="about-premium">
      {/* Decorative background */}
      <div className="about-noise"></div>
      <div className="about-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="about-inner">
        {/* HERO */}
        <motion.div
          className="about-hero-premium"
          initial={{ opacity: 0, scale: 0.96, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            ✦ Maison événementielle premium
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
          >
            Nous créons des <span className="highlight">expériences</span>
            <br />
            qui marquent les esprits
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.65 }}
          >
            Chez Eventastic, nous concevons des événements élégants, immersifs
            et parfaitement orchestrés. Mariages, événements privés, lancements
            de marque et expériences professionnelles : chaque projet devient une
            signature unique.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.65 }}
          >
            <a href="/contact" className="hero-btn hero-btn-primary">
              Nous contacter
            </a>
            <a href="/services" className="hero-btn hero-btn-secondary">
              Découvrir nos services
            </a>
          </motion.div>
        </motion.div>

        {/* STORY */}
        <div className="about-story-grid">
          <motion.div
            className="about-visual-side"
            initial={{ opacity: 0, x: -70, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-image-card">
              <img src="/assets/event4.jpg" alt="Eventastic event" />
              <div className="image-overlay"></div>
            </div>

            <div className="floating-card floating-card-top">
              <span>Depuis 2016</span>
              <strong>Excellence & émotion</strong>
            </div>

            <div className="floating-card floating-card-bottom">
              <span>Signature Eventastic</span>
              <strong>Élégance sur mesure</strong>
            </div>
          </motion.div>

          <motion.div
            className="about-content-side"
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.1 }}
          >
            <p className="section-label">Notre histoire</p>

            <h2>
              Une vision créative portée par
              <span className="highlight"> le sens du détail</span>
            </h2>

            <p>
              Depuis plusieurs années, Eventastic accompagne entreprises et
              particuliers dans l’organisation d’événements haut de gamme.
              Notre mission va au-delà de la simple organisation : nous donnons
              vie à des moments d’exception.
            </p>

            <p>
              Notre approche repose sur l’écoute, la créativité, la précision
              et l’élégance. Chaque détail est pensé pour créer une expérience
              harmonieuse, marquante et sans stress.
            </p>

            <div className="about-stats-premium">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-card-premium"
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* MISSION */}
      <motion.div
        className="mission-premium"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-inner">
          <div className="mission-grid">
            <div className="mission-left">
              <p className="section-label light">Notre mission</p>
              <h2>Créer des instants mémorables avec raffinement et précision</h2>
            </div>

            <div className="mission-right">
              <p>
                Concevoir des événements uniques, créatifs et parfaitement
                orchestrés, en traduisant l’identité, les attentes et les
                ambitions de chaque client dans une expérience haut de gamme.
              </p>
              <div className="mission-signature">✦ ✦ ✦</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* TEAM */}
      <div className="team-premium">
        <div className="about-inner">
          <motion.div
            className="team-header"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Notre équipe</p>
            <h2>
              Des talents passionnés au service de vos
              <span className="highlight"> plus beaux événements</span>
            </h2>
          </motion.div>

          <div className="team-grid-premium">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="team-card-premium"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{ y: -12 }}
              >
                <div className="team-image-wrap">
                  <img src={member.image} alt={member.name} />
                  <div className="team-image-overlay"></div>

                  <div className="team-social">
                    <a href="#" aria-label="LinkedIn">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>

                <div className="team-content">
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                  <p className="desc">{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CLIENTS */}
      <motion.div
        className="clients-premium"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-inner">
          <div className="clients-header">
            <p className="section-label">Ils nous font confiance</p>
            <h2>
              Des marques et partenaires qui partagent notre
              <span className="highlight"> exigence</span>
            </h2>
          </div>

          <div className="clients-grid-premium">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <motion.div
                key={item}
                className="client-item-premium"
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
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