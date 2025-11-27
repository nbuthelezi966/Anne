import { Download, ArrowRight, Sparkles, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ProjectCard } from '../components/ProjectCard';
import { projects, tools } from '../data/projects';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

export default function Home() {
  const handleDownloadCV = () => {
    // Placeholder for CV download
    alert('CV download would start here. Replace with actual CV file.');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Available for new opportunities</span>
            </div>
            <h1 className="mb-6">
              Crafting digital experiences that people love
            </h1>
            <p className="text-lg text-neutral-600 mb-8">
              I'm Prudence Anne Buthelezi, a UI\UX designer passionate about solving complex problems through
              human-centered design and creating accessible, delightful experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to="/projects">
                  View Projects
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://i.postimg.cc/1tjvBqq6/IMG-20221126-151803-982.jpg"
                alt="Prudence Anne Buthelezi - UI\UX  Designer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-300 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>
      </section>

      {/* Projects Overview */}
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

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}