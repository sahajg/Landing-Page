import { ArrowRight, Phone, Calendar, Users, Rocket } from "lucide-react";

export function HowItWorks() {
    const steps = [
        {
            id: "01",
            title: "Book a Free Strategy Call",
            description: "We hop on a 30-minute call to understand your agency, your current workflows, and where AI can have the biggest immediate impact.",
            icon: Phone,
        },
        {
            id: "02",
            title: "We Schedule All 5 Trainings",
            description: "Once you're in, we lock in the dates. Each training is a live Zoom session with your team, interactive, practical, and directly applicable to your work.",
            icon: Calendar,
        },
        {
            id: "03",
            title: "Your Team Learns and Applies",
            description: "Each session is built around doing, not just watching. Your team leaves every call with something they can implement that same week.",
            icon: Users,
        },
        {
            id: "04",
            title: "Your Agency Operates Differently",
            description: "By the end of 60 days, your team is faster, your output is higher, and you have documented AI workflows your entire agency can follow.",
            icon: Rocket,
        },
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-secondary)] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[var(--color-accent-green)] font-semibold tracking-wider text-sm uppercase">The Process</span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]">
                        Simple. Structured. Done in 60 Days.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-[var(--color-border-subtle)] -z-10" />

                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            <div className="w-12 h-12 bg-[var(--color-bg-card)] border-2 border-[var(--color-border-subtle)] text-[var(--color-text-primary)] rounded-full flex items-center justify-center font-bold text-lg mb-6 group-hover:border-[var(--color-accent-green)] group-hover:text-[var(--color-accent-green)] transition-colors z-10 mx-auto md:mx-0">
                                {step.id}
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4 md:pr-4">
                                {step.title}
                            </h3>
                            <p className="text-[var(--color-text-secondary)] leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
