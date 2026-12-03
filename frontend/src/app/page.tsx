import { PageTitle } from "@/components/layout/page-title";
import { TodayBoard } from "@/components/dashboard/today-board";
import { getFlashcards, getGaps, getProblems } from "@/lib/api";

export default async function DashboardPage() {
  let problems: Awaited<ReturnType<typeof getProblems>> = [];
  let gaps: Awaited<ReturnType<typeof getGaps>> = [];
  let flashcards: Awaited<ReturnType<typeof getFlashcards>> = [];
  let apiError: string | null = null;

  try {
    [problems, gaps, flashcards] = await Promise.all([getProblems(), getGaps(), getFlashcards()]);
  } catch (error) {
    apiError =
      error instanceof Error
        ? error.message
        : "Backend API is not reachable. Deploy the API and set NEXT_PUBLIC_API_BASE_URL.";
  }

  if (apiError) {
    const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "(not set — defaults to localhost:5000)";
    return (
      <div className="space-y-5">
        <PageTitle
          title="Dashboard"
          subtitle="Frontend is live on Netlify. Problem data needs the .NET API in the cloud."
        />
        <div className="space-y-2 rounded-xl border border-orange-200 bg-warning-soft px-4 py-3 text-sm text-foreground">
          <p>
            <strong>API error:</strong> {apiError}
          </p>
          <p>
            <strong>NEXT_PUBLIC_API_BASE_URL:</strong> {apiUrl}
          </p>
          <p>
            Deploy the backend (e.g. Render free from <code className="text-xs">render.yaml</code> in the
            repo), run <code className="text-xs">import-content</code> once, then set the API URL on Netlify and
            redeploy.
          </p>
        </div>
      </div>
    );
  }

  const gapTopics = [...gaps]
    .sort((a, b) => b.severity - a.severity)
    .slice(0, 4)
    .map((gap) => gap.topic)
    .filter((topic, i, all) => all.indexOf(topic) === i);

  return <TodayBoard problems={problems} flashcardCount={flashcards.length} gapTopics={gapTopics} />;
}
