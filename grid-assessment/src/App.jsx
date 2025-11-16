import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import ObjectGrid from './components/ObjectGrid';

function App() {
  const [value, setValue] = useState('1,1 NORTH');

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h5" gutterBottom>
        Object placement grid
      </Typography>

      <Paper sx={{ p: 3 }}>
        <TextField
          label='Input (for example "1,1 NORTH")'
          fullWidth
          size="small"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />

        <Box mt={3}>
          <ObjectGrid position={value} />
        </Box>
      </Paper>
    </Container>
  );
}

export default App;
