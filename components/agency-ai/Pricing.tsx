import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export function Pricing() {
    const features = [
        "5 live Zoom training sessions",
        "Unlimited team members per session",
        "Session recordings for every training",
        "The Agency Prompt Vault (50+ prompts)",
        "Direct access to ask questions live",
        "60-day structured transformation timeline",
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[var(--color-accent-green)] font-semibold tracking-wider text-sm uppercase">Investment</span>
                    <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]">
                        One Price. Everything Included.
                    </h2>
                </div>

                <div className="max-w-xl mx-auto bg-[var(--color-bg-card)] rounded-3xl p-8 md:p-12 border border-[var(--color-border-subtle)] text-center relative overflow-hidden">
                    {/* Glow Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-[var(--color-accent-green)]/5 blur-3xl -z-10" />

                    <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">Agency AI Accelerator Full Program</h3>
                    <p className="text-[var(--color-text-secondary)] mb-8">
                        One flat fee for all 5 live trainings. Your entire team joins every session. No per-seat fees. No upsells.
                    </p>

                    <ul className="text-left space-y-4 mb-10 inline-block">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-[var(--color-accent-green)] flex-shrink-0 mt-0.5" />
                                <span className="text-[var(--color-text-primary)]">{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="https://calendly.com/"
                        className="w-full block px-8 py-4 bg-[var(--color-accent-green)] hover:bg-[var(--color-accent-green-dark)] text-black font-bold text-lg rounded-xl transition-all flex items-center justify-center gap-2 mb-4"
                    >
                        Book Your Free Strategy Call First
                        <ArrowRight className="w-5 h-5" />
                    </Link>

                    <p className="text-sm text-[var(--color-text-muted)]">
                        We confirm fit on a call before you invest anything. <br />
                        No pressure, no pitch decks.
                    </p>
                </div>
            </div>
        </section>
    );
}
