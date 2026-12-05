import { Metadata } from 'next';
import ExperienceCard from '../../components/experience-card';
import Layout from '../../components/layout';
import { experience } from '../../lib/data';

export const metadata: Metadata = {
  title: 'Work',
  alternates: {
    canonical: '/work'
  }
};

export default function Work() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold tracking-tight">Work</h1>
      <p className="mt-3 leading-7 text-muted">Where I&apos;ve worked and what I did there.</p>

      <div className="mt-10 space-y-10">
        {experience.map((item) => (
          <ExperienceCard key={`${item.organization}-${item.roles[0].title}`} experience={item} />
        ))}
      </div>
    </Layout>
  );
}
