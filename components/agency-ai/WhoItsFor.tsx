import { CheckCircle2, XCircle } from "lucide-react";

export function WhoItsFor() {
    const yesList = [
        "You run a Facebook or Instagram ads agency",
        "You manage social media for e-commerce brands or realtors",
        "You have a team of 2–15 people who handle client work",
        "You're tired of fulfillment being the ceiling on your growth",
        "You want to keep your current team and just make them dramatically more efficient",
    ];

    const noList = [
        "You're a solo freelancer with no team to train",
        "You're looking for a pre-recorded course you'll watch at 2x speed and never use",
        "You want a consultant to do the work for you",
        "You're not willing to show up live and actually implement",
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-primary)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[var(--color-accent-green)] font-semibold tracking-wider text-sm uppercase">Is This For You?</span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]">
                        Built Specifically for One Type of Business
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    {/* YES Column */}
                    <div className="bg-[var(--color-bg-card)] p-8 md:p-12 rounded-3xl border border-[var(--color-accent-green)]/20">
                        <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-8 flex items-center gap-3">
                            <span className="px-3 py-1 bg-[var(--color-accent-green)]/20 text-[var(--color-accent-green)] rounded-full text-sm font-bold">YES</span>
                            This is for you:
                        </h3>
                        <ul className="space-y-6">
                            {yesList.map((item, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-[var(--color-accent-green)] flex-shrink-0 mt-0.5" />
                                    <span className="text-lg text-[var(--color-text-secondary)]">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* NO Column */}
                    <div className="bg-[var(--color-bg-card)] p-8 md:p-12 rounded-3xl border border-[var(--color-accent-red)]/20">
                        <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-8 flex items-center gap-3">
                            <span className="px-3 py-1 bg-[var(--color-accent-red)]/20 text-[var(--color-accent-red)] rounded-full text-sm font-bold">NO</span>
                            This is NOT for you:
                        </h3>
                        <ul className="space-y-6">
                            {noList.map((item, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <XCircle className="w-6 h-6 text-[var(--color-accent-red)] flex-shrink-0 mt-0.5" />
                                    <span className="text-lg text-[var(--color-text-secondary)]">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
