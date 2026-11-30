import { Suspense } from "react";
import InsightsClient from "./InsightsClient";
import { posts, initiatives } from "./data";

export const metadata = {
  title: "Insights & Journey | Stories, Articles and On-Ground Endeavours | The Roadsides",
  description: "Explore our integrated perspectives: read thought-leadership essays, book excerpts, and real-world initiatives from our ongoing environmental movement.",
};

export default function InsightsPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-24 min-h-screen bg-[var(--paper)] flex items-center justify-center">
          <div className="text-[var(--charcoal)] font-medium">Loading stories and journey...</div>
        </div>
      }
    >
      <InsightsClient posts={posts} initiatives={initiatives} initialTab="insights" />
    </Suspense>
  );
}
