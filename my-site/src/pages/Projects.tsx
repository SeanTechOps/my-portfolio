import ProjectCard from "../components/ProjectCard";

function Projects(){
  return (
    <main>
      <h1>Projects</h1>

      <ProjectCard
        title="Cafe Website"
        description="A responsive website showcasing a local cafe's menu, store hours, and contact details."
        tech="React, Tailwind CSS"
      />
      <ProjectCard
        title="Online Food Ordering App"
        description="A simple ordering system where customers can browse items and add them to a cart."
        tech="React, Tailwind CSS, Mobile"
      />
      <ProjectCard
        title="Personal Portfolio Website"
        description="A clean web portfolio displaying my profile, skills, and beginner web projects."
        tech="React, Tailwind CSS"
      />
    </main>
  );
}

export default Projects;