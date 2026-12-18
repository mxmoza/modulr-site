export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="bg-blueprint border-b border-steel">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:pb-14 sm:pt-16 lg:px-8">
        {children}
        <h1 className="display text-4xl sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ash">{intro}</p>}
      </div>
    </header>
  );
}
