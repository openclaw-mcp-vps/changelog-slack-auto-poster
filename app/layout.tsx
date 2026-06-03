import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Slack Auto-Poster — Auto-post git commits as formatted changelogs",
  description: "GitHub webhook that parses commit messages, groups by feature/fix/breaking, and posts formatted changelogs to Slack channels automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ed0479a5-0ce8-4e60-9fa5-12c5cc3133c0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
