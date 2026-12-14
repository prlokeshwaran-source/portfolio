import '../styles/ProjectCard.css';

function ProjectCard({ number, title, category, variant }) {
  return (
    <a className={`project-card project-card--${variant}`} href="#contact">
      <div className="project-art" aria-hidden="true">
        {variant === 'orbit' ? <div className="orbit-scene"><span className="orbit-ring" /><span className="orbit-planet" /><span className="orbit-moon" /></div> : <div className="type-scene"><span>form<span className="type-dot">.</span></span><i /></div>}
        <span className="project-number">{number}</span><span className="project-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="project-caption"><div><h3>{title}</h3><p>{category}</p></div><span className="project-year">2025</span></div>
    </a>
  );
}

export default ProjectCard;
