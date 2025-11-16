import React, { useMemo } from 'react';
import { Alert, Box, Typography } from '@mui/material';
import GridLayout from './GridLayout';
import { parsePlacement } from '../core/parsePlacement';

function ObjectGrid({ position }) {
    const trimmed = position ? position.trim() : '';
    const hasValue = trimmed.length > 0;

    const parseResult = useMemo(() => {
        if (!hasValue) {
            return null;
        }
        return parsePlacement(trimmed);
    }, [hasValue, trimmed]);

    if (!hasValue) {
        return (
            <Box>
                <Typography variant="body2" color="text.secondary">
                    Enter something like <strong>1,1 NORTH</strong>.
                </Typography>
                <Box mt={2}>
                    <GridLayout />
                </Box>
            </Box>
        );
    }

    if (!parseResult || !parseResult.ok) {
        const message = parseResult ? parseResult.error : 'Something went wrong.';
        return (
            <Box>
                <Alert severity="error" sx={{ mb: 2 }}>
                    {message}
                </Alert>
                <GridLayout />
            </Box>
        );
    }

    const { x, y, direction } = parseResult.value;

    return (
        <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
                Parsed as: ({x}, {y}) {direction}
            </Typography>
            <GridLayout placement={parseResult.value} />
        </Box>
    );
}

export default ObjectGrid;
