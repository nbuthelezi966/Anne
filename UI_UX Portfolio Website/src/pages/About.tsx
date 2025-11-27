import { Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { tools } from '../data/projects';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function About() {
  const handleDownloadCV = () => {
    // Placeholder for CV download
    alert('CV download would start here. Replace with actual CV file.');
  };

  return (
    <div className="min-h-screen">
      {/* About Section */}
      <section className="bg-neutral-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="mb-12 text-center">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            {/* Image */}
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://i.postimg.cc/13mDgzgy/IMG-20231006-075549-718-(2).webp"
                  alt="Prudence Anne Buthelezi - UI\UX Designer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-300 rounded-full blur-3xl opacity-30"></div>
            </div>

            {/* Text Content */}
            <div className="space-y-4 text-neutral-700">
              <p>
                With 3 years of experience in UI\UX design, I specialize in creating intuitive
                interfaces that bridge the gap between user needs and business goals. My approach
                combines rigorous research, collaborative ideation, and iterative testing to deliver
                solutions that truly resonate with users.      
              </p>
              <p>
                I've had the opportunity to work on a wide range of projects, from mobile apps
                and respopnsive websites to dashboard systmes and full end-to-end product experiences.
                Each project has challenged me to think deeper, design smater and create solutions that
                truly serve people. whether I'm simplifying complex workflows, crafting intuitive user 
                journrys, or bringing ideas to life through thoughtful visual design, my goal is always
                the same.
              </p>
              <p>
                When I'm not designing, Traveling fuels my curiosity and deepens my understanding of diverse environments and human experiences. 
                Each journey helps me grow personally and creatively. It’s a passion that shapes my worldview and influences how I approach design and life.
              </p>

              <Button onClick={handleDownloadCV} className="mt-8" size="lg">
                <Download className="mr-2 w-4 h-4" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="mb-8 text-center">Tools & Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="bg-white border border-neutral-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-3">{tool.icon}</div>
              <p className="mb-2">{tool.name}</p>
              <Badge variant="secondary" className="text-xs">
                {tool.level}
              </Badge>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}