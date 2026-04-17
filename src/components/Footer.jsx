import { motion } from "framer-motion";
import "../styles/footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer-premium">
      <div className="footer-glow footer-glow-1"></div>
      <div className="footer-glow footer-glow-2"></div>

      <div className="footer-container-premium">
        {/* BRAND */}
        <motion.div
          className="footer-brand-premium"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-logo-row">
            <span className="footer-logo-mark">BZ</span>
            <h2 className="footer-logo-text">
              Event<span>Services</span>
            </h2>
          </div>

          <p className="footer-brand-text">
            Nous concevons des événements élégants, immersifs et parfaitement
            orchestrés pour transformer chaque occasion en souvenir mémorable.
          </p>

          <div className="footer-socials-premium">
            <a
              href="https://www.instagram.com/ste_bz_event_services?igsh=NTNnNnRzYWc3OWY1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>

            <a
              href="https://www.facebook.com/share/1GNdLcyHGF/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>

            <a
              href="https://wa.me/212661404911"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </motion.div>

        {/* SERVICES */}
        <motion.div
          className="footer-column-premium"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h3>Services</h3>
          <ul>
            <li><Link to="/services/entreprise">Événements d'entreprise</Link></li>
            <li><Link to="/services/anniversaires">Anniversaires et fêtes privées</Link></li>
            <li><Link to="/services/culturels">Événements culturels</Link></li>
            <li><Link to="/services/logistique">Coordination logistique</Link></li>
            <li><Link to="/services/religieux">Événements religieux</Link></li>
          </ul>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          className="footer-column-premium"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Nos Services</Link></li>
            <li><Link to="/about">À propos</Link></li>
            <li><Link to="/contact">Contactez-nous</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </motion.div>

        {/* CONTACT */}
        <motion.div
          className="footer-column-premium footer-contact-premium"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3>Contact</h3>

          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>
                Salé Laayayda <br />
                Magasin N 4 Résidence Al Amine Imm 17
              </span>
            </div>

            <div className="footer-contact-item">
              <i className="fas fa-envelope"></i>
              <a href="mailto:bzeventservicessarlau@gmail.com">
                bzeventservicessarlau@gmail.com
              </a>
            </div>

            <div className="footer-contact-item">
              <i className="fas fa-phone-alt"></i>
              <a href="tel:+212661404911">+212 6 61 40 49 11</a>
            </div>

            <div className="footer-contact-item">
              <i className="fas fa-clock"></i>
              <span>Lun - Sam : 9h00 - 19h00</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom-premium">
        <div className="footer-bottom-inner">
          <p className="footer-copy">
            © 2026 BZ EventServices — Tous droits réservés
          </p>

          <div className="footer-legal-premium">
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/politique-confidentialite">Politique de confidentialité</Link>
            <Link to="/cgv">CGV</Link>
          </div>

          <div className="footer-lang-premium">
            <i className="fas fa-globe"></i>
            <span>FR</span>
          </div>
        </div>
      </div>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/212661404911"
        className="whatsapp-btn-premium"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </footer>
  );
};

export default Footer;