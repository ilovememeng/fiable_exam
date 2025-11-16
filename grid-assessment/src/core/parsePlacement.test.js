import { parsePlacement } from './parsePlacement';

describe('parsePlacement', () => {
    test('parses a valid input', () => {
        const result = parsePlacement('1,1 NORTH');
        expect(result.ok).toBe(true);
        expect(result.value).toEqual({
            x: 1,
            y: 1,
            direction: 'NORTH',
        });
    });

    test('handles spaces and lowercase', () => {
        const result = parsePlacement('  2 , 3   south ');
        expect(result.ok).toBe(true);
        expect(result.value).toEqual({
            x: 2,
            y: 3,
            direction: 'SOUTH',
        });
    });

    test('rejects out-of-range coordinates', () => {
        const result = parsePlacement('7,1 NORTH');
        expect(result.ok).toBe(false);
        expect(result.error).toMatch(/between 0 and 4/);
    });

    test('rejects bad format', () => {
        const result = parsePlacement('1-1 NORTH');
        expect(result.ok).toBe(false);
    });

    test('rejects invalid direction', () => {
        const result = parsePlacement('1,1 UP');
        expect(result.ok).toBe(false);
        expect(result.error).toMatch(/Direction/);
    });

    test('handles empty input', () => {
        const result = parsePlacement('');
        expect(result.ok).toBe(false);
    });
});
