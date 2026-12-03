import { InteractiveSolutions } from "@/components/sections/InteractiveSolutions";

export default async function SolutionsDemoPage(props: {
  searchParams?: Promise<{ cat?: string }>;
}) {
  const searchParams = await props.searchParams;
  const cat = searchParams?.cat || "core-defence";

  return (
    <main className="min-h-screen bg-[#F5F3EE]">
      <InteractiveSolutions defaultActiveId={cat} />
    </main>
  );
}
