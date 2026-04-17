import "../styles/eventcard.css";

function EventCard({ image, title, category, description, badge }) {
  return (
    <article className="event-card-premium">
      <div className="event-card-media">
        <img src={image} alt={title} className="event-card-image" />

        <div className="event-card-gradient"></div>

        {badge && <div className="event-card-badge">{badge}</div>}
      </div>

      <div className="event-card-overlay">
        <div className="event-card-content">
          <span className="event-card-category">{category}</span>
          <h3 className="event-card-title">{title}</h3>
          <p className="event-card-description">{description}</p>

          <div className="event-card-footer">
            <span className="event-card-link">Voir le projet</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default EventCard;