import { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";

export default function SearchBar({ onSearch, onUseLocation }) {
  const [query, setQuery] = useState("");

  function submit() {
    if (!query.trim()) return;
    onSearch(query);
  }

  return (
    <Box display="flex" gap={1} mb={3} flexWrap="wrap">
      <TextField
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="City, address, or zip code"
        size="small"
        sx={{ flex: 1, minWidth: 200 }}
      />
      <Button variant="contained" onClick={submit}>
        Search
      </Button>
      <Button variant="outlined" startIcon={<MyLocationIcon />} onClick={onUseLocation}>
        My Location
      </Button>
    </Box>
  );
}
