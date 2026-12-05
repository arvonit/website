import { Experience, Project } from './types';

export const experience: Experience[] = [
  {
    organization: 'Travelers',
    roles: [
      {
        title: 'Senior Associate Software Engineer',
        dates: 'Oct 2026 – Present',
        description:
          'Developing a centralized quote platform of microservices on AWS with Node.js and TypeScript that handles millions of transactions, consolidating business logic from a .NET Core monolith and other services.'
      },
      {
        title: 'Associate Software Engineer',
        dates: 'Jun 2024 – Oct 2026',
        description:
          'Built an MCP-based AI agent with LangGraph and AWS Bedrock that surfaces agile insights from Jira, GitHub, and ServiceNow for 500+ users. Also built eval harnesses for agents, ETL pipelines with Spark, infrastructure with Terraform, CI/CD pipelines, and internal tools with React.'
      }
    ]
  },
  {
    organization: 'University of Connecticut',
    roles: [
      {
        title: 'Undergraduate Research Assistant',
        dates: 'Oct 2021 – May 2024',
        description: (
          <>
            Extended{' '}
            <a href="https://github.com/jfuruness/bgpy" className="link">
              BGPy
            </a>
            , an open-source BGP simulator, for research that led to an NDSS 2025 publication (
            <a
              href="https://www.ndss-symposium.org/ndss-paper/securing-bgp-asap-aspa-and-other-post-rov-defenses/"
              className="link">
              Securing BGP ASAP
            </a>
            ), and built{' '}
            <a href="https://github.com/UConnBGP/bgpsy" className="link">
              BGPsy
            </a>
            , an interactive web app with Svelte and FastAPI for exploring BGP security policies.
            Earlier, I researched an extension to Certificate Transparency (
            <a href="https://github.com/jik18001/CTng" className="link">
              CTng
            </a>
            ) that removes third-party trust assumptions, building a client and CA monitor in Go. I
            also built a real-time pipeline that used sentiment analysis and multilingual claim
            matching with Hugging Face models to track misinformation on Reddit and Twitter.
          </>
        )
      }
    ]
  },
  {
    organization: 'Travelers',
    roles: [
      {
        title: 'Software Engineering Intern',
        dates: 'Jun 2023 – Aug 2023',
        description:
          'Created a QA metrics dashboard with Qlik Sense that saved 10+ hours a week, automated data ingestion from Excel into a database with Python and AutoSys, and refactored a React app portal with TypeScript and Tailwind CSS.'
      }
    ]
  }
];

export const projects: Project[] = [
  {
    title: 'Tummy',
    description:
      'An iOS app for ranking restaurants, bars, bakeries, cafés, and dessert spots with friends, inspired by Beli. You rank places through quick head-to-head comparisons, but unlike Beli, each score comes from its rank on a bell curve, so a 10 is actually rare.',
    links: [{ label: 'Code', url: 'https://github.com/arvonit/tummy' }],
    featured: true
  },
  {
    title: "Rubik's Cube Solver",
    description:
      "Paint a map of your Rubik's Cube and get the moves to solve it, usually in under a second. It uses my own implementation of Herbert Kociemba's Two-Phase algorithm behind a FastAPI endpoint, with a React frontend.",
    links: [
      { label: 'Code', url: 'https://github.com/arvonit/rubik' },
      { label: 'Website', url: 'https://rubik.arvind.me' }
    ],
    featured: true
  },
  {
    title: 'Torch Kart Wii',
    description:
      "A self-driving Mario Kart Wii bot that plays on the Dolphin emulator. A CNN based on NVIDIA's end-to-end self-driving paper, trained on my own recorded gameplay, reads live screen captures and sends controller inputs, including drifts and chain wheelies.",
    links: [{ label: 'Code', url: 'https://github.com/arvonit/tkwii' }]
  },
  {
    title: 'Schreiber',
    description:
      'A notes app in the style of Apple Notes for iOS and macOS. Notes are organized into folders with custom icons and laid out in a three-column split view, with storage backed by CoreData.',
    links: [{ label: 'Code', url: 'https://github.com/arvonit/Schreiber' }]
  },
  {
    title: 'SQL File System',
    description:
      'A user-space filesystem that stores every file, folder, and symlink in a single SQLite database. It mounts on macOS through the FSKit backend of macFUSE and is written in C++26 against the low-level libfuse API.',
    links: [{ label: 'Code', url: 'https://github.com/arvonit/sqlfs' }]
  },
  {
    title: 'IRC Chat App',
    description:
      'A multithreaded IRC client and server written in C. The server supports direct messages, channels, and server-wide nicknames, and the client formats messages for reading and turns commands into proper IRC messages.',
    links: [{ label: 'Code', url: 'https://github.com/arvonit/irc' }]
  }
  // {
  //   title: 'Web Server',
  //   description:
  //     'An asynchronous web server written in C++. Implemented using io_uring on Linux and kqueue on macOS, enabling a tremendous throughput improvement over a naive multithreaded approach.',
  //   links: [{ label: 'Code', url: 'https://github.com/arvonit/web_server' }]
  // }
];
