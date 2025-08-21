import { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";
import TopicSelector from "./components/TopicSelector";
import TitleSelector from "./components/TitleSelector";
import TextLengthSlider from "./components/TextLengthSlider";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#6366f1",
      light: "#818cf8",
      dark: "#4f46e5",
    },
    secondary: {
      main: "#8b5cf6",
      light: "#a78bfa",
      dark: "#7c3aed",
    },
    background: {
      default: "#1a1a1a",
      paper: "#2a2a2a",
    },
    text: {
      primary: "#ffffff",
      secondary: "#b3b3b3",
    },
    divider: "#404040",
  },
  typography: {
    h4: {
      fontWeight: 600,
      color: "#ffffff",
    },
    h6: {
      fontWeight: 500,
      color: "#ffffff",
    },
    body1: {
      color: "#ffffff",
    },
    body2: {
      color: "#b3b3b3",
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "#2a2a2a",
          border: "1px solid #404040",
        },
      },
    },
  },
});

function App() {
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");
  const [textLength, setTextLength] = useState(500);

  const handleTopicChange = (topic) => {
    setSelectedTopic(topic);
    setSelectedTitle("");
  };

  const handleSubmit = () => {
    alert(
      `Topic: ${selectedTopic}\nTitle: ${selectedTitle}\nText Length: ${textLength} words`
    );
  };

  const isFormComplete = selectedTopic && selectedTitle;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#1a1a1a",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 3,
              backgroundColor: "#2a2a2a",
            }}
          >
            <Typography
              variant="h4"
              component="h1"
              align="center"
              sx={{
                mb: 4,
                color: "#ffffff",
                fontWeight: 500,
              }}
            >
              What type of content are you creating?
            </Typography>

            <TopicSelector
              selectedTopic={selectedTopic}
              onTopicChange={handleTopicChange}
            />

            <TitleSelector
              selectedTopic={selectedTopic}
              selectedTitle={selectedTitle}
              onTitleChange={setSelectedTitle}
            />

            {selectedTopic && (
              <TextLengthSlider
                textLength={textLength}
                onTextLengthChange={setTextLength}
              />
            )}

            {isFormComplete && (
              <Box sx={{ mt: 4, textAlign: "center" }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleSubmit}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                  }}
                >
                  Generate Content
                </Button>
              </Box>
            )}
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
