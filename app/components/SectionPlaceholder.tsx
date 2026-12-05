interface SectionPlaceholderProps {
  id: string;
  title: string;
}

export default function SectionPlaceholder({
  id,
  title,
}: SectionPlaceholderProps) {
  return (
    <section
      id={id}
      className="relative flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-24"
      style={{ backgroundColor: "#181A18" }}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-100 sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-neutral-500">
          Content coming soon.
        </p>
      </div>
    </section>
  );
}
