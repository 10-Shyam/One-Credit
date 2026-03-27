import '../styles/Projects.css'

export default function Projects() {
  const projects = [
    {
      title: 'Web Scraper with Python',
      description: 'A robust web scraping application using BeautifulSoup and requests library for data extraction and processing.',
      tags: ['Python', 'BeautifulSoup', 'Data'],
      link: '#'
    },
    {
      title: 'Student Management System',
      description: 'Console-based system built with Java for managing student records, grades, and enrollment information.',
      tags: ['Java', 'OOP', 'Database'],
      link: '#'
    },
    {
      title: 'Personal Portfolio Website',
      description: 'Responsive portfolio website showcasing projects and skills using modern HTML5 and CSS3 techniques.',
      tags: ['HTML', 'CSS', 'Responsive'],
      link: '#'
    },
    {
      title: 'Python Automation Script',
      description: 'Automation tool for batch file processing, directory organization, and system task scheduling.',
      tags: ['Python', 'Automation', 'Scripts'],
      link: '#'
    }
  ]

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Real-world applications built with modern technologies</p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-icon">→</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
