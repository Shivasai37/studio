import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProfileShowcase from '@/components/sections/profile-showcase';
import ProjectGallery from '@/components/sections/project-gallery';
import SkillsVisualization from '@/components/sections/skills-visualization';
import ResumeBuilder from '@/components/sections/resume-builder';
import Blog from '@/components/sections/blog';
import ContactForm from '@/components/sections/contact-form';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ProfileShowcase />
        <ProjectGallery />
        <SkillsVisualization />
        <ResumeBuilder />
        <Blog />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
