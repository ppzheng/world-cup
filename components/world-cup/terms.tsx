const terms = [
  {
    title: "Prediction Entry",
    body: "Each match can only be predicted once. Submitted predictions cannot be changed after confirmation.",
  },
  {
    title: "Point Settlement",
    body: "Correct predictions return used points and may receive settlement rewards based on the activity pool rules.",
  },
  {
    title: "Survival Ranking",
    body: "Leaderboard rank and survival eligibility are calculated from current points after tasks, prediction costs, settlements, and redemptions.",
  },
  {
    title: "Reward Redemption",
    body: "Redeeming rewards consumes points immediately and may affect current rank, survival status, and final pool eligibility.",
  },
  {
    title: "Final Pool Eligibility",
    body: "Eliminated users may continue participating in tasks and predictions, but cannot receive the final survival prize pool.",
  },
];

export function TermsBlock() {
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        <p className="text-center text-xs font-black uppercase tracking-[0.18em] text-apex-yellow-soft">
          Campaign Rules
        </p>
        <h2 className="mt-3 text-center text-3xl font-black text-apex-white md:text-5xl">
          Terms & Conditions
        </h2>

        <div className="mt-8 divide-y divide-apex-line">
          {terms.map((term, index) => (
            <div key={term.title} className="grid gap-4 py-6 md:grid-cols-[5rem_1fr]">
              <p className="text-3xl font-black tabular-nums text-apex-yellow">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="text-left">
                <h3 className="text-lg font-black text-apex-white">{term.title}</h3>
                <p className="mt-2 text-sm leading-6 text-apex-muted md:text-base">
                  {term.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
