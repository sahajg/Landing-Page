import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency AI Accelerator | 60-Day Transformation",
  description: "Train your team. Cut your hours. Scale your output. The only AI implementation program built specifically for marketing agencies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
        style={{ "--font-inter": "'Inter', sans-serif" } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}
