import { useState, useMemo } from "react";
import { Autocomplete, TextField, Box, Typography, Chip } from "@mui/material";
import { topicsData } from "../data/topicsData";

const TitleSelector = ({ selectedTopic, selectedTitle, onTitleChange }) => {
  const [inputValue, setInputValue] = useState("");

  const topicData = topicsData[selectedTopic];

  const options = useMemo(() => {
    if (!topicData) return [];

    const filteredTitles = topicData.titles.filter((title) =>
      title.toLowerCase().includes(inputValue.toLowerCase())
    );

    if (
      inputValue &&
      !filteredTitles.some(
        (title) => title.toLowerCase() === inputValue.toLowerCase()
      )
    ) {
      return [...filteredTitles, inputValue];
    }

    return filteredTitles;
  }, [topicData, inputValue]);

  if (!selectedTopic) {
    return null;
  }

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
        {topicData.question}
      </Typography>
      <Autocomplete
        value={selectedTitle}
        onChange={(event, newValue) => {
          onTitleChange(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        options={options}
        renderOption={(props, option) => {
          const isCustom = !topicData.titles.includes(option);
          return (
            <Box component="li" {...props}>
              {option}
              {isCustom && (
                <Chip
                  label="Custom"
                  size="small"
                  color="secondary"
                  sx={{ ml: 1, borderRadius: "32px" }}
                />
              )}
            </Box>
          );
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select"
            placeholder="Type to search..."
            variant="outlined"
            fullWidth
          />
        )}
      />
    </Box>
  );
};

export default TitleSelector;
