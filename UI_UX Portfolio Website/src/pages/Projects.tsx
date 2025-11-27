import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <div className="min-h-screen">
      {/* Projects Section */}
      <section className="bg-neutral-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4">Featured Projects</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              A selection of case studies showcasing my design process, from research and ideation
              to final implementation and impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                summary={project.summary}
                role={project.role}
                year={project.year}
                thumbnail={project.thumbnail}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
