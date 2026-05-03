import { Box, Typography, Divider } from "@mui/material";
import { fmtDay, iconUrl } from "../../utils/format";

export default function DailyForecast({ daily, timezone = 0 }) {
  if (!daily || daily.length === 0) return null;

  return (
    <Box>
      {daily.map((d, i) => (
        <Box key={d.date}>
          <Box display="flex" alignItems="center" gap={2} py={1}>
            <Typography variant="body1" fontWeight={500} sx={{ width: 80 }}>
              {i === 0 ? "Today" : fmtDay(d.dt, timezone)}
            </Typography>
            <img src={iconUrl(d.icon)} alt={d.desc} width={40} />
            <Typography variant="body2" color="text.secondary" sx={{ flex: 1, textTransform: "capitalize" }}>
              {d.desc}
            </Typography>
            <Typography variant="body1" fontWeight={600}>{Math.round(d.max)}°</Typography>
            <Typography variant="body1" color="text.secondary">{Math.round(d.min)}°</Typography>
          </Box>
          {i < daily.length - 1 && <Divider />}
        </Box>
      ))}
    </Box>
  );
}
