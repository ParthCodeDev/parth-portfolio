import { Container } from "@mui/material";

export function AchievementStrip({ achievements }) {
  return (
    <section className="border-b border-white/6 bg-[#0f151d] py-6">
      <Container maxWidth="xl">
        <div className="grid gap-6 md:grid-cols-4">
          {achievements.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <p className="text-3xl text-[#f5f1e8]">{item.value}</p>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#d6b980]">{item.label}</p>
                <p className="mt-1 text-sm text-[#aeb5c2]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
