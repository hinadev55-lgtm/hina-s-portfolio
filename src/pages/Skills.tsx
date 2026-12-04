import { useEffect, useRef, useState } from 'react'
import cursorLogo from '../assets/skill-icons/cursor.svg'
import antigravityLogo from '../assets/skill-icons/antigravity.svg'
import lovableLogo from '../assets/skill-icons/lovable.svg'
import boltLogo from '../assets/skill-icons/bolt.svg'
import codexLogo from '../assets/skill-icons/codex.svg'
import claudeLogo from '../assets/skill-icons/claude.svg'
import anthropicLogo from '../assets/skill-icons/anthropic.svg'
import openaiLogo from '../assets/skill-icons/openai.svg'

const skillCategories: Record<string, { name: string; level?: number; icon: string; logo?: string; focus: string }[]> = {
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
    { name: 'Cursor', level: 100, icon: '', logo: cursorLogo, focus: 'AI-assisted code editing' },
    { name: 'Google Antigravity', level: 100, icon: '', logo: antigravityLogo, focus: 'Agent-assisted development' },
    { name: 'Lovable', level: 100, icon: '', logo: lovableLogo, focus: 'AI web app prototyping' },
    { name: 'Bolt AI', level: 100, icon: '', logo: boltLogo, focus: 'Browser-based app development' },
    { name: 'Codex', level: 100, icon: '', logo: codexLogo, focus: 'Coding agent workflows' },
    { name: 'Claude', level: 100, icon: '', logo: claudeLogo, focus: 'AI-assisted coding and analysis' },
    { name: 'Anthropic', level: 100, icon: '', logo: anthropicLogo, focus: 'Claude tooling and APIs' },
    { name: 'OpenAI', level: 100, icon: '', logo: openaiLogo, focus: 'AI tooling and APIs' },
    { name: 'Git & GitHub', level: 97, icon: '🔀', focus: 'Branching, PRs, CI/CD' },
    { name: 'VS Code', level: 100, icon: '📝', focus: 'Extensions, Debugging' },
    { name: 'Postman', level: 95, icon: '🧪', focus: 'API Testing, Collections' },
    { name: 'Microsoft Office', level: 100, icon: '📋', focus: 'Word, Excel, PowerPoint' },
    { name: 'Figma (basic)', level: 100, icon: '🎭', focus: 'UI wireframing, handoff' },
  ],
}

const categories = Object.entries(skillCategories)
const slides = [...categories, categories[0]]
const slideDurationMs = 4000

export default function Skills() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const slideDuration = slideDurationMs

  useEffect(() => {
    const timer = window.setInterval(() => {
      const time = track.current?.getAnimations()[0]?.currentTime
      if (typeof time === 'number') setActive(Math.floor(time / slideDuration) % categories.length)
    }, 100)
    return () => window.clearInterval(timer)
  }, [])

  function selectCategory(index: number) {
    const animation = track.current?.getAnimations()[0]
    if (animation) animation.currentTime = index * slideDuration
    else document.getElementById('skills-category-' + index)?.scrollIntoView({ block: 'nearest' })
    setActive(index)
  }

  return (
    <div>
      <header className="contact-header scroll-reveal">
        <h2 id="skills-title">Skills &amp; Proficiency</h2>
        <p>Full-stack development, AI systems and automation, and computer science.</p>
      </header>
      <div className="portfolio-shell skills-carousel">
        <div className="skills-category-buttons" aria-label="Skills categories">
          {categories.map(([name], index) => (
            <button key={name} type="button" aria-pressed={active === index}
              aria-controls="skills-track" onClick={() => selectCategory(index)}>
              {name}
            </button>
          ))}
        </div>
        <div className="skills-viewport">
          <div id="skills-track" className="skills-track" ref={track} style={{ animationDuration: slideDurationMs * categories.length + "ms" }}>
            {slides.map(([category, skills], index) => {
              const duplicate = index === categories.length
              return (
                <section key={index} id={duplicate ? undefined : "skills-category-" + index} className="skills-slide" data-duplicate={duplicate} aria-hidden={duplicate || undefined}>
                  <h3>{category}</h3>
                  <ul className="skills-grid">
                    {skills.map(({ name, icon, logo, focus, level }) => (
                      <li className="skills-tile" key={name}>
                        <div className="skills-tile-details">
                          {logo ? <img className="skills-brand-icon" src={logo} alt="" width={28} height={28} /> : <span aria-hidden="true">{icon}</span>}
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
