import { useState } from "react";
import { Play } from "lucide-react";
import videoThumnail from "@/assets/thumbnail.png";

export type VideoStory = {
  title: string;
  who: string;
  where: string;
  quote: string;
  poster?: string;
  videoUrl?: string;
};

export const VIDEO_STORIES: VideoStory[] = [
  {
    title: "Recovered ₦1.2m written off",
    who: "Wholesale distributor",
    where: "Lagos",
    quote: "OnCRE recovered money I'd already written off.",
    poster: "https://img.youtube.com/vi/wshUOIBXjzk/maxresdefault.jpg",
    videoUrl: "https://youtu.be/wshUOIBXjzk",
  },
  /*
  {
    title: "From notebook chaos to one clean ledger",
    who: "Pharmacy owner",
    where: "Ibadan",
    quote: "Reminders go out automatically. I don't have to chase anyone.",
    poster: fram2,
  },
  {
    title: "Reminders that actually get replies",
    who: "Retailer",
    where: "Abuja",
    quote: "My customers reply to WhatsApp reminders - and they pay.",
    poster: fram3,
  },
  */
];

export function RealResultsSection() {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<VideoStory | null>(null);
  const story = VIDEO_STORIES[index];

  return (
    <section className="border-t border-border bg-brand-tint py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              Real Results
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Real Nigerian businesses. Real recoveries.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground md:mt-7">
            Hear directly from the merchants and lenders using OnCRE to bring
            structure to their credit.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          {/* Quote side */}
          <div className="flex flex-col">
            <blockquote className="text-2xl font-semibold leading-snug text-navy sm:text-3xl">
              &ldquo;{story.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm text-muted-foreground">
              {story.who} · {story.where}
            </figcaption>
          </div>

          {/* Video card side */}
          <button
            onClick={() => setActive(story)}
            className="group relative overflow-hidden rounded-2xl border border-border bg-navy text-left text-navy-foreground shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div
              className="relative aspect-video w-full overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(60% 60% at 30% 30%, oklch(0.45 0.22 265) 0%, oklch(0.29 0.11 264) 70%)",
              }}
            >
              <img
                src={videoThumnail}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-70"
                loading="lazy"
              />
              <div className="absolute inset-0 grid place-items-center">
                <span className="inline-flex size-16 items-center justify-center rounded-full bg-background/95 text-brand shadow-lg transition-transform group-hover:scale-110">
                  <Play className="size-7 translate-x-0.5" fill="currentColor" />
                </span>
              </div>
              <div className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
                {story.title}
              </div>
            </div>
          </button>
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-navy/80 p-6 backdrop-blur"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-navy text-navy-foreground shadow-2xl"
          >
            <div className="aspect-video w-full bg-black">
              {active.videoUrl ? (
                active.videoUrl.includes("youtu") ? (
                  <iframe
                    src={
                      active.videoUrl
                        .replace("youtu.be/", "www.youtube.com/embed/")
                        .replace("youtube.com/watch?v=", "youtube.com/embed/") +
                      (active.videoUrl.includes("?") ? "&autoplay=1" : "?autoplay=1")
                    }
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  ></iframe>
                ) : (
                  <video src={active.videoUrl} controls autoPlay className="h-full w-full" />
                )
              ) : (
                <div className="grid h-full w-full place-items-center text-navy-foreground/60">
                  Video coming soon
                </div>
              )}
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <h3 className="text-base font-semibold">{active.title}</h3>
                <p className="text-sm text-navy-foreground/60">
                  {active.who} · {active.where}
                </p>
              </div>
              <button
                onClick={() => setActive(null)}
                className="rounded-md border border-navy-foreground/20 px-4 py-2 text-sm hover:bg-navy-foreground/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
