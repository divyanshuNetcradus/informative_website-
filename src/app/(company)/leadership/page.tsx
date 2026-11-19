import type { Metadata } from "next";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerCards";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the executive team driving innovation and technical excellence.",
};

const leaders = [
  { name: "Alex Morgan", role: "Chief Executive Officer", bio: "15+ years leading digital transformation and enterprise software strategy." },
  { name: "Sarah Chen", role: "Chief Technology Officer", bio: "Pioneer in distributed web architectures and reactive frontend systems." },
  { name: "David Miller", role: "Head of Product & Design", bio: "Award-winning designer focused on human-centered interaction design." },
];

export default function LeadershipPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Leadership</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Experienced visionaries committed to sustainable growth, user delight, and engineering craftsmanship.
        </p>
      </header>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leaders.map((leader, i) => (
          <StaggerItem key={i} className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-3">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-bold text-xl flex items-center justify-center">
              {leader.name.split(" ").map(n => n[0]).join("")}
            </div>
            <h3 className="text-xl font-bold">{leader.name}</h3>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{leader.role}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{leader.bio}</p>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
