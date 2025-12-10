import Image from "next/image";
import { IoEyeOutline, IoCodeSlashOutline } from "react-icons/io5"
import { FaGithub } from "react-icons/fa";

export default function ProjectItem({ project }) {
  const { title, category, image, github, live, description, technologies } = project;

  return (
    <li className={`project-item active`}>
      <figure className="project-img">
        <div className="project-item-icon-box">
          {live && <a href={live} target="_blank" rel="noopener noreferrer" className="mr-2">
            <IoEyeOutline />
          </a>}
          {github && <a href={github} target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>}
        </div>
        <Image src={image} alt={title} fetchPriority="auto" height={200} width={200}/>
      </figure>
      <h3 className="project-title">{title}</h3>
      <p className="project-category">{category}</p>
      {description && <p className="project-description text-gray-400 text-sm mt-2">{description}</p>}
      {technologies && <p className="project-technologies text-gray-500 text-xs mt-1">Tech: {technologies}</p>}
    </li>
  );
}
