import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/Hero.css";

const slides = [
  {
    image: "/assets/event1.jpg",
    label: "Événementiel culturel",
    title: "Cérémonies d’ouverture pensées comme de véritables expériences",
    desc: "Nous concevons des événements culturels élégants, immersifs et parfaitement orchestrés pour laisser une impression forte dès le premier instant."
  },
  {
    image: "/assets/event2.jpg",
    label: "Mariages haut de gamme",
    title: "Des mariages raffinés qui transforment vos rêves en souvenirs",
    desc: "Chaque détail est imaginé avec soin pour créer une célébration romantique, fluide et visuellement inoubliable."
  },
  {
    image: "/assets/event3.jpg",
    label: "Événements corporate",
    title: "Des expériences d’entreprise qui valorisent votre image de marque",
    desc: "Lancements, galas, conférences ou soirées exclusives : nous donnons à votre événement une dimension premium et mémorable."
  }
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-premium">
      <div className="hero-bg-grid"></div>
      <div className="hero-floating-orb hero-orb-1"></div>
      <div className="hero-floating-orb hero-orb-2"></div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="hero-slide-premium"
          style={{ backgroundImage: `url(${slides[index].image})` }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-overlay-premium"></div>
          <div className="hero-overlay-glow"></div>
          <div className="hero-overlay-shine"></div>

          <div className="hero-inner">
            <motion.div
              className="hero-content-premium"
              initial={{ y: 45, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.22, duration: 0.85 }}
            >
              <span className="hero-kicker">{slides[index].label}</span>

              <h1>{slides[index].title}</h1>

              <p>{slides[index].desc}</p>

              <div className="hero-actions">
                <Link to="/contact" className="hero-btn hero-btn-gold">
                  Demander un devis
                </Link>
                <Link to="/realisation" className="hero-btn hero-btn-glass">
                  Voir nos réalisations
                </Link>
              </div>

              {/* <div className="hero-metrics">
                <div className="metric-item">
                  <strong>250+</strong>
                  <span>Événements réalisés</span>
                </div>
                <div className="metric-item">
                  <strong>150+</strong>
                  <span>Clients satisfaits</span>
                </div>
                <div className="metric-item">
                  <strong>10+</strong>
                  <span>Années d’expérience</span>
                </div>
              </div>*/}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="hero-indicators">
        {slides.map((slide, i) => (
          <button
            key={i}
            className={`hero-dot ${index === i ? "active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Aller au slide ${i + 1}: ${slide.label}`}
          />
        ))}
      </div>

      <div className="hero-scroll-badge">
        <span></span>
        Explorer
      </div>
    </section>
  );
};

export default Hero;