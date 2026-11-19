import type { Metadata } from "next";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { AnimatedButton } from "@/components/animations/ButtonInteraction";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join our team and build the future of the web.",
};

const openings = [
  { title: "Senior Full-Stack Engineer", department: "Engineering", location: "Remote / Hybrid" },
  { title: "Frontend Motion Specialist", department: "Design & UX", location: "Remote" },
  { title: "Technical Product Manager", department: "Product", location: "New York, NY" },
];

export default function CareersPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Careers</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          We are always looking for passionate individuals who love great design, clean code, and cutting-edge web performance.
        </p>
      </header>

      <div className="space-y-4">
        {openings.map((job, idx) => (
          <MotionWrapper
            key={idx}
            variant="slideUp"
            delay={idx * 0.1}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-bold text-lg">{job.title}</h3>
              <p className="text-sm text-zinc-500">{job.department} &bull; {job.location}</p>
            </div>
            <AnimatedButton variant="outline">Apply Now</AnimatedButton>
          </MotionWrapper>
        ))}
      </div>
    </div>
  );
}
