import serviceDeskLanding from './service-desk-landing.jpg'
import projectManagementLanding from './smart-project-management-landing.jpg'
import northStarLanding from './northstar-ai-landing.jpg'
import appointmentLanding from './online-appointment-landing.jpg'

const projects = [
  {
    title: 'Service Desk',
    url: 'https://service-desk-jet.vercel.app',
    screenshot: serviceDeskLanding,
    description: 'Support platform with separate sign-in roles for customers, support agents, and administrators.',
  },
  {
    title: 'Smart Project Management System',
    url: 'https://smart-project-management-system-fawn.vercel.app/',
    screenshot: projectManagementLanding,
    description: 'AI-assisted project management with team boards and real-time analytics.',
  },
  {
    title: 'North Star AI',
    url: 'https://northstar-ai.vercel.app/',
    screenshot: northStarLanding,
    description: 'Turns personal goals into daily habits with AI.',
  },
  {
    title: 'Online Appointment System',
    url: 'https://online-appointment-system-neon.vercel.app/',
    screenshot: appointmentLanding,
    description: 'Live queue monitoring and AI-powered wait-time estimates for hospitals and clinics.',
  },
]

export default function Projects() {
  return (
    <div className="portfolio-shell projects-section">
      <h2 id="projects-title" className="scroll-reveal">Projects</h2>
      <div className="project-grid">
        {projects.map(({ title, url, screenshot, description }) => (
          <article key={url} className="project-card scroll-reveal">
            <a href={url} target="_blank" rel="noopener noreferrer"
              aria-label={'Open the live ' + title + ' website in a new tab'}>
              <img src={screenshot} alt={title + ' landing page'} width={1440} height={900} loading="lazy" />
              <div className="project-card-copy">
                <h3>{title}</h3>
                <p>{description}</p>
                <span>Open live site</span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
