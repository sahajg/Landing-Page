import Link from "next/link";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[var(--color-accent-green)]/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-6xl mx-auto px-6 text-center">
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent-green)]/10 border border-[var(--color-accent-green)]/20 text-[var(--color-accent-green)] text-sm font-medium mb-8">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent-green)] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-green)]"></span>
                    </span>
                    For Marketing & Social Media Agencies
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--color-text-primary)] mb-8 leading-tight max-w-5xl mx-auto">
                    Your Competitors Are Already Using AI. <br />
                    <span className="text-[var(--color-text-muted)]">Your Team Isn't.</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-12 max-w-3xl mx-auto leading-relaxed">
                    We train your entire agency team live, on Zoom, to produce more work, in less time, with a fraction of the effort. 5 hands-on trainings. 60 days. One flat investment.
                </p>

                {/* VSL Placeholder */}
                <div className="relative w-full max-w-4xl mx-auto aspect-video bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border-subtle)] shadow-2xl shadow-[var(--color-accent-green)]/10 mb-12 flex items-center justify-center group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/80 to-transparent z-10" />

                    {/* Play Button */}
                    <div className="w-20 h-20 bg-[var(--color-accent-green)] rounded-full flex items-center justify-center z-20 group-hover:scale-110 transition-transform cursor-pointer shadow-lg shadow-[var(--color-accent-green)]/20">
                        <Play className="w-8 h-8 text-black fill-black ml-1" />
                    </div>

                    <p className="absolute bottom-8 text-[var(--color-text-secondary)] z-20 font-medium">
                        Watch How It Works (VSL Placeholder)
                    </p>
                </div>

                {/* Primary CTA */}
                <div className="flex flex-col items-center gap-6 mb-16">
                    <Link
                        href="https://calendly.com/"
                        className="px-10 py-5 bg-[var(--color-accent-green)] hover:bg-[var(--color-accent-green-dark)] text-black font-bold text-xl rounded-xl transition-all flex items-center gap-2 shadow-xl shadow-[var(--color-accent-green)]/20 hover:shadow-[var(--color-accent-green)]/30 transform hover:-translate-y-1"
                    >
                        Book Your Free Strategy Call
                        <ArrowRight className="w-6 h-6" />
                    </Link>
                    <span className="text-[var(--color-text-muted)] text-sm">
                        No commitment. We'll tell you honestly if this is a fit.
                    </span>
                </div>

                {/* Social Proof / Stats */}
                <div className="pt-8 border-t border-[var(--color-border-subtle)]/50 max-w-4xl mx-auto">
                    <p className="text-[var(--color-text-muted)] text-sm uppercase tracking-widest mb-6">Trusted By Agency Owners</p>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 text-[var(--color-text-secondary)] font-medium">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-accent-green)]/10 flex items-center justify-center text-[var(--color-accent-green)]">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            5 Live Trainings
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-accent-green)]/10 flex items-center justify-center text-[var(--color-accent-green)]">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            60-Day Transformation
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-accent-green)]/10 flex items-center justify-center text-[var(--color-accent-green)]">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            Built for Agencies
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
