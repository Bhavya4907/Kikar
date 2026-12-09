import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0b0d11] text-[#e6e8ec] flex flex-col items-center justify-center p-6 text-center font-sora">
      <div className="max-w-md w-full bg-[#161a20] border border-white/10 rounded-2xl p-8 space-y-5 shadow-2xl">
        <div className="text-xs font-bold uppercase tracking-widest text-[hsl(226,72%,70%)]">404 · Not Found</div>
        <h1 className="text-2xl font-bold text-white m-0">This channel doesn&apos;t exist</h1>
        <p className="text-sm text-[#9aa1ad] leading-relaxed">
          The page or workspace link you followed has moved or doesn&apos;t exist on Kikar AI.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(226,72%,70%)] text-[#0b0d11] text-sm font-bold"
          >
            <span>Return to Kikar AI</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
