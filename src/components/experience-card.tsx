import { Experience, Role } from '../lib/types';

interface Props {
  experience: Experience;
  // Put the company on the timeline itself, so it doesn't read as a heading under a section title
  companyOnTimeline?: boolean;
}

function isCurrent(role: Role) {
  return role.dates.endsWith('Present');
}

function TimelineDot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1.5 -left-1.25 size-2.25 rounded-full ring-4 ring-paper ${
        active ? 'bg-accent' : 'bg-rule'
      }`}
    />
  );
}

function RoleDetails({ role }: { role: Role }) {
  return (
    <>
      <div className="flex flex-col text-sm sm:flex-row sm:justify-between sm:gap-4">
        <span className="font-medium">{role.title}</span>
        <span className="text-subtle tabular-nums">{role.dates}</span>
      </div>
      <p className="mt-1.5 text-sm leading-6 text-muted">{role.description}</p>
    </>
  );
}

export default function ExperienceCard({ experience, companyOnTimeline = false }: Props) {
  // One dot for the company with its roles beneath it (used for homepage)
  if (companyOnTimeline) {
    return (
      <div className="relative border-l border-rule pl-5">
        <TimelineDot active={experience.roles.some(isCurrent)} />
        <h3 className="leading-5 font-semibold">{experience.organization}</h3>

        <div className="mt-2 space-y-4">
          {experience.roles.map((role) => (
            <div key={role.title}>
              <RoleDetails role={role} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Company as a heading with a dot for each role
  return (
    <div>
      <h3 className="font-semibold">{experience.organization}</h3>

      <ol className="mt-4 space-y-5 border-l border-rule">
        {experience.roles.map((role) => (
          <li key={role.title} className="relative pl-5">
            <TimelineDot active={isCurrent(role)} />
            <RoleDetails role={role} />
          </li>
        ))}
      </ol>
    </div>
  );
}
