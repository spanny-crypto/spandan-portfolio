export default function SectionHead({
  index,
  label,
  title,
  lead,
}: {
  index?: string;
  label: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16">
      <p className="label mb-4 text-ember">
        {index && <span aria-hidden="true">{index} — </span>}
        {label}
      </p>
      <h2 className="display text-4xl font-semibold leading-[1.05] sm:text-5xl">{title}</h2>
      {lead && <p className="mt-5 text-lg text-muted">{lead}</p>}
    </div>
  );
}
