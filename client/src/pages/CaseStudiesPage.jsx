import { startTransition, useDeferredValue, useState } from "react";
import { Container, TextField } from "@mui/material";
import { CaseStudiesSection } from "../components/CaseStudiesSection";
import { SectionHeading } from "../components/SectionHeading";

export function CaseStudiesPage({ data }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredStudies = data.featuredCaseStudies.filter((study) => {
    const searchIndex = `${study.title} ${study.company} ${study.summary} ${study.stack.join(" ")}`.toLowerCase();
    return searchIndex.includes(deferredQuery.trim().toLowerCase());
  });

  return (
    <section className="bg-[#0a0f14] py-20">
      <Container maxWidth="xl">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Case Studies"
            title="A closer look at the work behind the metrics."
            body="Search by platform, company, or technology to focus the portfolio on the stories that matter most to your audience."
          />
          <TextField
            label="Search work"
            value={query}
            onChange={(event) => {
              const nextValue = event.target.value;
              startTransition(() => {
                setQuery(nextValue);
              });
            }}
            variant="outlined"
            sx={{
              minWidth: { xs: "100%", lg: 320 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.03)",
              },
            }}
          />
        </div>
      </Container>
      <CaseStudiesSection caseStudies={filteredStudies} />
    </section>
  );
}
