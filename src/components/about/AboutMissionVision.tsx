export function AboutMissionVision() {
  return (
    <section className="py-24">
      <div className="container-page grid gap-16 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Our Mission
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy">
            Bring structure and trust to how credit works.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Give businesses the confidence to extend credit, and people the
            clarity to manage and repay it.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Our Vision
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy">
            Safer, more accessible credit across Africa.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            A continent where credit is easier to extend, easier to manage,
            and easier to repay starting with Nigeria.
          </p>
        </div>
      </div>
    </section>
  );
}
