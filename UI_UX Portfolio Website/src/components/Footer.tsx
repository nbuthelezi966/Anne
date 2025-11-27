import { Linkedin, Mail, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="mb-2">Prudence Anne Buthelezi</p>
            <p className="text-sm text-neutral-600">Product Designer & UX Researcher</p>
          </div>

          <div className="flex gap-6">
            <a
              href="mailto:alex.morgan@example.com"
              className="flex items-center gap-2 text-neutral-600 hover:text-purple-600 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/alexmorgan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neutral-600 hover:text-purple-600 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/alexmorgan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neutral-600 hover:text-purple-600 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-200 text-center text-sm text-neutral-500">
          <p>© 2024 Alex Morgan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
