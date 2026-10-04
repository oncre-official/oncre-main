import visualPattern from "@/assets/visual-pattern.svg";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#001D57] -mt-20 pt-20 text-navy-foreground">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 container-page max-w-3xl py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-soft">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Get in touch.</h1>
        <p className="mt-4 max-w-xl text-lg text-navy-foreground/70">
          Questions, enquiries, or ready to start we&rsquo;re here. Fill in
          the form and we&rsquo;ll reach out within a few hours on business
          days.
        </p>
        <p className="mt-2 text-sm italic text-navy-foreground/60">
          Prefer WhatsApp? Message us directly at the number on this page.
        </p>
      </div>
    </section>
  );
}
