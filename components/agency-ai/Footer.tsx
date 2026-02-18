import Link from "next/link";

export function Footer() {
    return (
        <footer className="py-12 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-subtle)] text-sm text-[var(--color-text-muted)]">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    &copy; {new Date().getFullYear()} Agency AI Accelerator · All rights reserved
                </div>
                <div className="flex gap-6">
                    <Link href="https://calendly.com/" className="hover:text-[var(--color-text-primary)] transition-colors">
                        Book a Call
                    </Link>
                    <a href="mailto:hello@agencyai.com" className="hover:text-[var(--color-text-primary)] transition-colors">
                        hello@agencyai.com
                    </a>
                </div>
            </div>
        </footer>
    );
}
