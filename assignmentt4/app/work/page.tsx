import WorkFilter from "@/components/WorkFilter";

export default function WorkPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-signal mb-4">
        Work
      </p>
      <h1 className="font-display text-3xl sm:text-4xl mb-10 max-w-xl">
        Development, animation, motion, and design.
      </h1>
      <WorkFilter />
    </div>
  );
}
