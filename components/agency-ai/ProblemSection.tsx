import { Clock, TrendingDown, Receipt, Bot } from "lucide-react";

export function ProblemSection() {
    const problems = [
        {
            icon: Clock,
            title: "You're slow on ad creatives",
            description: "Producing even a handful of Facebook or Instagram ad variations takes your team hours. Clients want volume. You're bottlenecked.",
        },
        {
            icon: TrendingDown,
            title: "Fulfillment eats your margin",
            description: "Social media posting, content calendars, captions, it's all manual. You can't take on more clients without hiring more people.",
        },
        {
            icon: Receipt,
            title: "Admin is bleeding your time",
            description: "Invoices, reports, accounting tasks, your team spends hours on things that shouldn't require a human brain.",
        },
        {
            icon: Bot,
            title: "AI feels overwhelming",
            description: "ChatGPT, Sora, Kling, Runway, there are a hundred tools and no one on your team knows which ones to actually use or how.",
        },
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[var(--color-accent-red)] font-semibold tracking-wider text-sm uppercase">Sound Familiar?</span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]">
                        Your Agency is Leaving Money on the Table Every Single Day
                    </h2>
                    <p className="mt-4 text-xl text-[var(--color-text-secondary)]">
                        Not because you're bad at what you do. Because your workflows are still stuck in 2021.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {problems.map((problem, index) => (
                        <div key={index} className="bg-[var(--color-bg-card)] p-8 rounded-2xl border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-red)]/50 transition-colors group">
                            <div className="w-12 h-12 bg-[var(--color-accent-red)]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[var(--color-accent-red)]/20 transition-colors">
                                <problem.icon className="w-6 h-6 text-[var(--color-accent-red)]" />
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">{problem.title}</h3>
                            <p className="text-[var(--color-text-muted)] leading-relaxed">
                                {problem.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
