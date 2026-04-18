import { startTransition, useDeferredValue, useState } from "react";
import { Container, TextField } from "@mui/material";
import { SectionHeading } from "../components/SectionHeading";
import { TimelineSection } from "../components/TimelineSection";

export function TimelinePage({ data }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredTimeline = data.timeline.filter((item) => {
    const searchIndex = `${item.company} ${item.role} ${item.summary} ${item.highlights.join(" ")}`.toLowerCase();
    return searchIndex.includes(deferredQuery.trim().toLowerCase());
  });

  return (
    <section className="bg-[#0f151d] py-20">
      <Container maxWidth="xl">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Timeline"
            title="From hands-on builder to frontend leadership."
            body="This page tracks the growth from early implementation work into architecture ownership, stakeholder management, and platform-level performance delivery."
          />
          <TextField
            label="Search timeline"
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
      <TimelineSection timeline={filteredTimeline} />
    </section>
  );
}
