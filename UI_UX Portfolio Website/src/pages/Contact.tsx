import { Mail, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Contact() {
  return (
    <div className="min-h-screen">
      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="mb-6">Let's Work Together</h2>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Whether you have
            a question or just want to say hi, feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="mailto:nbuthelezi966@gmail.com">
                <Mail className="mr-2 w-4 h-4" />
                Email Me
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href="https://www.linkedin.com/in/prudence-buthelezi-9a6004339?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
