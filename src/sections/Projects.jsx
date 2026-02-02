import '../styles/Projects.css';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Momento Occasions',
      description: 'E-commerce/event site built for a client to manage occasions and products. Frontend-focused with clean product pages and cart flows.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      githubLink: 'https://github.com/yourusername/momento-occasions',
      liveLink: ''
    },
    {
      id: 2,
      title: 'AFKAR AL-TATWEER',
      description: 'Corporate website built for a Saudi client (AFKAR AL-TATWEER). Focus on performance and accessibility.',
      technologies: ['React', 'JavaScript', 'CSS'],
      githubLink: 'https://github.com/yourusername/afkar-al-tatweer',
      liveLink: ''
    },
    {
      id: 3,
      title: 'CallYourBeauty (Freelance)',
      description: 'Online booking platform for beauty services. Implemented service listings and booking flows.',
      technologies: ['React', 'CSS', 'API'],
      githubLink: 'https://github.com/yourusername/callyourbeauty',
      liveLink: ''
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'Interactive weather app that displays real-time weather data from public APIs.',
      technologies: ['React', 'API', 'JavaScript'],
      githubLink: 'https://github.com/yourusername/weather-app',
      liveLink: ''
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              githubLink={project.githubLink}
              liveLink={project.liveLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
