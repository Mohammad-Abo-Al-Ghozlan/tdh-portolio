import '../styles/Projects.css';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'swisslifelb.com',
      description: 'Developed swisslifelb.com for a pharmaceutical company, handling both frontend & backend development.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      githubLink: '',
      liveLink: 'https://swisslifelb.com'
    },
    {
      id: 2,
      title: 'atcc-ksa.com',
      description: 'Designed and developed atcc-ksa.com, a corporate website for a Saudi-based construction company (ATCC), delivering a responsive, multilingual, production-ready solution aligned with industry standards.',
      technologies: ['React', 'JavaScript', 'CSS', 'Multilingual'],
      githubLink: '',
      liveLink: 'https://atcc-ksa.com'
    },
    {
      id: 3,
      title: 'ERP & Accounting System',
      description: 'Created an ERP & accounting system for operational efficiency, featuring comprehensive business management capabilities.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Financial APIs'],
      githubLink: '',
      liveLink: ''
    },
    {
      id: 4,
      title: 'School Management System',
      description: 'Designed and deployed a school management system, automating student records and fee collection.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Database'],
      githubLink: '',
      liveLink: ''
    },
    {
      id: 5,
      title: 'Invoice Management System',
      description: 'Built an Invoice Management System for a company in UAE, including invoice management, customer and user management, and an admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Admin Dashboard'],
      githubLink: '',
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
