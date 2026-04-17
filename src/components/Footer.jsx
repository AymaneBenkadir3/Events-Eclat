import { color, motion } from "framer-motion";
import "../styles/footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT - BRAND */}
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="logo">BZ EventServices</h2>
          <p>Là où les instants deviennent magiques</p>

          {/* SOCIAL MEDIA ICONS - AJOUTÉS ICI */}
          <div className="socials">
            <a
              href="https://www.instagram.com/ste_bz_event_services?igsh=NTNnNnRzYWc3OWY1"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link instagram"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com/share/1GNdLcyHGF/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link facebook"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>

          </div>
        </motion.div>

        {/* SERVICES */}
        <motion.div
          className="footer-links"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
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
          className="footer-links"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Nos Services</Link></li>
            <li><Link to="/about">À propos</Link></li>
            <li><Link to="/contact">Contactez Nous</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </motion.div>

        {/* CONTACT */}
        <motion.div
          className="footer-links"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3>Contact</h3>

          <div className="contact-info">
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span style={{ color: 'black' }}>
              Sale LAAYAYDA <br />
               MAGASIN N 4 RESIDENCE AL AMINE IMM 17 
               
              </span>
            </div>

            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <a href="mailto:bzeventservicessarlau@gmail.com" style={{ color: 'black' }}>bzeventservicessarlau@gmail.com</a>
            </div>

            <div className="contact-item">
              <i className="fas fa-phone-alt"></i>
              <a href="tel:+212661404911" style={{ color: 'black' }}>+212 6 61 40 49 11</a>
            </div>

            <div className="contact-item">
              <i className="fas fa-clock"></i>
              <span style={{ color: 'black' }}>Lun-Sam: 9h00 - 19h00</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <div className="footer-copyright">
          <i className="far fa-copyright"></i> 2026 BZ EventServices — Tous droits réservés
        </div>

        <div className="footer-legal">
          <Link to="/mentions-legales">
            <i className="fas fa-gavel"></i> Mentions légales
          </Link>
          <Link to="/politique-confidentialite">
            <i className="fas fa-lock"></i> Politique de confidentialité
          </Link>
          <Link to="/cgv">
            <i className="fas fa-file-contract"></i> CGV
          </Link>
        </div>

        <div className="footer-lang">
          <i className="fas fa-globe"></i>
          <span>FR</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/212661404911"
        className="whatsapp-btn"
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