import { Box, Paper, Typography } from "@mui/material";
import { fmtHour, iconUrl } from "../../utils/format";

export default function HourlyForecast({ hourly, timezone = 0 }) {
  if (!hourly || hourly.length === 0) return null;

  return (
    <Box display="flex" gap={1} overflow="auto" pb={1}>
      {hourly.map((h, i) => (
        <Paper key={h.dt} elevation={1} sx={{ p: 1.5, textAlign: "center", minWidth: 80 }}>
          <Typography variant="caption" color="text.secondary">
            {i === 0 ? "Now" : fmtHour(h.dt, timezone)}
          </Typography>
          <Box>
            <img src={iconUrl(h.weather[0].icon)} alt={h.weather[0].description} width={48} />
          </Box>
          <Typography variant="body1" fontWeight={500}>
            {Math.round(h.main.temp)}°
          </Typography>
          <Typography variant="caption" color="primary">
            {Math.round((h.pop || 0) * 100)}%
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
