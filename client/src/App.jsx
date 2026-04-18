import { lazy, Suspense, useEffect } from "react";
import { Alert, CircularProgress, Container } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Shell } from "./components/Shell";
import { fetchPortfolio } from "./features/portfolio/portfolioSlice";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage })),
);
const CaseStudiesPage = lazy(() =>
  import("./pages/CaseStudiesPage").then((module) => ({
    default: module.CaseStudiesPage,
  })),
);
const TimelinePage = lazy(() =>
  import("./pages/TimelinePage").then((module) => ({ default: module.TimelinePage })),
);
const CustomPage = lazy(() =>
  import("./pages/CustomPage").then((module) => ({ default: module.CustomPage })),
);

function App() {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.portfolio);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPortfolio());
    }
  }, [dispatch, status]);

  return (
    <Shell customPages={data.customPages}>
      {status === "loading" ? (
        <Container maxWidth="xl" className="flex min-h-[50vh] items-center justify-center">
          <CircularProgress color="primary" />
        </Container>
      ) : (
        <>
          {error ? (
            <Container maxWidth="xl" className="pt-6">
              <Alert
                severity="warning"
                sx={{
                  borderRadius: 4,
                  backgroundColor: "rgba(214, 185, 128, 0.14)",
                  color: "#f5f1e8",
                }}
              >
                {error}
              </Alert>
            </Container>
          ) : null}

          <Suspense
            fallback={
              <Container maxWidth="xl" className="flex min-h-[50vh] items-center justify-center">
                <CircularProgress color="primary" />
              </Container>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage data={data} />} />
              <Route path="/case-studies" element={<CaseStudiesPage data={data} />} />
              <Route path="/timeline" element={<TimelinePage data={data} />} />
              <Route path="/pages/:slug" element={<CustomPage data={data} />} />
            </Routes>
          </Suspense>
        </>
      )}
    </Shell>
  );
}

export default App;
