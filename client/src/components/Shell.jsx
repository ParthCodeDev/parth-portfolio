import { AppBar, Box, Button, Container, Toolbar } from "@mui/material";
import { Link as RouterLink, NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Timeline", to: "/timeline" },
];

export function Shell({ children, customPages }) {
  return (
    <Box className="min-h-screen bg-[#0a0f14] text-[#f5f1e8]">
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid rgba(214, 185, 128, 0.14)",
          backdropFilter: "blur(16px)",
          backgroundColor: "rgba(10, 15, 20, 0.78)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters className="flex min-h-[76px] items-center justify-between gap-6">
            <RouterLink to="/" className="flex items-center gap-3 no-underline">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d6b980]/40 bg-[#111925] text-sm font-semibold tracking-[0.25em] text-[#d6b980]">
                PN
              </span>
              <div className="hidden sm:block">
                <p className="text-sm uppercase tracking-[0.35em] text-[#d6b980]">Parth Nayak</p>
                <p className="text-xs text-[#aeb5c2]">Frontend Engineering Lead</p>
              </div>
            </RouterLink>

            <div className="hidden items-center gap-6 md:flex">
              {navItems.concat(
                customPages.map((page) => ({
                  label: page.title,
                  to: `/pages/${page.slug}`,
                })),
              ).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm no-underline transition ${
                      isActive ? "text-[#f5f1e8]" : "text-[#aeb5c2] hover:text-[#f5f1e8]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <Button
              component="a"
              href="mailto:parthcomp8@gmail.com"
              variant="contained"
              color="primary"
              sx={{ borderRadius: "999px", px: 2.5, py: 1.15 }}
            >
              Contact
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {children}
    </Box>
  );
}
