import { Container } from "@mui/material";
import { SectionHeading } from "./SectionHeading";

export function TimelineSection({ timeline, compact = false }) {
  const items = compact ? timeline.slice(0, 4) : timeline;

  return (
    <section className="border-y border-white/6 bg-[#0f151d] py-24">
      <Container maxWidth="xl">
        <div className="grid gap-16 lg:grid-cols-[320px_minmax(0,1fr)]">
          <SectionHeading
            eyebrow="Career Timeline"
            title="A decade of shipping, scaling, and leading."
            body="The throughline has stayed consistent: strong frontend foundations, measurable improvement, and better outcomes for the people building and using the product."
          />

          <div className="relative space-y-10 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-white/10">
            {items.map((item) => (
              <article key={`${item.company}-${item.period}`} className="relative pl-12">
                <span className="absolute left-0 top-2 h-[22px] w-[22px] rounded-full border border-[#d6b980]/45 bg-[#0f151d] shadow-[0_0_0_6px_rgba(214,185,128,0.07)]" />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-[#d6b980]">{item.period}</p>
                    <h3 className="mt-2 text-2xl text-[#f5f1e8]">{item.role}</h3>
                    <p className="text-sm uppercase tracking-[0.25em] text-[#7dd3c7]">
                      {item.company} · {item.location}
                    </p>
                  </div>
                </div>
                <p className="mt-4 max-w-3xl text-base leading-8 text-[#c2c6cf]">{item.summary}</p>
                <div className="mt-5 grid gap-3">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="border-l border-white/10 pl-4 text-sm leading-7 text-[#aeb5c2]">
                      {highlight}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
