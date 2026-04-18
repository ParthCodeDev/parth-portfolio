import { Button, Container } from "@mui/material";

export function ContactSection({ site, contact }) {
  return (
    <section className="relative overflow-hidden bg-[#0a0f14] py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(125,211,199,0.14),_transparent_22%),linear-gradient(180deg,_transparent,_rgba(214,185,128,0.08))]" />
      <Container maxWidth="lg" className="relative">
        <div className="rounded-[36px] border border-white/10 bg-[#101822]/90 px-8 py-12 text-center shadow-[0_30px_120px_rgba(0,0,0,0.35)] backdrop-blur sm:px-12">
          <p className="text-xs uppercase tracking-[0.45em] text-[#d6b980]">Contact</p>
          <h2 className="mt-4 text-4xl text-[#f5f1e8] sm:text-5xl">{contact.heading}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#c2c6cf] sm:text-lg">{contact.text}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              component="a"
              href={`mailto:${site.email}`}
              variant="contained"
              color="primary"
              sx={{ borderRadius: "999px", px: 3, py: 1.3 }}
            >
              {site.email}
            </Button>
            <Button
              component="a"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              color="inherit"
              sx={{ borderRadius: "999px", px: 3, py: 1.3 }}
            >
              LinkedIn
            </Button>
          </div>

          <p className="mt-6 text-sm text-[#9ea6b5]">
            {site.location} · {site.availability}
          </p>
        </div>
      </Container>
    </section>
  );
}
