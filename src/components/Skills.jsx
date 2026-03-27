import '../styles/Skills.css'

export default function Skills() {
  const skills = [
    {
      category: 'Languages',
      items: ['Python', 'Java', 'HTML']
    },
    {
      category: 'Backend',
      items: ['REST APIs', 'Data Processing', 'File Automation']
    },
    {
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'React.js']
    },
    {
      category: 'Tools & Versions',
      items: ['Git', 'VS Code', 'Linux Terminal']
    }
  ]

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Core competencies and technologies</p>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <h3 className="skill-category">{skill.category}</h3>
              <ul className="skill-items">
                {skill.items.map((item, idx) => (
                  <li key={idx} className="skill-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="proficiency-section">
          <h3>Proficiency Levels</h3>
          <div className="proficiency-bar">
            <div className="bar-item">
              <label>Python</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div className="bar-item">
              <label>Java</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div className="bar-item">
              <label>HTML & Web Dev</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
