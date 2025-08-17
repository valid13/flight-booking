import { createTheme } from "@mui/material";
import type {} from "@mui/x-date-pickers/themeAugmentation";

export default createTheme({
  colorSchemes: {
    dark: true,
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.palette.mode === "light" ? { backgroundColor: "#fff" } : {},
      },
    },
    MuiPickersOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.palette.mode === "light" ? { backgroundColor: "#fff" } : {},
      },
    },
  },
});
