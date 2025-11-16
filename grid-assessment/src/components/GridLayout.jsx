import React, { useMemo } from 'react';
import { Grid as MuiGrid } from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import GridCell from './GridCell';
import { GRID_SIZE, getRotationFor } from '../core/parsePlacement';

function GridLayout({ placement }) {
    const rows = useMemo(() => {
        const result = [];

        for (let rowIndex = GRID_SIZE - 1; rowIndex >= 0; rowIndex -= 1) {
            result.push(
                <MuiGrid
                    container
                    key={`row-${rowIndex}`}
                    wrap="nowrap"
                    justifyContent="center"
                >
                    {Array.from({ length: GRID_SIZE }).map((_, colIndex) => {
                        const isObjectCell =
                            placement &&
                            placement.x === colIndex &&
                            placement.y === rowIndex;

                        return (
                            <MuiGrid item key={`cell-${rowIndex}-${colIndex}`}>
                                <GridCell isActive={isObjectCell}>
                                    {isObjectCell && (
                                        <RoomIcon
                                            sx={{
                                                transform: `rotate(${getRotationFor(
                                                    placement.direction
                                                )}deg)`,
                                                transition: 'transform 120ms ease-out',
                                            }}
                                        />
                                    )}
                                </GridCell>
                            </MuiGrid>
                        );
                    })}
                </MuiGrid>
            );
        }

        return result;
    }, [placement]);

    return (
        <MuiGrid container direction="column">
            {rows}
        </MuiGrid>
    );
}

export default GridLayout;
