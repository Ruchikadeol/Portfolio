import ProjectItem from "./ProjectItem"
import {PROJECTS} from "./projectsData"

interface ProjectListProps { queryParams: { category ?: string } }

export default function ProjectList({queryParams}: ProjectListProps) {
  const currentCategory = queryParams?.category ?? ""

  let filteredProjects = []
  if(currentCategory === "all" || currentCategory === ""){
    filteredProjects = PROJECTS
  } else {
    filteredProjects = PROJECTS.filter(({category}) => category.toLowerCase() === currentCategory.toLowerCase())
  }

  return (
    <ul className="project-list">
      {filteredProjects.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </ul>
  );
}
