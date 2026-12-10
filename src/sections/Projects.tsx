import projects from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected Projects</h2>
      <div className="projects-grid">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}