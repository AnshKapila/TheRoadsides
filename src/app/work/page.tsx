import { Suspense } from "react";
import InsightsClient from "../insights/InsightsClient";
import { posts, initiatives } from "../insights/data";

export const metadata = {
  title: "The Journey & Endeavours | Collaborations and On-Ground Impact | The Roadsides",
  description: "Explore our on-ground impact: from industry recognitions like IamSMEofIndia's The Rise 2026 to grassroots waste segregation in Gurugram and educational drives at Mount Carmel School.",
};

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-24 min-h-screen bg-[var(--paper)] flex items-center justify-center">
          <div className="text-[var(--charcoal)] font-medium">Loading collaborations and endeavours...</div>
        </div>
      }
    >
      <InsightsClient posts={posts} initiatives={initiatives} initialTab="journey" />
    </Suspense>
  );
}
