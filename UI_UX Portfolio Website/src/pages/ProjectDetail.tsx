import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Users, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { projects } from '../data/projects';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">Project Not Found</h2>
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const designThinkingStages = [
    { key: 'empathize', title: 'Empathize', icon: '👥', color: 'bg-blue-100 text-blue-700' },
    { key: 'define', title: 'Define', icon: '🎯', color: 'bg-green-100 text-green-700' },
    { key: 'ideate', title: 'Ideate', icon: '💡', color: 'bg-yellow-100 text-yellow-700' },
    { key: 'prototype', title: 'Prototype', icon: '🛠️', color: 'bg-orange-100 text-orange-700' },
    { key: 'test', title: 'Test', icon: '✅', color: 'bg-purple-100 text-purple-700' },
  ];

  return (
    <div className="min-h-screen">
      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-label="Image lightbox"
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-neutral-300"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            ×
          </button>
          <ImageWithFallback
            src={selectedImage}
            alt="Project screen detail"
            className="max-w-full max-h-[90vh] object-contain"
          />
        </div>
      )}

      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <Button variant="ghost" asChild>
          <Link to="/">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Projects
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-6 flex flex-wrap gap-3">
          <Badge variant="secondary">{project.role}</Badge>
          <Badge variant="outline">{project.year}</Badge>
        </div>
        <h1 className="mb-6">{project.title}</h1>
        <p className="text-xl text-neutral-600 mb-8 max-w-3xl">{project.brief}</p>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-purple-600 mt-1" />
            <div>
              <p className="text-sm text-neutral-500 mb-1">Team Size</p>
              <p>{project.teamSize}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-purple-600 mt-1" />
            <div>
              <p className="text-sm text-neutral-500 mb-1">Timeline</p>
              <p>{project.timeline}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-purple-600 mt-1" />
            <div>
              <p className="text-sm text-neutral-500 mb-1">Year</p>
              <p>{project.year}</p>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-4">
          {project.links.figma && (
            <Button asChild>
              <a href={project.links.figma} target="_blank" rel="noopener noreferrer">
                View Figma Prototype
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>
          )}
          {project.links.live && (
            <Button variant="outline" asChild>
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                View Live Site
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>
          )}
        </div>
      </section>

      <Separator />

      {/* Problem & Solution */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <Card className="p-8 border-l-4 border-l-red-500">
            <h3 className="mb-4 text-red-700">The Problem</h3>
            <p className="text-neutral-700">{project.problem}</p>
          </Card>
          <Card className="p-8 border-l-4 border-l-green-500">
            <h3 className="mb-4 text-green-700">The Solution</h3>
            <p className="text-neutral-700">{project.solution}</p>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Design Thinking Process */}
      <section className="bg-neutral-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="mb-4 text-center">Design Thinking Process</h2>
          <p className="text-lg text-neutral-600 text-center mb-12 max-w-2xl mx-auto">
            Following a human-centered design approach, I worked through five key stages to develop
            and validate the solution.
          </p>

          <div className="space-y-8">
            {designThinkingStages.map((stage, index) => {
              const stageData = project.designThinking[stage.key as keyof typeof project.designThinking];
              return (
                <Card key={stage.key} className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`px-4 py-2 rounded-full ${stage.color} text-2xl`}>
                      {stage.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-neutral-500">Stage {index + 1}</span>
                      </div>
                      <h3 className="mb-3">{stage.title}</h3>
                      <p className="text-neutral-700">{stageData.description}</p>
                    </div>
                  </div>

                  <div className="ml-16">
                    <p className="mb-3 text-sm text-neutral-600">Key Artifacts:</p>
                    <ul className="space-y-2">
                      {stageData.artifacts.map((artifact, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-neutral-700 text-sm">{artifact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <Separator />

      {/* Project Screens */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="mb-4 text-center">Project Screens</h2>
        <p className="text-lg text-neutral-600 text-center mb-12 max-w-2xl mx-auto">
          High-fidelity designs showcasing the final user interface across desktop and mobile
          devices.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.screens.map((screen, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(screen.url)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setSelectedImage(screen.url);
                }
              }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div
                  className={`${
                    screen.type === 'mobile' ? 'aspect-[9/16]' : 'aspect-video'
                  } bg-neutral-100 overflow-hidden`}
                >
                  <ImageWithFallback
                    src={screen.url}
                    alt={screen.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-600">{screen.alt}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {screen.type}
                  </Badge>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Impact & Takeaways */}
      <section className="bg-purple-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="mb-4 text-center">Impact & Takeaways</h2>
          <p className="text-lg text-neutral-600 text-center mb-12 max-w-2xl mx-auto">
            Measuring success through both quantitative metrics and qualitative user feedback.
          </p>

          {project.impact.metrics && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {project.impact.metrics.map((metric, index) => (
                <Card key={index} className="p-6 text-center bg-white">
                  <div className="text-3xl mb-2 text-purple-600">{metric.value}</div>
                  <p className="text-sm text-neutral-600">{metric.label}</p>
                </Card>
              ))}
            </div>
          )}

          {project.impact.qualitative && (
            <Card className="p-8 bg-white max-w-3xl mx-auto">
              <h3 className="mb-6">Qualitative Outcomes</h3>
              <ul className="space-y-4">
                {project.impact.qualitative.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">{outcome}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="mb-6">Interested in seeing more?</h2>
        <Button size="lg" asChild>
          <Link to="/">
            View All Projects
            <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
