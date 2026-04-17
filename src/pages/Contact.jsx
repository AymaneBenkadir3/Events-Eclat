import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import "../styles/contact.css";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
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
    <main className="contact-premium">
      <section className="contact-hero-premium">
        <div className="contact-container-premium">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-kicker">Contact</span>
            <h1>
              Parlons de votre
              <span> prochain événement</span>
            </h1>
            <p>
              Une idée, un besoin ou un projet à concevoir ? Notre équipe vous
              accompagne pour créer une expérience élégante, fluide et mémorable.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contact-content-section">
        <div className="contact-container-premium">
          <div className="contact-grid-premium">
            {/* FORM */}
            <motion.div
              className="contact-form-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="card-top">
                <span className="mini-badge">Envoyer un message</span>
                <h2>Décrivez-nous votre projet</h2>
                <p>
                  Remplissez ce formulaire et nous reviendrons vers vous rapidement.
                </p>
              </div>

              <form ref={form} onSubmit={sendEmail} className="premium-form">
                <div className="form-group-premium">
                  <input type="text" name="name" placeholder=" " required />
                  <label>Nom complet</label>
                </div>

                <div className="form-group-premium">
                  <input type="email" name="email" placeholder=" " required />
                  <label>Email</label>
                </div>

                <div className="form-group-premium">
                  <textarea name="message" placeholder=" " required></textarea>
                  <label>Message</label>
                </div>

                <button type="submit" className="submit-btn-premium">
                  Envoyer le message
                  <span>→</span>
                </button>
              </form>
            </motion.div>

            {/* INFO */}
            <motion.div
              className="contact-info-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="card-top">
                <span className="mini-badge">Coordonnées</span>
                <h2>Restons en contact</h2>
                <p>
                  Retrouvez toutes nos informations pour nous joindre facilement.
                </p>
              </div>

              <div className="info-list-premium">
                <div className="info-item-premium">
                  <div className="info-icon-premium">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="info-content-premium">
                    <h3>Adresse</h3>
                    <p>MAGASIN N 4 RESIDENCE AL AMINE IMM 17 LAAYAYDA, Salé</p>
                  </div>
                </div>

                <div className="info-item-premium">
                  <div className="info-icon-premium">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="info-content-premium">
                    <h3>Email</h3>
                    <a href="mailto:bzeventservicessarlau@gmail.com">
                      bzeventservicessarlau@gmail.com
                    </a>
                  </div>
                </div>

                <div className="info-item-premium">
                  <div className="info-icon-premium">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div className="info-content-premium">
                    <h3>Téléphone</h3>
                    <a href="tel:+212661404911">+212 661 404 911</a>
                  </div>
                </div>

                <div className="info-item-premium">
                  <div className="info-icon-premium">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="info-content-premium">
                    <h3>Horaires</h3>
                    <p>Lun - Sam : 9h00 - 19h00</p>
                  </div>
                </div>
              </div>

              <div className="contact-map-premium">
                <iframe
                  title="map"
                  src="https://maps.google.com/maps?q=Sale%20Morocco&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;