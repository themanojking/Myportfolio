export default function SectionHeading({ path, title, subtitle }) {
  return (
    <div>
      <p className="font-mono text-xs sm:text-sm text-text-dim mb-2">
        <span className="text-cyan">{path}</span>
        {subtitle ? <span> $ {subtitle}</span> : null}
      </p>
      <h2 className="font-mono font-bold text-2xl sm:text-3xl text-text-bright">{title}</h2>
    </div>
  );
}
