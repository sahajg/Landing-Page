import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function NavBar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg-primary)]/80 backdrop-blur-md border-b border-[var(--color-border-subtle)]">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
                    Agency AI Accelerator
                </div>

                <Link
                    href="https://calendly.com/"
                    className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent-green)] hover:bg-[var(--color-accent-green-dark)] text-black font-semibold rounded-lg transition-colors"
                >
                    Book a Free Strategy Call
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </nav>
    );
}
