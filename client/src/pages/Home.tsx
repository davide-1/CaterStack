
import { Card, CardContent, Typography, Button, Stack } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import axios from '../utils/axios';

export default function Home() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['health'],
    queryFn: async () => (await axios.get('/api/health')).data,
  });

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>Welcome to CaterStack</Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Build a multi-tenant catering & ordering platform with React + Express + PostgreSQL.
        </Typography>

        <Stack direction="row" spacing={1}>
          <Button variant="contained">Create Tenant</Button>
          <Button variant="outlined">Browse Menus</Button>
        </Stack>

        <Typography variant="caption" display="block" sx={{ mt: 2 }}>
          Server health: {isLoading ? 'loading…' : isError ? 'error' : data?.status}
        </Typography>
      </CardContent>
    </Card>
  );
}
