import { Box, Typography, Button, Stack } from "@mui/material";
import { topicOptions } from "../data/topicsData";

const TopicSelector = ({ selectedTopic, onTopicChange }) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h6"
        component="h2"
        sx={{
          mb: 3,
          fontWeight: 500,
          color: "#f8fafc",
          fontSize: "1.1rem",
        }}
      >
        What type of content are you creating?
      </Typography>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {topicOptions.map((topic) => (
          <Button
            key={topic}
            onClick={() => onTopicChange(topic)}
            variant={selectedTopic === topic ? "contained" : "outlined"}
            sx={{
              px: 3,
              py: 1.5,
              borderRadius: 6,
              fontSize: "0.95rem",
              fontWeight: 500,
              textTransform: "none",
              minWidth: "auto",
              ...(selectedTopic === topic
                ? {
                    background:
                      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    color: "#ffffff",
                    border: "none",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "#cbd5e1",
                    border: "1px solid #475569",
                  }),
            }}
          >
            {topic}
          </Button>
        ))}
      </Stack>
    </Box>
  );
};

export default TopicSelector;
