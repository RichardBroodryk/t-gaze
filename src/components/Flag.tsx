// Country / nation flag from flag-icons (MIT licence), stored in /public/flags.
export default function Flag({ code, size = 20, title }: { code: string; size?: number; title?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="flag" src={`/flags/4x3/${code}.svg`} alt={title ?? ""} title={title} width={Math.round(size * 4 / 3)} height={size} />
  );
}

export function Flags({ codes, size = 20 }: { codes: string[]; size?: number }) {
  return (
    <span className="flags">
      {codes.map((c) => (
        <Flag key={c} code={c} size={size} />
      ))}
    </span>
  );
}
