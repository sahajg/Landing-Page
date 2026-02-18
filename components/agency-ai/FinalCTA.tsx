import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
    return (
        <section className="py-32 bg-[var(--color-bg-primary)] text-center">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-text-primary)] mb-6 leading-tight">
                    Your Team Could Be Operating <br />
                    <span className="text-[var(--color-accent-green)]">Like This in 60 Days</span>
                </h2>
                <p className="text-xl text-[var(--color-text-secondary)] mb-12 max-w-2xl mx-auto">
                    The agencies that integrate AI now will own their markets in 12 months. The ones that wait will be underbid, out-produced, and scrambling to catch up.
                </p>

                <div className="flex flex-col items-center gap-4">
                    <Link
                        href="https://calendly.com/"
                        className="px-10 py-5 bg-[var(--color-text-primary)] hover:bg-[var(--color-text-secondary)] text-[var(--color-bg-primary)] font-bold text-xl rounded-xl transition-all flex items-center gap-2"
                    >
                        Book a Free Strategy Call
                        <ArrowRight className="w-6 h-6" />
                    </Link>
                    <span className="text-[var(--color-text-muted)] text-sm">
                        30 minutes. No commitment. We'll tell you honestly if this is a fit.
                    </span>
                </div>
            </div>
        </section>
    );
}
