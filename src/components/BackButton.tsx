"use client";

export default function BackButton() {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      className="mb-4 text-blue-600 hover:underline"
    >
      ← Back
    </button>
  );
}
