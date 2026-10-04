import { Link } from "@tanstack/react-router";

export function TradeCreditFinalCta() {
  return (
    <section className="py-20 bg-background">
      <div className="container-page">
        <div className="rounded-3xl bg-[#0F3699] text-white p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Grow Through Credit?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base text-blue-100/80 leading-relaxed">
            Whether you're selling goods or buying stock, OnCRE helps make credit work better for your business.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/signup"
              className="w-full sm:w-auto rounded-lg bg-[#001D4A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-black transition-colors"
            >
              Start Offering Credit →
            </Link>
            <Link
              to="/signup"
              className="w-full sm:w-auto rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Get Goods on Credit →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
