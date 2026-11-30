import Link from 'next/link';

export default function Experience() {
  return (
    <div className="mt-6 space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight mb-4 dark:text-white">Experience</h2>

      {/* Travelers */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        <h4 className="text-lg font-medium dark:text-white">
          Senior Associate Software Engineer · Travelers
        </h4>
        <span className="text-gray-500 dark:text-gray-400">June 2024 – Present</span>
        <p className="prose dark:prose-invert md:col-span-2">
          I build Node.js and TypeScript microservices on EKS for a quote platform that handles
          millions of transactions, moving business rules out of a .NET monolith. I also shipped an
          MCP-based AI agent (LangChain, FastAPI, AWS Bedrock) that answers questions about agile
          metrics for ~500 internal users.
        </p>
      </div>

      {/* UConn Research */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        <h4 className="text-lg font-medium dark:text-white">
          Cybersecurity Research Assistant · University of Connecticut
        </h4>
        <span className="text-gray-500 dark:text-gray-400">September 2023 – May 2024</span>
        <p className="prose dark:prose-invert md:col-span-2">
          I extended <Link href="https://github.com/jfuruness/bgpy_pkg">BGPy</Link>, an open-source
          BGP simulator, with new attacks and policies like ASPA for research that led to a{' '}
          <Link href="https://www.ndss-symposium.org/wp-content/uploads/2025-675-paper.pdf">
            published paper
          </Link>
          . I also built <Link href="https://bgpy.engr.uconn.edu">BGPsy</Link>, a Svelte and FastAPI
          web app for visualizing BGP attacks on custom network topologies.
        </p>
      </div>

      {/* Travelers Internship */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-3 gap-y-1">
        <h4 className="text-lg font-medium dark:text-white">
          Software Engineering Intern · Travelers
        </h4>
        <span className="text-gray-500 dark:text-gray-400">June 2023 – August 2023</span>
        <p className="prose dark:prose-invert md:col-span-2">
          I built a Qlik Sense dashboard that tracks QA metrics, saving the team 10+ hours a week. I
          also moved an internal React app portal to TypeScript and made it fully responsive with
          Tailwind CSS.
        </p>
      </div>
    </div>
  );
}
