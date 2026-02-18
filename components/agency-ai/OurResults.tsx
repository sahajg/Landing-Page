export function OurResults() {
    return (
        <section className="py-24 bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <span className="text-[var(--color-accent-green)] font-semibold tracking-wider text-sm uppercase">Our Results</span>
                <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]">
                    Real Agency Growth
                </h2>
                <p className="mt-4 text-xl text-[var(--color-text-secondary)]">
                    [Content Coming Soon]
                </p>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="h-48 bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-text-muted)] animate-pulse">
                            Result Placeholder {item}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
