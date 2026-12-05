import { Project } from '../lib/types';
import ExternalLink from './external-link';

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  // On small screens the links move under the description; from sm up they sit beside the title
  return (
    <div className="grid gap-x-4 rounded-2xl bg-panel p-5 sm:grid-cols-[1fr_auto] sm:items-baseline">
      <h3 className="font-semibold whitespace-nowrap">{project.title}</h3>

      <div className="order-last mt-3 flex gap-3 text-sm sm:order-0 sm:mt-0">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            className="inline-flex items-center gap-0.5 text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent">
            {link.label}
            <ExternalLink />
          </a>
        ))}
      </div>

      <p className="mt-1.5 text-sm leading-6 text-muted sm:col-span-2">{project.description}</p>
    </div>
  );
}
