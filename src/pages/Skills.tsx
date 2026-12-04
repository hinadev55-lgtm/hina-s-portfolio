import { useState } from 'react'

const skillCategories: Record<string, { name: string; level?: number; icon: string; focus: string }[]> = {
  'MERN Stack': [
    { name: 'React', level: 98, icon: '⚛️', focus: 'Hooks, Redux, Context API' },
    { name: 'Node.js', level: 92, icon: '🟢', focus: 'Express, REST APIs, Auth' },
    { name: 'MongoDB', level: 95, icon: '🍃', focus: 'Aggregation, Mongoose' },
    { name: 'Express.js', level: 96, icon: '⚡', focus: 'Middleware, Routing, JWT' },
    { name: 'Next.js', level: 90, icon: '▲', focus: 'SSR, SSG, App Router' },
    { name: 'TypeScript', level: 98, icon: '🔷', focus: 'Types, Interfaces, Generics' },
    { name: 'Redux', level: 99, icon: '🔄', focus: 'Toolkit, Thunk, Selectors' },
    { name: 'Tailwind CSS', level: 100, icon: '🎨', focus: 'Responsive, Utility-first' },
  ],
  'C++ & Core CS': [
    { name: 'C++', level: 100, icon: '⚙️', focus: 'OOP, Templates, STL' },
    { name: 'Data Structures', level: 99, icon: '📊', focus: 'Arrays, Trees, Graphs, Heaps' },
    { name: 'Algorithms', level: 100, icon: '🔍', focus: 'Sorting, Dynamic Programming' },
    { name: 'OOP Design', level: 99, icon: '🧩', focus: 'Patterns, SOLID, Clean Code' },
    { name: 'Problem Solving', level: 100, icon: '🧠', focus: 'Competitive Programming' },
  ],
  'AI Systems & Automation': [
    { name: 'AI Workflow Design', icon: '◇', focus: 'Multi-step workflows, routing, and approval steps' },
    { name: 'LLM Integration', icon: '◇', focus: 'Prompt design, structured outputs, and model APIs' },
    { name: 'API & Webhook Automation', icon: '◇', focus: 'Event triggers, service integrations, and data mapping' },
    { name: 'Automation Reliability', icon: '◇', focus: 'Retries, error handling, and workflow monitoring' },
  ],
  'Tools & Dev': [
    { name: 'Git & GitHub', level: 97, icon: '🔀', focus: 'Branching, PRs, CI/CD' },
    { name: 'VS Code', level: 100, icon: '📝', focus: 'Extensions, Debugging' },
    { name: 'Postman', level: 95, icon: '🧪', focus: 'API Testing, Collections' },
    { name: 'Microsoft Office', level: 100, icon: '📋', focus: 'Word, Excel, PowerPoint' },
    { name: 'Figma (basic)', level: 100, icon: '🎭', focus: 'UI wireframing, handoff' },
  ],
}

const categories = Object.entries(skillCategories)
const slides = [...categories, categories[0]]

export default function Skills() {
  const [paused, setPaused] = useState(false)

  return (
    <div>
      <header className="contact-header scroll-reveal">
        <h2 id="skills-title">Skills &amp; Proficiency</h2>
        <p>Full-stack development, AI systems and automation, and computer science.</p>
      </header>
      <div className="portfolio-shell skills-carousel">
        <button type="button" className="portfolio-button secondary-button skills-pause"
          aria-controls="skills-track" onClick={() => setPaused(!paused)}>
          {paused ? 'Resume skills slideshow' : 'Pause skills slideshow'}
        </button>
        <div className="skills-viewport">
          <div id="skills-track" className="skills-track" data-paused={paused}>
            {slides.map(([category, skills], index) => {
              const duplicate = index === categories.length
              return (
                <section key={index} className="skills-slide" data-duplicate={duplicate} aria-hidden={duplicate || undefined}>
                  <h3>{category}</h3>
                  <ul className="skills-grid">
                    {skills.map(({ name, icon, focus, level }) => (
                      <li className="skills-tile" key={name}>
                        <div className="skills-tile-details">
                          <span aria-hidden="true">{icon}</span>
                          <div><strong>{name}</strong><p>{focus}</p></div>
                          {level !== undefined && <small>{level}%</small>}
                        </div>
                        {level !== undefined && (
                          <div className="skills-meter" aria-hidden="true">
                            <span style={{ width: level + '%' }} />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
