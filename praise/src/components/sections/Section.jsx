export default function Section({ id, index, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="reveal mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-accent">{index}</span>
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {title}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 self-center bg-border" />
      </div>
      {children}
    </section>
  );
}
