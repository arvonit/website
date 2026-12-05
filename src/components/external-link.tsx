// Small up-right arrow shown next to links that lead somewhere else
export default function ExternalLink() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="size-3.5 fill-none stroke-current stroke-2"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
