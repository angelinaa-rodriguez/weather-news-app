import { useState } from "react";
import { Grid, Card, CardMedia, CardContent, CardActions, Typography, Button, Box } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function NewsSection({ stories }) {
  const [count, setCount] = useState(5);

  if (!stories) return null;
  if (stories.length === 0) {
    return <Typography color="text.secondary">Add your NYT API key to load top stories.</Typography>;
  }

  return (
    <Box>
      <Grid container spacing={3}>
        {stories.slice(0, count).map((n, i) => {
          const img = (n.media?.[0]?.["media-metadata"] || []).slice(-1)[0]?.url;
          return (
            <Grid item xs={12} sm={6} md={4} key={n.id || i}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                {img && <CardMedia component="img" height="160" image={img} alt="" />}
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="overline" color="primary">
                    {n.section || "News"} · {n.byline?.replace("By ", "") || "NYT"}
                  </Typography>
                  <Typography variant="h6" gutterBottom>{n.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{n.abstract}</Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" href={n.url} target="_blank" rel="noreferrer" endIcon={<OpenInNewIcon />}>
                    Read on NYT
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {stories.length > count && (
        <Box textAlign="center" mt={3}>
          <Button variant="outlined" onClick={() => setCount((c) => c + 5)}>
            Load more stories
          </Button>
        </Box>
      )}
    </Box>
  );
}
