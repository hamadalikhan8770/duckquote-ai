const sections = [
  "Project intake summary",
  "Scope assumptions",
  "Quote range preview",
  "Client-ready next steps",
];

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Recovered Portfolio Build</p>
        <h1>DuckQuote AI</h1>
        <p className="lede">
          This minimal App Router shell restores a runnable surface for the quoting app
          snapshot currently tracked in the repository.
        </p>
      </section>

      <section className="grid">
        {sections.map((section) => (
          <article className="card" key={section}>
            <h2>{section}</h2>
            <p>
              Portfolio-friendly placeholder content that lets the project build, run,
              and be demonstrated while the original product source remains incomplete.
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
