import { Container } from "@mui/material";
import { SectionHeading } from "./SectionHeading";

export function MediaSection({ items }) {
  return (
    <section className="border-y border-white/6 bg-[#101822] py-24">
      <Container maxWidth="xl">
        <div className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Media Ready"
            title="Prepared for images, product demos, and speaking clips."
            body="The data model already supports image and video entries, so you can expand the portfolio with platform screenshots, walkthroughs, and richer storytelling assets."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {items.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0a0f14]">
                <div className="flex h-72 items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(214,185,128,0.18),_transparent_35%),linear-gradient(135deg,_#121e2b_0%,_#0a0f14_100%)]">
                  <div className="rounded-full border border-[#d6b980]/35 px-5 py-2 text-xs uppercase tracking-[0.35em] text-[#d6b980]">
                    {item.type}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xl text-[#f5f1e8]">{item.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[#c2c6cf]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
