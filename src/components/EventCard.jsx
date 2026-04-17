import { motion } from "framer-motion";
import "../styles/eventcard.css";

function EventCard({ image, title, category, description, badge }) {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />
      
      {/* Badge optionnel */}
      {badge && (
        <div className="project-badge">{badge}</div>
      )}
      
      {/* Overlay au hover */}
      <div className="project-overlay">
        <span className="project-category">{category}</span>
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        
      </div>
    </div>
  );
}

export default EventCard;