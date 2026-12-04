import bankfloLanding from './bankflo-landing.jpg'
import projectManagementLanding from './smart-project-management-landing.jpg'
import northStarLanding from './northstar-ai-landing.jpg'
import appointmentLanding from './online-appointment-landing.jpg'

const projects = [
  {
    title: 'BankFlow',
    url: 'https://bankflo.vercel.app/',
    screenshot: bankfloLanding,
    description: 'Bank branch queue management for appointments, walk-ins, and customer updates.',
  },
  {
    title: 'Smart Project Management System',
    url: 'https://smart-project-management-system-fawn.vercel.app/',
    screenshot: projectManagementLanding,
    description: 'AI-assisted project management with team boards and real-time analytics.',
  },
  {
    title: 'North Star AI',
    url: 'https://northstar-ai-chi.vercel.app/',
    screenshot: northStarLanding,
    description: 'Workspace for AI teams, task handoffs, and human approvals.',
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
