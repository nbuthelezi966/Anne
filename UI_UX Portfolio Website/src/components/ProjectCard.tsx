import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card } from './ui/card';

interface ProjectCardProps {
  id: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  thumbnail: string;
}

export function ProjectCard({ id, title, summary, role, year, thumbnail }: ProjectCardProps) {
  return (
    <Link to={`/project/${id}`} className="group">
      <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
          <ImageWithFallback
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3 text-sm text-neutral-500">
            <span>{role}</span>
            <span>•</span>
            <span>{year}</span>
          </div>
          <h3 className="mb-3 group-hover:text-purple-600 transition-colors">{title}</h3>
          <p className="text-neutral-600 mb-4">{summary}</p>
          <div className="flex items-center gap-2 text-purple-600 group-hover:gap-3 transition-all">
            <span>View case study</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
