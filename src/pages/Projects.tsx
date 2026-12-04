import serviceDeskLanding from './service-desk-landing.jpg'

export default function Projects() {
  return (
    <div className="portfolio-shell projects-section">
      <h2 id="projects-title" className="scroll-reveal">Projects</h2>
      <article className="project-card scroll-reveal">
        <a href="https://service-desk-jet.vercel.app" target="_blank" rel="noopener noreferrer"
          aria-label="Open the live Service Desk website in a new tab">
          <img src={serviceDeskLanding} alt="Service Desk sign-in landing page" width={1440} height={900} loading="lazy" />
          <div className="project-card-copy">
            <h3>Service Desk</h3>
            <p>Support platform with separate sign-in roles for customers, support agents, and administrators.</p>
            <span>Open live site</span>
          </div>
        </a>
      </article>
    </div>
  )
}
