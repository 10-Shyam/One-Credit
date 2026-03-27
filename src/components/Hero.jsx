import '../styles/Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="hero-title">Shyam L K</h1>
        <p className="hero-subtitle">Backend Engineer & AI/ML Enthusiast</p>
        <p className="hero-description">
          Passionate about building scalable systems, solving complex problems with Python and Java, 
          and creating beautiful web experiences with modern web technologies.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="hero-image">
        <div className="animated-box"></div>
      </div>
    </section>
  )
}
