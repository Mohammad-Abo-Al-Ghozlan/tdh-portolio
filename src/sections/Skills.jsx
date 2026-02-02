import '../styles/Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend Skills',
      skills: ['HTML & CSS', 'Component-based development', 'State management with Hooks', 'DOM manipulation']
    },
    {
      category: 'Problem Solving',
      skills: ['Debugging techniques', 'Algorithmic thinking', 'Code optimization', 'Logical reasoning']
    },
    {
      category: 'Professional Skills',
      skills: ['Clean code practices', 'Version control (Git)', 'Collaboration', 'Communication']
    },
    {
      category: 'Tools & Workflow',
      skills: ['VS Code', 'Package managers (npm)', 'Vite build tool', 'Browser DevTools']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="skill-item">✓ {skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="skills-tags" style={{marginTop: '40px'}}>
          {['HTML','CSS','PHP','XML','Bootstrap','Tailwind','JavaScript','TypeScript','Dart','Java','C','C#','C++','Prolog','Python','ReactJS','Laravel','Angular','.Net','Flutter','WordPress','MySQL','Firebase','Git','Docker','Postman'].map((tag, i) => (
            <span key={i} className="tag" style={{display: 'inline-block', margin: '6px 6px 0 0', padding: '8px 12px', background: '#f1f5f9', borderRadius: '20px'}}>{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
