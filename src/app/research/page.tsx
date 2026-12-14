import { pageMeta } from "@lib/page-meta";

export const metadata = pageMeta({
  title: "Independent AI research | Astonto",
  description: "How Astonto tests what AI assistants say when a buyer asks them to recommend a business, what those tests can show, and where they stop.",
  path: "/research",
});

/** Condensed from the methodology note published on the earlier site in August 2026. No study results are published here. */
export default function ResearchPage() {
  return (
    <div className="page section">
      <h1 className="h1 max-w-[18ch]">Independent AI research</h1>
      <div className="prose-page mt-8">
        <p className="lead">
          Before its audit work, Astonto studied what AI assistants say when a buyer asks them to recommend a business.
          This page keeps a short record of how that research was done. It is not a service we sell.
        </p>

        <h2>The question</h2>
        <p>
          When someone asks an AI assistant to suggest a supplier, which businesses appear, how strongly are they
          recommended, which sources are shown, and does the same thing happen when you ask again?
        </p>

        <h2>How the tests work</h2>
        <p>
          We cannot see inside commercial AI systems, so we test them from the outside. We submit written questions, keep
          the answers, and look for patterns.
        </p>
        <ul>
          <li>Questions and their importance are agreed before testing, and are not changed to suit the results.</li>
          <li>A mention is not counted as a recommendation.</li>
          <li>Businesses are compared using the same questions, dates, locations and languages.</li>
          <li>Important questions are asked at least three times, because answers vary between runs.</li>
          <li>The full answer, date, location and sources are kept for every run.</li>
        </ul>

        <h2>What the tests cannot show</h2>
        <ul>
          <li>Why a system gave a particular answer. We see outputs, not internal workings.</li>
          <li>What it will say next month. Answers change as the systems change.</li>
          <li>Anything beyond the questions, places, languages and dates that were tested.</li>
        </ul>

        <h2>Quoting this page</h2>
        <p>You are welcome to quote it. Please name Astonto and link to this page.</p>
      </div>
    </div>
  );
}
