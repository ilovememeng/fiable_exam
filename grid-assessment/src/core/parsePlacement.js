const DIRECTIONS = ['NORTH', 'EAST', 'SOUTH', 'WEST'];

export const GRID_SIZE = 5;
const MIN_INDEX = 0;
const MAX_INDEX = GRID_SIZE - 1;

// Returns { ok: true, value } or { ok: false, error }
export function parsePlacement(input) {
    if (!input || !input.trim()) {
        return { ok: false, error: 'Please enter a value.' };
    }

    const value = input.trim().toUpperCase();
    const match = value.match(/^(\d+)\s*,\s*(\d+)\s+([A-Z]+)$/);

    if (!match) {
        return {
            ok: false,
            error: 'Format should look like "1,1 NORTH".',
        };
    }

    const x = Number(match[1]);
    const y = Number(match[2]);
    const direction = match[3];

    if (Number.isNaN(x) || Number.isNaN(y)) {
        return { ok: false, error: 'x and y must be numbers.' };
    }

    if (x < MIN_INDEX || x > MAX_INDEX || y < MIN_INDEX || y > MAX_INDEX) {
        return {
            ok: false,
            error: `x and y must be between ${MIN_INDEX} and ${MAX_INDEX}.`,
        };
    }

    if (!DIRECTIONS.includes(direction)) {
        return {
            ok: false,
            error: `Direction must be one of: ${DIRECTIONS.join(', ')}.`,
        };
    }

    return {
        ok: true,
        value: { x, y, direction },
    };
}

export function getRotationFor(direction) {
    switch (direction) {
        case 'NORTH':
            return 0;
        case 'EAST':
            return 90;
        case 'SOUTH':
            return 180;
        case 'WEST':
            return 270;
        default:
            return 0;
    }
}
