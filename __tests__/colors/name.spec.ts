import { ALPHABET_COLOR_PALETTE } from 'src/colors/constants';
import { getColorForName } from 'src/colors/name';
import { describe, expect, it } from 'vitest';

describe('getColorForName', () => {
	it('generates deterministic Hex6 colors by default', () => {
		const c1 = getColorForName('Nazmul');
		const c2 = getColorForName('Nazmul');
		expect(c1).toBe(c2);
		expect(c1).toMatch(/^#[0-9A-F]{6}$/i);
	});

	it('produces distinct colors for similar strings and numbers', () => {
		const values = ['Alice', 'Alicia', 'user1', 'user2', 'user3', 0, -0, 42, '42'];
		const colors = values.map((v) => getColorForName(v));
		const uniqueColors = new Set(colors);
		expect(uniqueColors.size).toBe(values.length);
	});

	it('preserves nested arrays without flattening and processes plain objects recursively', () => {
		const now = new Date('2026-01-01T00:00:00.000Z');
		const result = getColorForName({
			name: 'Nazmul',
			age: 34,
			active: true,
			nothing: null,
			createdAt: now,
			tags: ['admin', ['editor', 101]],
		});

		expect(result.name).toMatch(/^#[0-9A-F]{6}$/i);
		expect(result.age).toMatch(/^#[0-9A-F]{6}$/i);
		expect(result.active).toBe(true);
		expect(result.nothing).toBeNull();
		expect(result.createdAt).toBe(now);
		expect(Array.isArray(result.tags)).toBe(true);
		expect(Array.isArray(result.tags[1])).toBe(true);
		expect(result.tags[0]).toMatch(/^#[0-9A-F]{6}$/i);
		expect(result.tags[1][0]).toMatch(/^#[0-9A-F]{6}$/i);
		expect(result.tags[1][1]).toMatch(/^#[0-9A-F]{6}$/i);
	});

	it('supports opacity and colorType options', () => {
		expect(getColorForName('Nazmul', { opacity: 50 })).toMatch(/^#[0-9A-F]{6}80$/i);
		expect(getColorForName('Nazmul', { colorType: 'hex8' })).toMatch(/^#[0-9A-F]{8}$/i);
		expect(getColorForName('Nazmul', { colorType: 'rgb' })).toMatch(
			/^rgb\(\d{1,3}, \d{1,3}, \d{1,3}\)$/
		);
		expect(getColorForName('Nazmul', { colorType: 'rgb', opacity: 50 })).toMatch(
			/^rgba\(\d{1,3}, \d{1,3}, \d{1,3}, 0\.5\)$/
		);
		expect(getColorForName('Nazmul', { colorType: 'hsl' })).toMatch(
			/^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/
		);
		expect(getColorForName('Nazmul', { colorType: 'hsl', opacity: 25 })).toMatch(
			/^hsla\(\d{1,3}, \d{1,3}%, \d{1,3}%, 0\.25\)$/
		);
	});

	it('supports string and number seeds deterministically', () => {
		const base = getColorForName('Alice');
		const seedA = getColorForName('Alice', { seed: 'app-v1' });
		const seedB = getColorForName('Alice', { seed: 'app-v1' });
		const seedNum = getColorForName('Alice', { seed: 42 });

		expect(seedA).toBe(seedB);
		expect(seedA).not.toBe(base);
		expect(seedNum).not.toBe(base);
		expect(seedNum).not.toBe(seedA);
	});

	it('supports caseSensitive and trim options', () => {
		expect(getColorForName('Alice', { caseSensitive: true })).not.toBe(
			getColorForName('alice', { caseSensitive: true })
		);
		expect(getColorForName('Alice', { caseSensitive: false })).toBe(
			getColorForName('alice', { caseSensitive: false })
		);
		expect(getColorForName('  Alice  ', { trim: true })).toBe(
			getColorForName('Alice', { trim: true })
		);
	});

	it('supports customColors, palette, and alphabetColors mappings', () => {
		expect(
			getColorForName('admin', {
				customColors: { admin: 'crimson' },
				opacity: 50,
			})
		).toBe('#DC143C80');

		const palette = ['#112233', '#445566', '#778899'] as const;
		const picked = getColorForName('Nazmul', { palette });
		expect(palette).toContain(picked);

		const ab = getColorForName('ab', { alphabetColors: ALPHABET_COLOR_PALETTE });
		const ba = getColorForName('ba', { alphabetColors: ALPHABET_COLOR_PALETTE });
		expect(ab).toMatch(/^#[0-9A-F]{6}$/i);
		expect(ab).not.toBe(ba);
	});

	it('respects hueRange, saturationRange, and lightnessRange', () => {
		const hsl = getColorForName('Ocean', {
			colorType: 'hsl',
			hueRange: [190, 220],
			saturationRange: [60, 70],
			lightnessRange: [40, 50],
		});
		const match = hsl.match(/^hsl\((\d+), (\d+)%, (\d+)%\)$/);
		expect(match).not.toBeNull();
		const [, h, s, l] = match!.map(Number);
		expect(h).toBeGreaterThanOrEqual(190);
		expect(h).toBeLessThanOrEqual(220);
		expect(s).toBeGreaterThanOrEqual(60);
		expect(s).toBeLessThanOrEqual(70);
		expect(l).toBeGreaterThanOrEqual(40);
		expect(l).toBeLessThanOrEqual(50);
	});
});
