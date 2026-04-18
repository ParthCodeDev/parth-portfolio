import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#d6b980",
    },
    secondary: {
      main: "#7dd3c7",
    },
    background: {
      default: "#0a0f14",
      paper: "#101822",
    },
    text: {
      primary: "#f5f1e8",
      secondary: "#c2c6cf",
    },
  },
  typography: {
    fontFamily: '"Outfit", sans-serif',
    h1: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
    },
    h2: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
    },
    h3: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 20,
  },
});
