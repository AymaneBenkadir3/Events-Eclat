import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import "../styles/contact.css";

function Contact() {
  const form = useRef();

  // envoyer email
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // emailjs
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        alert("Message envoyé ✅");
        e.target.reset();
      })
      .catch(() => {
        alert("Erreur ❌");
      });
  };

  return (
    <section className="contact">
      
      {/* Éléments décoratifs */}
      <div className="contact-shapes">
        <div className="contact-shape contact-shape-1"></div>
        <div className="contact-shape contact-shape-2"></div>
      </div>

      {/* Conteneur interne */}
      <div className="contact-inner">

        {/* En-tête */}
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Contact</h1>
          <p>Discutons de votre prochain événement</p>
        </motion.div>

        {/* Conteneur principal */}
        <div className="contact-container">

          {/* Formulaire */}
          <motion.div
            className="contact-form"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Envoyez-nous un message</h2>
            <form ref={form} onSubmit={sendEmail}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name" 
                  placeholder=" " 
                  required 
                />
                <label>Nom complet</label>
              </div>
              
              <div className="form-group">
                <input 
                  type="email" 
                  name="email" 
                  placeholder=" " 
                  required 
                />
                <label>Email</label>
              </div>
              
              <div className="form-group">
                <textarea 
                  name="message" 
                  placeholder=" " 
                  required 
                ></textarea>
                <label>Message</label>
              </div>
              
              <button type="submit" className="submit-btn">
                Envoyer
                <span className="btn-icon">→</span>
              </button>
            </form>
          </motion.div>

          {/* Informations */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2>Nos coordonnées</h2>
            
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <h3>Adresse</h3>
                  <p>MAGASIN N 4 RESIDENCE AL AMINE IMM 17 LAAYAYDA, Sale</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📧</div>
                <div className="info-content">
                  <h3>Email</h3>
                  <a href="mailto:bzeventservicessarlau@gmail.com">bzeventservicessarlau@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📞</div>
                <div className="info-content">
                  <h3>Téléphone</h3>
                  <a href="tel:+212661404911">+212 661 404 911</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">⏰</div>
                <div className="info-content">
                  <h3>Horaires</h3>
                  <p>Lun - Sam : 9h00 - 19h00</p>
                </div>
              </div>
            </div>

            {/* Carte */}
            <div className="contact-map">
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=marrakech&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;