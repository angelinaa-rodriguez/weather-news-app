import { Box, Typography, Paper, Grid } from "@mui/material";
import AirIcon from "@mui/icons-material/Air";
import OpacityIcon from "@mui/icons-material/Opacity";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SpeedIcon from "@mui/icons-material/Speed";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import Stat from "../Stat";
import { fmtTime, iconUrl } from "../../utils/format";

export default function CurrentWeather({ current, location }) {
  if (!current || !location) return null;

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 2 }}>
      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="overline" color="primary">Currently in</Typography>
          <Typography variant="h4" fontWeight={700}>
            {location.name}{location.state ? `, ${location.state}` : ""}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {location.lat.toFixed(3)}°, {location.lon.toFixed(3)}°
          </Typography>
          <Box display="flex" alignItems="center" gap={1} mt={1}>
            <Typography variant="h1" fontWeight={300}>
              {Math.round(current.main.temp)}°
            </Typography>
            <img src={iconUrl(current.weather[0].icon)} alt={current.weather[0].description} width={80} />
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ textTransform: "capitalize" }}>
            {current.weather[0].description}. Feels like {Math.round(current.main.feels_like)}°.
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Grid container columns={2}>
            <Grid item xs={1}>
              <Stat icon={<AirIcon fontSize="small" />} label="Wind" value={`${Math.round(current.wind.speed)} mph`} />
            </Grid>
            <Grid item xs={1}>
              <Stat icon={<OpacityIcon fontSize="small" />} label="Humidity" value={`${current.main.humidity}%`} />
            </Grid>
            <Grid item xs={1}>
              <Stat icon={<SpeedIcon fontSize="small" />} label="Pressure" value={`${current.main.pressure} hPa`} />
            </Grid>
            <Grid item xs={1}>
              <Stat icon={<VisibilityIcon fontSize="small" />} label="Visibility" value={`${(current.visibility / 1609).toFixed(1)} mi`} />
            </Grid>
            <Grid item xs={1}>
              <Stat icon={<WbSunnyIcon fontSize="small" />} label="Sunrise" value={fmtTime(current.sys.sunrise, current.timezone)} />
            </Grid>
            <Grid item xs={1}>
              <Stat icon={<NightsStayIcon fontSize="small" />} label="Sunset" value={fmtTime(current.sys.sunset, current.timezone)} />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Paper>
  );
}
