import { Box, Typography } from "@mui/material";

export default function Stat({ icon, label, value }) {
  return (
    <Box sx={{ p: 1.5, textAlign: "center" }}>
      <Box display="flex" alignItems="center" justifyContent="center" gap={0.5} mb={0.5}>
        {icon}
        <Typography variant="caption" color="text.secondary" textTransform="uppercase">
          {label}
        </Typography>
      </Box>
      <Typography variant="h6" fontWeight={500}>
        {value}
      </Typography>
    </Box>
  );
}
