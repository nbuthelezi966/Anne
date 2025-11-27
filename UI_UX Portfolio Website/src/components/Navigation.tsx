import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="transition-opacity hover:opacity-70">
            <span className="text-lg">Prudence Anne Buthelezi</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`transition-colors ${
                isActive('/') ? 'text-purple-600' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Home
            </Link>
            <Link
              to="/projects"
              className={`transition-colors ${
                isActive('/projects') ? 'text-purple-600' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Projects
            </Link>
            <Link
              to="/about"
              className={`transition-colors ${
                isActive('/about') ? 'text-purple-600' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`transition-colors ${
                isActive('/contact') ? 'text-purple-600' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`transition-colors ${
                isActive('/') ? 'text-purple-600' : 'text-neutral-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className={`transition-colors ${
                isActive('/projects') ? 'text-purple-600' : 'text-neutral-600'
              }`}
            >
              Projects
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`transition-colors ${
                isActive('/about') ? 'text-purple-600' : 'text-neutral-600'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`transition-colors ${
                isActive('/contact') ? 'text-purple-600' : 'text-neutral-600'
              }`}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}