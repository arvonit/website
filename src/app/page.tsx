import About from '../components/about';
import Connect from '../components/connect';
import ExperienceCard from '../components/experience-card';
import Layout from '../components/layout';
import ProjectCard from '../components/project-card';
import Section from '../components/section';
import { experience, projects } from '../lib/data';

export default function Home() {
  return (
    <Layout>
      <About />
      <Work />
      <Projects />
      <Connect />
    </Layout>
  );
}

function Work() {
  // Only show my current role at my most recent job
  const latestExperience = { ...experience[0], roles: experience[0].roles.slice(0, 1) };

  return (
    <Section title="Work" seeAll={{ label: 'See all experience', href: '/work' }}>
      <ExperienceCard experience={latestExperience} companyOnTimeline />
    </Section>
  );
}

function Projects() {
  // Only show featured projects on homepage
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <Section title="Projects" seeAll={{ label: 'See all projects', href: '/projects' }}>
      <div className="space-y-3">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
