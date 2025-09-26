
import { Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Container, Box, Stack, Button } from '@mui/material';
import Home from './pages/Home';
import About from './pages/About';

export default function App() {
  return (
    <Box minHeight="100vh" display="flex" flexDirection="column">
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>CaterStack</Typography>
          <Stack direction="row" spacing={1}>
            <Button component={Link} to="/" color="inherit">Home</Button>
            <Button component={Link} to="/about" color="inherit">About</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3, flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Container>

      <Box component="footer" sx={{ py: 2, textAlign: 'center', opacity: 0.7 }}>
        <Typography variant="body2">© {new Date().getFullYear()} CaterStack</Typography>
      </Box>
    </Box>
  );
}

