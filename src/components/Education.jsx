import '../styles/Education.css'

export default function Education() {
  const education = [
    {
      degree: 'BE in Artificial Intelligence & Machine Learning',
      school: 'Engineering Institute',
      period: '2022 - Present',
      details: 'Pursuing specialized degree with focus on AI/ML algorithms, data science, and backend systems.'
    },
    {
      degree: 'Relevant Coursework',
      school: 'Technical Skills',
      period: 'Ongoing',
      details: 'Data Structures, Algorithms, OOP, Web Development, Database Management, Python Programming.'
    }
  ]

  return (
    <section className="education" id="education">
      <div className="container">
        <h2 className="section-title">Education & Certifications</h2>
        <p className="section-subtitle">Academic background and professional development</p>
        
        <div className="education-list">
          {education.map((item, index) => (
            <div key={index} className="education-item">
              <div className="education-timeline">
                <div className="timeline-dot"></div>
                <div className="timeline-line"></div>
              </div>
              <div className="education-content">
                <h3 className="education-degree">{item.degree}</h3>
                <p className="education-school">{item.school}</p>
                <p className="education-period">{item.period}</p>
                <p className="education-details">{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
