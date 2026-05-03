import { Divider, Typography } from "@mui/material";

export default function SectionDivider({ label }) {
  return (
    <Divider sx={{ my: 3 }}>
      <Typography variant="overline" color="text.secondary">
        {label}
      </Typography>
    </Divider>
  );
}
