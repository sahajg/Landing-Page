import { Video, Share2, PenTool, Search, BarChart3, Settings, Zap } from "lucide-react";

export function SolutionSection() {
    const trainings = [
        {
            id: "01",
            label: "Ad Creative Production",
            title: "Generate a Month of Ad Creatives Before Lunch",
            description: "Most agencies treat creative production as a craft. It is, but the execution doesn't have to be slow. Your team will learn how to use AI video and image generation tools to produce high-volume, platform-ready Facebook and Instagram ad creatives in minutes, not hours. We cover what tools to use, how to prompt them for specific industries, and how to build a daily creative pipeline so you're never scrambling for assets again.",
            tags: ["AI Video", "Ad Creatives", "Workflow Automation"],
            icon: Video,
        },
        {
            id: "02",
            label: "Client Content Fulfillment",
            title: "Fulfill More Social Media Clients Without Hiring Anyone",
            description: "The number one thing that caps agency growth is fulfillment capacity. Your team will learn how to build a complete month of social media content for any client, captions, creative direction, posting schedules, hashtags, in a single focused session. Whether your client is a realtor, an e-commerce brand, or a local business, the workflow is the same. More clients, same team, same hours.",
            tags: ["Social Media", "Content Fulfillment", "Scaling"],
            icon: Share2,
        },
        {
            id: "03",
            label: "Copywriting & Offer Positioning",
            title: "Write Better Ad Copy Than Most Agencies Do Manually",
            description: "Good copy is what separates ads that convert from ads that just run. Your team will learn how to use AI to generate sharp, high-converting ad copy across cold, warm, and retargeting audiences, headlines, primary text, hooks, CTAs, for any client niche. They'll also learn how to brief AI properly so the output sounds like the client's brand, not like a chatbot.",
            tags: ["Copywriting", "Ad Copy", "Offer Positioning"],
            icon: PenTool,
        },
        {
            id: "04",
            label: "Research & Strategy",
            title: "Know Every Client's Market Before the Onboarding Call Ends",
            description: "Agencies that do deep research win more retainers and run better campaigns. Your team will learn how to use AI to conduct competitor analysis, audience research, and offer positioning in minutes, the kind of work that used to take a full day. Walk into every client meeting looking like you've been studying their industry for months.",
            tags: ["Market Research", "Competitor Analysis", "Strategy"],
            icon: Search,
        },
        {
            id: "05",
            label: "Client Reporting",
            title: "Reports That Make Clients Renew Without You Having to Ask",
            description: "End-of-month reporting is where most agencies either build trust or quietly lose it. Your team will learn how to use AI to pull together performance data, generate written insights, and produce polished client-facing reports that actually communicate value. Clients see clear results, feel taken care of, and keep paying.",
            tags: ["Client Reporting", "Retention", "Analytics"],
            icon: BarChart3,
        },
        {
            id: "06",
            label: "Internal Operations & Admin",
            title: "Stop Letting Admin Work Eat Your Billable Hours",
            description: "Invoicing, onboarding documents, SOPs, email follow-ups, contract drafts, your team will learn how to offload the operational admin that quietly consumes hours every week. This training covers the full back-office workflow: from client onboarding to billing to internal documentation, all accelerated with AI.",
            tags: ["Operations", "Admin Automation", "SOPs"],
            icon: Settings,
        },
        {
            id: "07",
            label: "Team Productivity & Prompting",
            title: "The One Skill That Makes Every Other Training 10x More Useful",
            description: "Everything else in this program depends on your team knowing how to communicate with AI effectively. This training covers prompt engineering specifically for agency work, how to write briefs, how to give AI the right context, how to get consistent outputs, and how to build a shared prompt library your entire team can pull from daily. This is the foundation everything else sits on.",
            tags: ["Prompt Engineering", "Productivity", "Team Training"],
            icon: Zap,
        },
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-primary)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-[var(--color-accent-green)] font-semibold tracking-wider text-sm uppercase">The Solution</span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]">
                        Every Part of Your Agency. Made Faster With AI.
                    </h2>
                    <p className="mt-4 text-xl text-[var(--color-text-secondary)] max-w-3xl mx-auto">
                        These aren't generic AI lessons. Each training targets a specific function of your agency, the exact workflows your team runs every day, and shows them how to do it better, faster, and with less effort.
                    </p>
                </div>

                <div className="space-y-8">
                    {trainings.map((training, index) => (
                        <div key={index} className="bg-[var(--color-bg-card)] rounded-3xl p-8 md:p-12 border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-green)]/30 transition-all flex flex-col md:flex-row gap-8 md:gap-12">
                            <div className="flex-shrink-0">
                                <div className="w-16 h-16 md:w-20 md:h-20 bg-[var(--color-accent-green)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent-green)]">
                                    <training.icon className="w-8 h-8 md:w-10 md:h-10" />
                                </div>
                                <div className="mt-4 text-center font-mono text-[var(--color-text-muted)] text-sm">TRAINING {training.id}</div>
                            </div>

                            <div className="flex-grow">
                                <div className="inline-block px-3 py-1 bg-[var(--color-bg-secondary)] rounded-full text-xs font-medium text-[var(--color-text-secondary)] mb-4 border border-[var(--color-border-subtle)]">
                                    {training.label}
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-4">
                                    {training.title}
                                </h3>
                                <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-6">
                                    {training.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {training.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} className="px-3 py-1 bg-[var(--color-bg-secondary)]/50 text-[var(--color-text-muted)] text-sm rounded-md border border-[var(--color-border-subtle)]">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
