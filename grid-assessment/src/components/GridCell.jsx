import React from 'react';
import { Box } from '@mui/material';

function GridCell({ children, isActive }) {
    return (
        <Box
            sx={{
                width: 56,
                height: 56,
                border: '1px solid #ddd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isActive ? 'rgba(25,118,210,0.08)' : 'background.paper',
            }}
        >
            {children}
        </Box>
    );
}

export default GridCell;
