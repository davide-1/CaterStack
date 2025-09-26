import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#4f46e5' }, // indigo-ish
    secondary: { main: '#06b6d4' } // cyan-ish
  },
  shape: { borderRadius: 12 },
});

export default theme;
