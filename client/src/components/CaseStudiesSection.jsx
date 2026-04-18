import { Button, Chip, Container } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { SectionHeading } from "./SectionHeading";

export function CaseStudiesSection({ caseStudies, compact = false }) {
  const studies = compact ? caseStudies.slice(0, 3) : caseStudies;

  return (
    <section id="case-studies" className="bg-[#0a0f14] py-24">
      <Container maxWidth="xl">
        <div className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Selected Work"
            title="Enterprise case studies with measurable impact."
            body="Each project below demonstrates how product architecture, frontend systems, and calm delivery practices come together when the stakes are high."
          />

          <div className="grid gap-10">
            {studies.map((study, index) => (
              <article
                key={study.slug}
                className="grid gap-8 border-t border-white/8 pt-8 lg:grid-cols-[140px_minmax(0,1fr)_320px]"
              >
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-[#d6b980]">Case {String(index + 1).padStart(2, "0")}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-[#7dd3c7]">{study.company}</p>
                  <h3 className="mt-3 text-3xl text-[#f5f1e8] sm:text-4xl">{study.title}</h3>
                  <p className="mt-4 max-w-3xl text-base leading-8 text-[#c2c6cf]">{study.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.stack.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        size="small"
                        sx={{
                          backgroundColor: "rgba(125, 211, 199, 0.08)",
                          color: "#d8ece8",
                          border: "1px solid rgba(125, 211, 199, 0.2)",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {study.impact.map((item) => (
                    <div key={item} className="border-l border-[#d6b980]/30 pl-4 text-sm leading-7 text-[#c2c6cf]">
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {compact ? (
            <div className="pt-4">
              <Button component={RouterLink} to="/case-studies" variant="outlined" color="inherit" sx={{ borderRadius: "999px" }}>
                View all case studies
              </Button>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
