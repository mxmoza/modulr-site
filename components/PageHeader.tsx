export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="bg-grid border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pb-10 pt-12 sm:pb-14 sm:pt-16 lg:px-14">
        {children}
        <h1 className="display text-4xl sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </header>
  );
}
