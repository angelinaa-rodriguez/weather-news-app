import { useEffect } from "react";
import { ThemeProvider, createTheme, CssBaseline, Container, Box, Alert, CircularProgress, Typography, Divider as MuiDivider } from "@mui/material";

import Masthead from "./components/Masthead";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import NewsSection from "./components/NewsSection";
import SectionDivider from "./components/Divider";

import useGeolocation from "./hooks/useGeolocation";
import useWeather from "./hooks/useWeather";
import useNews from "./hooks/useNews";

const theme = createTheme({
  palette: {
    primary: { main: "#e91e8c" },
    secondary: { main: "#f48fb1" },
    background: { default: "#fce4ec", paper: "#fff" },
  },
});

export default function WeatherApp() {
  const { location, error: locError, searchByName, useBrowserLocation } = useGeolocation();
  const { current, hourly, daily, loading: weatherLoading, error: weatherError } = useWeather(location);
  const { stories } = useNews(1);

  useEffect(() => {
    searchByName("Los Angeles");
  }, [searchByName]);

  const error = locError || weatherError;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Masthead />
        <SearchBar onSearch={searchByName} onUseLocation={useBrowserLocation} />

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {weatherLoading && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <CircularProgress size={20} color="primary" />
            <Typography variant="body2" color="text.secondary">Loading forecast…</Typography>
          </Box>
        )}

        {current && location && (
          <Box>
            <CurrentWeather current={current} location={location} />

            <SectionDivider label="Next 24 Hours" />
            <HourlyForecast hourly={hourly} timezone={current.timezone} />

            <SectionDivider label="This Week" />
            <DailyForecast daily={daily} timezone={current.timezone} />

            <SectionDivider label="Top News" />
            <NewsSection stories={stories} />
          </Box>
        )}

        <MuiDivider sx={{ mt: 6, mb: 2 }} />
        <Typography variant="caption" color="text.secondary" display="block" textAlign="center">
          Built with OpenWeather & The New York Times APIs.
        </Typography>
      </Container>
    </ThemeProvider>
  );
}
