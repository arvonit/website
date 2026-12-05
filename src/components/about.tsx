import Link from 'next/link';
import Image from 'next/image';
import me from '../../public/me.jpeg';

export default function About() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Welcome!</h1>

      <div className="mt-5 flex flex-col-reverse gap-8 sm:flex-row sm:items-start">
        <div className="space-y-4 leading-7 text-muted">
          <p>
            Hey, I&apos;m Arvind! I&apos;m a software engineer at Travelers, where I work on the
            services behind insurance quoting. I studied Computer Science at the University of
            Connecticut with a concentration in cybersecurity and did research on internet routing
            security along the way.
          </p>
          <p>
            In my free time, I like to play the guitar, go on runs, watch TV, hang out, and
            occasionally{' '}
            <Link href="/blog" className="link">
              write
            </Link>
            . Welcome to my home on the internet!
          </p>
        </div>

        <Image
          src={me}
          alt="Me standing outside after graduation in cap and gown"
          placeholder="blur"
          preload
          className="w-40 shrink-0 rounded-2xl sm:w-48"
        />
      </div>
    </section>
  );
}
