"use client";

interface ErrorProps {
  /** Retry callback provided by Next.js error boundary */
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100">
      <p className="text-lg font-semibold text-red-500">
        Failed to load Pokémon data.
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
      >
        Try again
      </button>
    </div>
  );
}
