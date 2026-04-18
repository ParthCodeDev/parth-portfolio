import { Container } from "@mui/material";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection({ skills }) {
  return (
    <section className="bg-[#0a0f14] py-24">
      <Container maxWidth="xl">
        <div className="grid gap-12 lg:grid-cols-[420px_minmax(0,1fr)]">
          <SectionHeading
            eyebrow="Core Stack"
            title="Built for customization, powered by the stack you actually use."
            body="This portfolio foundation is ready for new pages, project stories, images, and videos while staying aligned with your day-to-day React, Node.js, and MongoDB workflow."
          />

          <div className="grid gap-8 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.title} className="border-t border-white/8 pt-5">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d6b980]">{group.title}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-[#d1d6df]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
