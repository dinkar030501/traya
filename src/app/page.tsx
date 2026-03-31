import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-emerald-950 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/20 blur-[100px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-800/30 blur-[100px] rounded-full" />

      <div className="relative z-10 max-w-2xl w-full">
        <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tight">
          Discover your tailored{" "}
          <span className="text-emerald-400">3-Science</span> hair plan.
        </h1>
        <p className="text-emerald-100/80 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          Our diagnostic engine analyzes 20+ factors including genetics, gut
          health, and stress to provide a clinically personalized approach.
        </p>

        <Link
          href="/quiz"
          className="inline-block px-10 py-5 bg-white text-emerald-950 font-bold text-lg rounded-full shadow-2xl hover:bg-emerald-50 hover:scale-105 transition-all duration-300"
        >
          Start Diagnostic Test
        </Link>
      </div>
    </main>
  );
}
