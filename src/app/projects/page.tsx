import { Metadata } from 'next';
import Layout from '../../components/layout';
import ProjectCard from '../../components/project-card';
import { projects } from '../../lib/data';

export const metadata: Metadata = {
  title: 'Projects',
  alternates: {
    canonical: '/projects'
  }
};

export default function Projects() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
      <p className="mt-3 leading-7 text-muted">
        Things I&apos;ve built for fun, for class, or to learn something new. Check out more on my{' '}
        <a href="https://github.com/Arvonit" className="link">
          GitHub
        </a>{' '}
        page!
      </p>

      <div className="mt-8 space-y-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Layout>
  );
}
