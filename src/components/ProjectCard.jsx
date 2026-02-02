import '../styles/ProjectCard.css';

export default function ProjectCard({ title, description, technologies, githubLink, liveLink }) {
  return (
    <div className="project-card">
      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>
      <div className="technologies">
        {technologies.map((tech, index) => (
          <span key={index} className="tech-badge">{tech}</span>
        ))}
      </div>
      <div className="project-links">
        <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn-github">
          GitHub
        </a>
        {liveLink && (
          <a href={liveLink} target="_blank" rel="noopener noreferrer" className="btn-live">
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
