import { Container } from "@mui/material";
import { Navigate, useParams } from "react-router-dom";
import { SectionHeading } from "../components/SectionHeading";

export function CustomPage({ data }) {
  const { slug } = useParams();
  const page = data.customPages.find((entry) => entry.slug === slug);

  if (!page) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="bg-[#0a0f14] py-20">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Custom Page" title={page.title} body={page.summary} />
        <div className="mt-12 space-y-8">
          {page.sections.map((section) => (
            <article key={section.heading} className="border-t border-white/8 pt-6">
              <h3 className="text-2xl text-[#f5f1e8]">{section.heading}</h3>
              <p className="mt-3 text-base leading-8 text-[#c2c6cf]">{section.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
