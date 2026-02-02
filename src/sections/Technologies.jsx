import '../styles/Technologies.css';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Technologies() {
  const { ref, isVisible } = useScrollAnimation();

  const techCategories = [
    {
      category: 'Frontend',
      color: '#10b981',
      technologies: [
        { name: 'React', icon: '⚛️', proficiency: 95 },
        { name: 'HTML5', icon: '🏗️', proficiency: 98 },
        { name: 'CSS3', icon: '🎨', proficiency: 96 },
        { name: 'JavaScript', icon: '📜', proficiency: 94 },
        { name: 'TypeScript', icon: '📘', proficiency: 85 },
        { name: 'Tailwind CSS', icon: '🎯', proficiency: 92 }
      ]
    },
    {
      category: 'State & Performance',
      color: '#3b82f6',
      technologies: [
        { name: 'Redux', icon: '🔄', proficiency: 88 },
        { name: 'React Hooks', icon: '🪝', proficiency: 94 },
        { name: 'Responsive Design', icon: '📱', proficiency: 96 },
        { name: 'Web Performance', icon: '⚡', proficiency: 87 }
      ]
    },
    {
      category: 'Tools & Workflow',
      color: '#f59e0b',
      technologies: [
        { name: 'Vite', icon: '⚡', proficiency: 91 },
        { name: 'Git & GitHub', icon: '🐙', proficiency: 90 },
        { name: 'npm', icon: '📦', proficiency: 93 },
        { name: 'VS Code', icon: '💻', proficiency: 95 }
      ]
    },
    {
      category: 'Backend & Databases',
      color: '#8b5cf6',
      technologies: [
        { name: 'Node.js', icon: '🟢', proficiency: 80 },
        { name: 'REST APIs', icon: '🔗', proficiency: 86 },
        { name: 'Firebase', icon: '🔥', proficiency: 82 },
        { name: 'SQL', icon: '🗄️', proficiency: 78 }
      ]
    }
  ];

  return (
    <section id="technologies" className="technologies">
      <div className="tech-container" ref={ref}>
        {/* Header */}
        <div className={`tech-header ${isVisible ? 'fade-in-down' : ''}`}>
          <div className="header-accent"></div>
          <h2 className="section-title">Technologies & Tools</h2>
          <p className="section-subtitle">Master-level expertise across modern web technologies</p>
          <div className="header-underline"></div>
        </div>

        {/* Categories Grid */}
        <div className={`tech-categories-grid ${isVisible ? 'visible' : ''}`}>
          {techCategories.map((category, catIndex) => (
            <div 
              key={catIndex}
              className="tech-category"
              style={{ 
                '--category-color': category.color,
                animationDelay: isVisible ? `${catIndex * 80}ms` : '0ms'
              }}
            >
              {/* Category Header */}
              <div className="category-header">
                <div className="category-icon-circle" style={{ backgroundColor: category.color }}>
                  {category.category === 'Frontend' && '🎨'}
                  {category.category === 'State & Performance' && '⚙️'}
                  {category.category === 'Tools & Workflow' && '🛠️'}
                  {category.category === 'Backend & Databases' && '🗄️'}
                </div>
                <h3 className="category-name">{category.category}</h3>
              </div>

              {/* Skills List */}
              <div className="skills-list">
                {category.technologies.map((tech, techIndex) => (
                  <div 
                    key={techIndex}
                    className="skill-item"
                    style={{ animationDelay: isVisible ? `${(catIndex * 80) + (techIndex * 40)}ms` : '0ms' }}
                  >
                    <div className="skill-left">
                      <span className="skill-icon">{tech.icon}</span>
                      <span className="skill-name">{tech.name}</span>
                    </div>
                    <div className="skill-right">
                      <div className="proficiency-bar">
                        <div 
                          className="proficiency-fill" 
                          style={{ 
                            width: isVisible ? `${tech.proficiency}%` : '0%',
                            backgroundColor: category.color
                          }}
                        ></div>
                      </div>
                      <span className="proficiency-label">{tech.proficiency}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className={`tech-stats ${isVisible ? 'visible' : ''}`}>
          <div className="stat-card">
            <div className="stat-number">4+</div>
            <div className="stat-label">Major Categories</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">18+</div>
            <div className="stat-label">Technologies</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">90%</div>
            <div className="stat-label">Avg. Proficiency</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">2+</div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}