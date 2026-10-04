import visualPattern from "@/assets/visual-pattern.svg";

export function AboutHowWeGotHere() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-soft">
            How We Got Here
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Built from the ground up.
          </h2>
        </div>
        <div className="space-y-5 text-lg text-navy-foreground/80">
          {/* New Copy from OnCRE_Website_Copy_v7_Benchmarked-update-website.md */}
          <p>
            In Nigeria, credit is built on relationships.
          </p>
          <p>
            Wholesalers supply retailers on credit. Traders extend credit to loyal customers. Cooperatives support their members. It&rsquo;s how businesses keep moving, even when cash isn&rsquo;t immediately available.
          </p>
          <p>
            But trust alone isn&rsquo;t always enough.
          </p>
          <p>
            Sellers struggle to know who to give credit to. Buyers need access to goods to keep trading. Payments are difficult to track, and when customers don&rsquo;t pay, relationships and businesses suffer.
          </p>
          <p className="text-navy-foreground font-medium">
            We went into Nigerian markets and listened. What we built is a direct response to what businesses told us: credit needs a better way to work, for everyone involved.
          </p>
          {/* Old copy kept for reference:
          <p>
            In Nigeria’s informal economy, credit is the language of relationships. Traders sell on credit to loyal customers. Wholesalers supply retailers on trust. Cooperatives lend to members. It’s how business gets done.
          </p>
          <p>
            But when payment doesn’t come, most businesses have no system to deal with it. A battered notebook. An awkward feeling about asking. A growing tally of what’s been written off.
          </p>
          <p className="text-navy-foreground">
            We went into Nigerian markets and listened. What we built is a direct response to what they told us.
          </p>
          */}
        </div>
      </div>
    </section>
  );
}
