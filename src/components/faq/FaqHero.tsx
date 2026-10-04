import { Link } from "@tanstack/react-router";
import faqLady from "@/assets/faq-lady.svg";
import faqGradientSvg from "@/assets/bg-gradient.svg";
import faqVector from "@/assets/vector.svg";

export function FaqHero() {
  return (
    <section className="container-page pt-12 pb-8">
      <div className="relative rounded-[2.5rem] pt-16 px-10 md:px-20">
        {/* Background Gradient */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
          <img
            src={faqGradientSvg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* Full-width vector spanning across the screen */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] h-full z-0 pointer-events-none">
          <img
            src={faqVector}
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        <div className="relative z-10 grid gap-12 lg:grid-cols-2 items-center">
          <div className="pb-16 lg:pb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#060F2D] leading-[1.1] tracking-tight">
              Got Questions? <br />
              We've Got <br />
              Answers.
            </h1>
            <p className="mt-6 text-lg text-[#444853] max-w-md">
              Find what you need below. Can't see it? Reach us on WhatsApp
              - we usually respond within a few hours.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1A44CA] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b5998]/90"
              >
                Contact us
              </Link>
            </div>
          </div>
          <div className="relative h-full flex items-end justify-end">
            <img
              src={faqLady}
              alt="FAQ Support"
              className="object-contain object-bottom h-[450px] w-auto -mb-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
