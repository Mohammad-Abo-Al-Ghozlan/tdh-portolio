import '../styles/HireMe.css';

export default function HireMe() {
  const reasons = [
    {
      title: 'Strong Foundation in Modern Frontend',
      description: 'Solid understanding of HTML, CSS, JavaScript, and React. Able to build scalable and maintainable components.'
    },
    {
      title: 'Quick Learner',
      description: 'Rapidly adapt to new technologies and tools. Actively seek to improve my skills through practice and projects.'
    },
    {
      title: 'Problem-Solving Mindset',
      description: 'Break down complex problems into manageable pieces. Focus on writing efficient and logical solutions.'
    },
    {
      title: 'Code Quality & Best Practices',
      description: 'Write clean, readable code with proper naming conventions. Follow best practices for maintainability.'
    },
    {
      title: 'Reliable & Committed',
      description: 'Dedicated to delivering quality work on time. Take ownership of my projects and continuous improvement.'
    }
  ];

  return (
    <section className="hire-me">
      <div className="hire-container">
        <h2 className="section-title">Why Companies Should Hire Me</h2>
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
