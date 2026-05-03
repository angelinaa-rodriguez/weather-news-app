import { Typography, Box } from "@mui/material";

export default function Masthead() {
  return (
    <Box textAlign="center" mb={3}>
      <Typography variant="h3" color="primary" fontWeight={700}>
        The Daily Forecast
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Weather & Top Headlines
      </Typography>
    </Box>
  );
}
