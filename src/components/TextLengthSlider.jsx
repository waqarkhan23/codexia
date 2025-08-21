import { Box, Typography, Slider, TextField } from "@mui/material";

const TextLengthSlider = ({ textLength, onTextLengthChange }) => {
  const handleSliderChange = (event, newValue) => {
    onTextLengthChange(newValue);
  };

  const handleInputChange = (event) => {
    const value = event.target.value === "" ? 100 : Number(event.target.value);
    if (value >= 100 && value <= 1000) {
      onTextLengthChange(value);
    }
  };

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
        Set the number of words for the output text
      </Typography>
      <Box sx={{ px: 2 }}>
        <Slider
          value={textLength}
          onChange={handleSliderChange}
          min={100}
          max={1000}
          step={10}
          marks={[
            { value: 100, label: "100 words" },
            { value: 1000, label: "1000 words" },
          ]}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `${value} words`}
        />
        <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="body2">Exact value:</Typography>
          <TextField
            value={textLength}
            onChange={handleInputChange}
            type="number"
            size="small"
            sx={{ width: 100 }}
          />
          <Typography variant="body2">words</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default TextLengthSlider;
