"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Application boundary error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#0b0d11] text-[#e6e8ec] flex flex-col items-center justify-center p-6 text-center font-sora">
      <div className="max-w-md w-full bg-[#161a20] border border-white/10 rounded-2xl p-8 space-y-5 shadow-2xl">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-[hsl(226,72%,70%)]/15 border border-[hsl(226,72%,70%)]/35 flex items-center justify-center text-[hsl(226,72%,70%)] text-xl font-bold">
          !
        </div>
        <div>
          <h2 className="text-xl font-bold text-white m-0">Something hit a snag</h2>
          <p className="text-sm text-[#9aa1ad] mt-2 leading-relaxed">
            An unexpected error interrupted this view. Refresh or jump back home to keep chatting.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 justify-center pt-1">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="px-5 py-2.5 rounded-xl bg-[hsl(226,72%,70%)] text-[#0b0d11] text-sm font-bold cursor-pointer border-0"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-white/85 hover:text-white"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
