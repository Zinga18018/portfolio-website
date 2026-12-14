'use client'

import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { aiEngineeringProjects, projects } from '@/lib/data'
import { useReveal } from '@/lib/useReveal'

export default function Projects() {
  const ref = useReveal()
  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <div ref={ref} className="reveal section-intro">
          <p className="eyebrow">Featured projects</p>
          <h2>Selected projects.</h2>
          <p>Explore the code, results, and demos behind {projects.length} recent projects.</p>
          <a className="repo-jump" href="#github-projects">Browse the repository archive <FiArrowUpRight /></a>
        </div>
        <section aria-labelledby="ai-engineering-title">
          <h3 id="ai-engineering-title">AI Engineering</h3>
          <div className="project-ledger">
            {aiEngineeringProjects.map(project => (
              <article key={project.number} className="project-row">
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <strong>{project.outcome}</strong>
                  <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                </div>
                <div className="project-links">
                  <a href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel} <FiArrowUpRight /></a>
                  <a href={project.github} target="_blank" rel="noreferrer"><FiGithub /> Source</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <div className="project-ledger">
          {projects.map((project) => (
            <article key={project.number} id={`project-${project.number}`} className="project-row">
              <span className="project-number">{project.number}</span>
              <div className="project-main">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <strong>{project.outcome}</strong>
                {project.videoSrc && (
                  <figure className="project-video">
                    <video controls playsInline preload="metadata" poster={project.videoPoster} aria-label={`${project.title} 68-second case study`}>
                      <source src={project.videoSrc} type="video/mp4" />
                      Your browser does not support embedded video.
                    </video>
                    <figcaption>68-second case study: a new captioned edit of the existing Notepad recording, documented as local Ollama. The recorded wait is preserved; the continuous original is linked alongside.</figcaption>
                  </figure>
                )}
                <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
              <div className="project-links">
                <a href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel ?? 'Live demo'} <FiArrowUpRight /></a>
                {project.github && <a href={project.github} target="_blank" rel="noreferrer"><FiGithub /> Source</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
