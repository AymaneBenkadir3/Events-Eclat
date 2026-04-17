import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Hero.css";

// 👉 Tes images + textes
const slides = [
  {
    image: "/assets/event1.jpg",
    title: "Cérémonie d’ouverture",
    desc: "Organisation professionnelle d'événements culturels"
  },
  {
    image: "/assets/event2.jpg",
    title: "Mariages de rêve",
    desc: "Nous créons des moments inoubliables"
  },
  {
    image: "/assets/event3.jpg",
    title: "Événements d’entreprise",
    desc: "Solutions événementielles sur mesure"
  }
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  // changement auto toutes les 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="hero-slide"
          style={{ backgroundImage: `url(${slides[index].image})` }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-overlay" />

          <motion.div
            className="hero-content"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h1>{slides[index].title}</h1>
            <p>{slides[index].desc}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

    </section>
  );
};

export default Hero;
