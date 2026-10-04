import visualPattern from "@/assets/visual-pattern.svg";
import fram1 from "@/assets/about1.svg";
import fram2 from "@/assets/about2.svg";
import fram3 from "@/assets/about3.svg";
import fram4 from "@/assets/about4.svg";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden -mt-20 pt-20" style={{ backgroundColor: "#E5F1FF" }}>
      {/* subtle tiled pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        {/* Left: heading */}
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            About OnCRE
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] text-[#060F2D] sm:text-5xl lg:text-6xl">
            We built the system{" "}
            <em className="not-italic" style={{ color: "#1A44CA" }}>Nigerian credit</em>{" "}
            was missing
          </h1>
          {/* New Copy from OnCRE_Website_Copy_v7_Benchmarked-update-website.md */}
          <p className="mt-6 max-w-lg text-lg text-[#444853]">
            OnCRE is a credit management platform built for how credit actually works in Nigeria&rsquo;s informal economy.
          </p>
          <p className="mt-4 max-w-lg text-lg text-[#444853]">
            We help businesses buy and sell goods on credit, manage repayments, and recover unpaid money. For lenders and financial institutions, we provide structured recovery support at scale.
          </p>
          <p className="mt-6 text-base font-medium text-[#060F2D]">
            We&rsquo;re not a bank. We&rsquo;re building the system that makes credit easier to give, manage, and repay.
          </p>
          {/* Old copy kept for reference:
          <p className="mt-6 max-w-lg text-lg text-[#444853]">
            OnCRE is a credit management and digital debt recovery platform built for how credit actually works in Nigeria's informal economy.
          </p>
          <p className="mt-4 max-w-lg text-lg text-[#444853]">
            We help businesses track what customers owe on goods sold on credit and recover it when payments don't come. We give lenders and financial institutions the infrastructure to manage recovery at scale.
          </p>
          <p className="mt-6 text-base font-medium text-[#060F2D]">
            We're not a bank. We're not a credit bureau. We're the system that makes credit manageable.
          </p>
          */}
        </div>

        {/* Right: 2×2 image grid */}
        <div className="relative z-10 grid grid-cols-2 gap-4">
          <div
            className="overflow-hidden aspect-square"
            style={{ borderRadius: "40px" }}
          >
            <img
              src={fram1}
              alt="Nigerian shopkeeper reviewing paperwork"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            className="overflow-hidden aspect-square"
            style={{ borderRadius: "50%" }}
          >
            <img
              src={fram2}
              alt="Professional at desk"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            className="overflow-hidden aspect-square"
            style={{ borderRadius: "40px 40px 40px 160px" }}
          >
            <img
              src={fram3}
              alt="Market vendor"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            className="overflow-hidden aspect-square"
            style={{ borderRadius: "40px 160px 40px 160px" }}
          >
            <img
              src={fram4}
              alt="Woman working on laptop"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
