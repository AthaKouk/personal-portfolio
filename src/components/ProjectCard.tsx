interface Project {
  image: string
  title: string
  description: string
  technologies: string[]
  demo: string
  github: string
}

interface ProjectCardProps { project: Project }

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
          onError={e => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextElementSibling?.classList.add("visible");
          }} />) : null}
      <div className={`project-image-placeholder ${!project.image ? "visible" : ""}`} />
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-stack">{project.technologies.map(tech => (<span key={tech}>{tech}</span>))}</div>
        <div className="project-links">
          <a href={project.demo}>Live Demo ↗</a>
          <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </article>
  )
}