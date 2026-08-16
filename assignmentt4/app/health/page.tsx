async function getStatus() {
  try {
    const res = await fetch("https://api.github.com/repos/vercel/next.js", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
    const data = await res.json();
    return {
      ok: true as const,
      stars: data.stargazers_count as number,
      updatedAt: data.updated_at as string,
    };
  } catch {
    return { ok: false as const };
  }
}

export default async function HealthPage() {
  const status = await getStatus();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <span
        className="token-pill mb-6 inline-flex"
        style={{ background: status.ok ? "var(--color-mint)" : "var(--color-pink)" }}
      >
        health.tsx
      </span>
      <h1 className="font-display text-3xl sm:text-4xl mb-8">System status</h1>

      <div className="sticker p-6 font-mono text-sm space-y-3">
        <div className="flex items-center gap-3">
          <span
            className="w-3 h-3 rounded-full border border-ink"
            style={{ background: status.ok ? "var(--color-mint)" : "var(--color-pink)" }}
            aria-hidden="true"
          />
          <span>{status.ok ? "Server-side fetch: OK" : "Server-side fetch: FAILED"}</span>
        </div>

        {status.ok ? (
          <>
            <p className="text-muted">
              Fetched live from the GitHub API (vercel/next.js repo) at request
              time, confirming this page renders server-fetched data on every
              build.
            </p>
            <p>
              next.js stars: <span>{status.stars.toLocaleString()}</span>
            </p>
            <p className="text-muted">
              Repo last updated: {new Date(status.updatedAt).toLocaleString()}
            </p>
          </>
        ) : (
          <p className="text-muted">
            The GitHub API request failed. This page is still rendering
            server-side — the fetch itself just didn't succeed this time.
          </p>
        )}
      </div>
    </div>
  );
}
