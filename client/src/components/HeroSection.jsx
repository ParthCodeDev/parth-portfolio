import { Button, Chip, Container } from "@mui/material";

export function HeroSection({ site, achievements, principles }) {
  return (
    <section className="relative overflow-hidden border-b border-white/6 bg-[#0a0f14]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(125,211,199,0.2),_transparent_30%),radial-gradient(circle_at_80%_20%,_rgba(214,185,128,0.22),_transparent_24%),linear-gradient(135deg,_#081018_0%,_#0a0f14_55%,_#121e2b_100%)]" />
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />

      <Container maxWidth="xl" className="relative">
        <div className="grid min-h-[calc(100svh-76px)] items-center gap-16 py-16 lg:grid-cols-[minmax(0,1.1fr)_420px] lg:py-24">
          <div className="max-w-4xl">
            <Chip
              label={site.experienceLabel}
              sx={{
                mb: 3,
                borderRadius: "999px",
                backgroundColor: "rgba(214, 185, 128, 0.12)",
                color: "#f5f1e8",
                border: "1px solid rgba(214, 185, 128, 0.3)",
              }}
            />
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.45em] text-[#d6b980]">
              {site.role}
            </p>
            <h1 className="max-w-4xl text-5xl leading-[0.95] text-[#f5f1e8] sm:text-6xl lg:text-8xl">
              Building enterprise products with clarity, scale, and staying power.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d1d6df] sm:text-xl">
              {site.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                component="a"
                href="#case-studies"
                variant="contained"
                color="primary"
                sx={{ borderRadius: "999px", px: 3, py: 1.4 }}
              >
                Explore case studies
              </Button>
              <Button
                component="a"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                variant="outlined"
                color="inherit"
                sx={{
                  borderRadius: "999px",
                  px: 3,
                  py: 1.4,
                  borderColor: "rgba(245, 241, 232, 0.24)",
                }}
              >
                Visit LinkedIn
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {principles.map((item) => (
                <div key={item} className="border-l border-[#d6b980]/35 pl-4 text-sm leading-7 text-[#c2c6cf]">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-x-10 top-10 h-48 rounded-full bg-[#7dd3c7]/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111925]/85 p-8 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/8 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[#d6b980]">Leadership Snapshot</p>
                  <p className="mt-2 text-2xl text-[#f5f1e8]">Executive case-study portfolio</p>
                </div>
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#d6b980]/30 bg-[#0a0f14] text-lg font-semibold text-[#d6b980]">
                  01
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {achievements.map((item) => (
                  <div key={item.label} className="flex items-start justify-between gap-6 border-b border-white/6 pb-5 last:border-b-0 last:pb-0">
                    <div>
                      <p className="text-3xl text-[#f5f1e8]">{item.value}</p>
                      <p className="mt-1 text-sm uppercase tracking-[0.25em] text-[#d6b980]">{item.label}</p>
                    </div>
                    <p className="max-w-[220px] text-sm leading-7 text-[#c2c6cf]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
