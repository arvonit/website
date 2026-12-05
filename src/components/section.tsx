import Link from 'next/link';
import ExternalLink from './external-link';

interface Props {
  title: string;
  seeAll?: { label: string; href: string };
  children: React.ReactNode;
}

export default function Section({ title, seeAll, children }: Props) {
  return (
    <section className="mt-14">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>

        {seeAll && (
          <Link
            href={seeAll.href}
            className="inline-flex items-center gap-1 text-sm text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent">
            {seeAll.label}
            <ExternalLink />
          </Link>
        )}
      </div>

      {children}
    </section>
  );
}
