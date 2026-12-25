import {
	convertHslToHex,
	convertHslToRgb,
	convertRgbToHex,
	convertRgbToHsl,
} from 'src/colors/convert';
import { CSS_COLORS } from 'src/colors/css-colors';
import { isCSSColor } from 'src/colors/guards';
import { _applyOpacity, _convertColorToOthers } from 'src/colors/helpers';
import {
	extractAlphaColorValues,
	extractSolidColorValues,
	percentToHex,
} from 'src/colors/utils';
import { isArray, isObject } from 'src/guards/non-primitives';
import { isNumber, isString, isUndefined } from 'src/guards/primitives';
import { clampNumber } from 'src/number/utilities';
import type {
	AlphabetColors,
	ColorForName,
	ColorNameFormat,
	ColorNameInput,
	ColorNameOptions,
	ColorPalette,
	ColorType,
	CSSColor,
	CustomColors,
	Hex6,
	Hex8,
	HSL,
	HSLA,
	RangeTuple,
	RGB,
	RGBA,
	SolidValues,
} from 'src/types/colors';
import type { Maybe } from 'src/types/index';
import type { Percent } from 'src/types/number';
import type { StrictObject } from 'src/types/object';

const UINT32_RANGE = 4294967296;
const DEFAULT_HUE_RANGE: RangeTuple<0, 360> = [0, 360];
const DEFAULT_SATURATION_RANGE: RangeTuple = [45, 95];
const DEFAULT_LIGHTNESS_RANGE: RangeTuple = [30, 72];

/**
 * Checks whether a value is a plain object (`{}` or `Object.create(null)`),
 * excluding built-ins like `Date`, `RegExp`, `Map`, and `Set`.
 */
export function _isPlainObject(value: unknown): value is StrictObject {
	if (!isObject(value)) return false;

	const proto = Object.getPrototypeOf(value);
	return proto === Object.prototype || proto === null;
}

/**
 * Clamps and normalizes a numeric `[min, max]` range.
 */
function _normalizeRange(
	range: Maybe<RangeTuple>,
	fallback: RangeTuple,
	minBound: number,
	maxBound: number
): RangeTuple {
	const [rawMin, rawMax] = range ?? fallback;
	const clampedMin = clampNumber(Math.round(rawMin), minBound, maxBound);
	const clampedMax = clampNumber(Math.round(rawMax), minBound, maxBound);
	return clampedMin <= clampedMax ? [clampedMin, clampedMax] : [clampedMax, clampedMin];
}

/**
 * Engine-agnostic 32-bit MurmurHash3 (x86_32) over UTF-8 bytes encoded directly
 * from Unicode code points. Produces identical 32-bit unsigned hashes across all JS engines.
 */
function _murmur3_32(input: string, seed = 0): number {
	let h1 = seed >>> 0;
	const c1 = 0xcc9e2d51;
	const c2 = 0x1b873593;

	let k1 = 0;
	let shift = 0;
	let byteLength = 0;

	const pushByte = (byte: number): void => {
		k1 |= (byte & 0xff) << shift;
		shift += 8;
		byteLength++;

		if (shift === 32) {
			k1 = Math.imul(k1, c1);
			k1 = (k1 << 15) | (k1 >>> 17);
			k1 = Math.imul(k1, c2);

			h1 ^= k1;
			h1 = (h1 << 13) | (h1 >>> 19);
			h1 = (Math.imul(h1, 5) + 0xe6546b64) | 0;

			k1 = 0;
			shift = 0;
		}
	};

	for (let i = 0; i < input.length; ) {
		const cp = input.codePointAt(i) ?? 0;
		i += cp > 0xffff ? 2 : 1;

		if (cp <= 0x7f) {
			pushByte(cp);
		} else if (cp <= 0x7ff) {
			pushByte(0xc0 | (cp >> 6));
			pushByte(0x80 | (cp & 0x3f));
		} else if (cp <= 0xffff) {
			pushByte(0xe0 | (cp >> 12));
			pushByte(0x80 | ((cp >> 6) & 0x3f));
			pushByte(0x80 | (cp & 0x3f));
		} else {
			pushByte(0xf0 | (cp >> 18));
			pushByte(0x80 | ((cp >> 12) & 0x3f));
			pushByte(0x80 | ((cp >> 6) & 0x3f));
			pushByte(0x80 | (cp & 0x3f));
		}
	}

	if (shift > 0) {
		k1 = Math.imul(k1, c1);
		k1 = (k1 << 15) | (k1 >>> 17);
		k1 = Math.imul(k1, c2);
		h1 ^= k1;
	}

	h1 ^= byteLength;
	h1 ^= h1 >>> 16;
	h1 = Math.imul(h1, 0x85ebca6b);
	h1 ^= h1 >>> 13;
	h1 = Math.imul(h1, 0xc2b2ae35);
	h1 ^= h1 >>> 16;

	return h1 >>> 0;
}

/**
 * Advances a SplitMix32 state and returns an independent unsigned 32-bit integer.
 */
function _nextSplitMix32(state: { value: number }): number {
	state.value = (state.value + 0x9e3779b9) | 0;
	let z = state.value;
	z = Math.imul(z ^ (z >>> 16), 0x85ebca6b);
	z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35);
	return (z ^ (z >>> 16)) >>> 0;
}

/**
 * Maps an unsigned 32-bit integer uniformly into `[min, max]` (inclusive).
 */
function _scaleToRange(u32: number, min: number, max: number): number {
	if (min >= max) return min;

	return min + Math.floor((u32 / UINT32_RANGE) * (max - min + 1));
}

/**
 * Normalizes a user-provided `seed` (`string | number`) into a 32-bit unsigned integer.
 */
function _normalizeSeed(seed?: string | number): number {
	if (isUndefined(seed)) return 0;

	if (isNumber(seed)) {
		if (Number.isInteger(seed) && !Object.is(seed, -0)) {
			return seed >>> 0;
		}

		return _murmur3_32(Object.is(seed, -0) ? '-0' : String(seed), 0);
	}

	return _murmur3_32(String(seed), 0);
}

/**
 * Formats HSL values into the requested color format and optional opacity.
 */
function _formatHslOutput(
	h: number,
	s: number,
	l: number,
	colorType: ColorNameFormat,
	opacity?: Percent
): ColorType {
	const hasOpacity = isNumber(opacity);
	const clampedOpacity = (hasOpacity ? clampNumber(opacity, 0, 100) : 100) as Percent;
	const alpha = Number((clampedOpacity / 100).toFixed(2));

	switch (colorType) {
		case 'hex8':
			return _applyOpacity(convertHslToHex(h, s, l), percentToHex(clampedOpacity));
		case 'rgb': {
			const rgb = convertHslToRgb(h, s, l);
			if (!hasOpacity) return rgb;
			const [r, g, b] = extractSolidColorValues(rgb);
			return `rgba(${r}, ${g}, ${b}, ${alpha})`;
		}
		case 'rgba': {
			const [r, g, b] = extractSolidColorValues(convertHslToRgb(h, s, l));
			return `rgba(${r}, ${g}, ${b}, ${alpha})`;
		}
		case 'hsl':
			return hasOpacity
				? `hsla(${h}, ${s}%, ${l}%, ${alpha})`
				: `hsl(${h}, ${s}%, ${l}%)`;
		case 'hsla':
			return `hsla(${h}, ${s}%, ${l}%, ${alpha})`;

		default: {
			const hex = convertHslToHex(h, s, l);
			return hasOpacity ? _applyOpacity(hex, percentToHex(clampedOpacity)) : hex;
		}
	}
}

/**
 * Extracts `[r, g, b]` tuple from any `ColorType | CSSColor` using only pure color utilities.
 */
function _resolveRgbTuple(rawColor: ColorType | CSSColor): SolidValues {
	const resolved = isCSSColor(rawColor) ? CSS_COLORS[rawColor] : rawColor.trim();
	const converted = _convertColorToOthers(resolved);

	if ('rgba' in converted) {
		const [r, g, b] = extractAlphaColorValues(converted.rgba);
		return [r, g, b];
	}

	return extractSolidColorValues(converted.rgb);
}

/**
 * Formats an existing `ColorType | CSSColor` into the requested output format and optional opacity.
 */
function _formatResolvedColor(
	rawColor: ColorType | CSSColor,
	colorType: ColorNameFormat,
	opacity?: Percent
): ColorType {
	const resolved = isCSSColor(rawColor) ? CSS_COLORS[rawColor] : rawColor;
	const colors = _convertColorToOthers(resolved);

	const hasOpacity = isNumber(opacity);
	const clampedOpacity = (hasOpacity ? clampNumber(opacity, 0, 100) : 100) as Percent;
	const alpha = Number((clampedOpacity / 100).toFixed(2));

	let hex: Hex6;
	let hex8: Hex8;
	let rgb: RGB;
	let rgba: RGBA;
	let hsl: HSL;
	let hsla: HSLA;

	if ('hex8' in colors) {
		const [r, g, b] = extractAlphaColorValues(colors.rgba);
		const [h, s, l] = extractAlphaColorValues(colors.hsla);

		hex = colors.hex8.toUpperCase().slice(0, 7) as Hex6;
		rgb = `rgb(${r}, ${g}, ${b})`;
		hsl = `hsl(${h}, ${s}%, ${l}%)`;

		if (hasOpacity) {
			hex8 = _applyOpacity(hex, percentToHex(clampedOpacity));
			rgba = `rgba(${r}, ${g}, ${b}, ${alpha})`;
			hsla = `hsla(${h}, ${s}%, ${l}%, ${alpha})`;
		} else {
			hex8 = colors.hex8.toUpperCase() as Hex8;
			rgba = colors.rgba;
			hsla = colors.hsla;
		}
	} else {
		const [r, g, b] = extractSolidColorValues(colors.rgb);
		const [h, s, l] = extractSolidColorValues(colors.hsl);

		hex = colors.hex.toUpperCase() as Hex6;
		hex8 = _applyOpacity(hex, percentToHex(clampedOpacity));
		rgb = colors.rgb;
		rgba = `rgba(${r}, ${g}, ${b}, ${alpha})`;
		hsl = colors.hsl;
		hsla = `hsla(${h}, ${s}%, ${l}%, ${alpha})`;
	}

	switch (colorType) {
		case 'hex8':
			return hex8;
		case 'rgb':
			return hasOpacity ? rgba : rgb;
		case 'rgba':
			return rgba;
		case 'hsl':
			return hasOpacity ? hsla : hsl;
		case 'hsla':
			return hsla;

		default:
			return hasOpacity ? hex8 : hex;
	}
}

/**
 * Looks up a character in `alphabetColors` (array of A–Z colors or character record).
 */
function _lookupAlphabetColor(
	char: string,
	alphabetColors: CustomColors | ColorPalette,
	caseSensitive: boolean
): Maybe<ColorType | CSSColor> {
	if (isArray(alphabetColors)) {
		const index = char.toUpperCase().charCodeAt(0) - 65;

		return index >= 0 && index < alphabetColors.length ? alphabetColors[index] : undefined;
	}

	if (char in alphabetColors) {
		return alphabetColors[char];
	}

	if (!caseSensitive) {
		const lower = char.toLowerCase();
		if (lower in alphabetColors) return alphabetColors[lower];

		const upper = char.toUpperCase();
		if (upper in alphabetColors) return alphabetColors[upper];
	}

	return undefined;
}

/**
 * Blends character-mapped colors deterministically across the string using position-weighted RGB mixing
 * combined with a small hash-based perturbation so distinct strings remain distinguishable.
 */
function _resolveAlphabetMappedColor(
	text: string,
	alphabetColors: AlphabetColors,
	caseSensitive: boolean,
	hash: number,
	colorType: ColorNameFormat,
	opacity?: Percent
): Maybe<ColorType> {
	let rSum = 0;
	let gSum = 0;
	let bSum = 0;
	let weightSum = 0;
	let matchCount = 0;
	let index = 0;

	for (const char of text) {
		const mapped = _lookupAlphabetColor(
			char,
			alphabetColors as CustomColors,
			caseSensitive
		);

		if (!isUndefined(mapped)) {
			const [r, g, b] = _resolveRgbTuple(mapped);

			const weight = 1 + ((index + 1) * 7 + ((hash >>> (index % 24)) & 0xf));

			rSum += r * weight;
			gSum += g * weight;
			bSum += b * weight;
			weightSum += weight;
			matchCount++;
		}

		index++;
	}

	if (matchCount === 0 || weightSum === 0) return undefined;

	const r = Math.min(255, Math.max(0, Math.round(rSum / weightSum)));
	const g = Math.min(255, Math.max(0, Math.round(gSum / weightSum)));
	const b = Math.min(255, Math.max(0, Math.round(bSum / weightSum)));

	if (colorType === 'hex' && isUndefined(opacity)) {
		return convertRgbToHex(r, g, b);
	}

	const [h, s, l] = extractSolidColorValues(convertRgbToHsl(r, g, b));
	return _formatHslOutput(Math.round(h), Math.round(s), Math.round(l), colorType, opacity);
}

/**
 * Generates a deterministic color for a single `string | number` value.
 */
function _createNameColor<
	Format extends ColorNameFormat,
	Opacity extends Maybe<Percent> = undefined,
>(value: string | number, options: ColorNameOptions<Format, Opacity>): ColorType {
	const {
		colorType = 'hex',
		opacity,
		seed,
		caseSensitive = true,
		trim = false,
		hueRange,
		saturationRange,
		lightnessRange,
		customColors,
		alphabetColors,
		palette,
	} = options;

	const rawText = isNumber(value)
		? Object.is(value, -0)
			? '-0'
			: String(value)
		: trim
			? value.trim()
			: value;

	const lookupKey = caseSensitive ? rawText : rawText.toLowerCase();

	// 1. Exact custom color mapping
	if (customColors) {
		if (lookupKey in customColors && !isUndefined(customColors[lookupKey])) {
			return _formatResolvedColor(customColors[lookupKey], colorType, opacity);
		}

		if (!caseSensitive) {
			const matchedEntry = Object.entries(customColors).find(
				([key, color]) => !isUndefined(color) && key.toLowerCase() === lookupKey
			);

			if (!isUndefined(matchedEntry?.[1])) {
				return _formatResolvedColor(matchedEntry[1], colorType, opacity);
			}
		}
	}

	// Prefix type tag so string '42' and number 42 remain distinct
	const normalized = isNumber(value) ? `n:${lookupKey}` : `s:${lookupKey}`;
	const numericSeed = _normalizeSeed(seed);
	const primaryHash = _murmur3_32(normalized, numericSeed);

	// 2. Custom palette selection
	if (palette && palette.length > 0) {
		const picked = palette[primaryHash % palette.length];
		return _formatResolvedColor(picked, colorType, opacity);
	}

	// 3. Alphabet / character mapping
	if (alphabetColors) {
		const blended = _resolveAlphabetMappedColor(
			rawText,
			alphabetColors,
			caseSensitive,
			primaryHash,
			colorType,
			opacity
		);

		if (!isUndefined(blended)) return blended;
	}

	// 4. Independent SplitMix32 channels for H, S, L
	const prng = { value: primaryHash };
	const [hueMin, hueMaxRaw] = _normalizeRange(hueRange, DEFAULT_HUE_RANGE, 0, 360);
	const hueMax = hueMin === 0 && hueMaxRaw === 360 ? 359 : hueMaxRaw;
	const [satMin, satMax] = _normalizeRange(saturationRange, DEFAULT_SATURATION_RANGE, 0, 100);
	const [lightMin, lightMax] = _normalizeRange(
		lightnessRange,
		DEFAULT_LIGHTNESS_RANGE,
		0,
		100
	);

	const hue = _scaleToRange(_nextSplitMix32(prng), hueMin, hueMax) % 360;
	const saturation = _scaleToRange(_nextSplitMix32(prng), satMin, satMax);
	const lightness = _scaleToRange(_nextSplitMix32(prng), lightMin, lightMax);

	return _formatHslOutput(hue, saturation, lightness, colorType, opacity);
}

/**
 * Generates deterministic, visually distinct colors from names, numbers, nested arrays, or plain objects while preserving the exact input structure.
 *
 * - Uses an engine-agnostic 32-bit MurmurHash3 + SplitMix32 pipeline over Unicode code points.
 * - Arrays are **not** flattened; nested arrays and plain objects are transformed recursively.
 * - Non-string/non-number primitives (`boolean`, `null`, `undefined`, etc.) and built-in objects (`Date`, `RegExp`, etc.) are preserved unchanged.
 *
 * @param value - A string, number, nested array, or plain object to convert into deterministic colors.
 * @param options - Optional configuration for format, opacity, seeding, ranges, and custom mappings.
 * @returns A deterministic color or recursively transformed structure matching the input shape.
 *
 * @example
 * getColorForName('Nazmul');
 * // => '#219A0E' (Hex6)
 *
 * @example
 * getColorForName('Nazmul', { opacity: 50, seed: 'users' });
 * // => '#...' (Hex8 with 50% opacity)
 *
 * @example
 * getColorForName(['Alice', ['Bob', 42]], { colorType: 'hsl' });
 * // => ['hsl(...)', ['hsl(...)', 'hsl(...)']]
 *
 * @example
 * getColorForName({ firstName: 'Nazmul', age: 34, active: true });
 * // => { firstName: '#...', age: '#...', active: true }
 */
export function getColorForName<
	const Color extends ColorNameInput,
	Format extends ColorNameFormat = 'hex',
	Opacity extends Maybe<Percent> = undefined,
>(
	value: Color,
	options?: ColorNameOptions<Format, Opacity>
): ColorForName<Color, Format, Opacity extends Percent ? true : false> {
	function _transform(input: unknown): unknown {
		if (isNumber(input) || isString(input)) {
			return _createNameColor(input, options ?? {});
		}

		if (isArray(input)) {
			return input.map((item) => _transform(item));
		}

		if (_isPlainObject(input)) {
			return Object.fromEntries(
				Object.entries(input).map(([key, item]) => [key, _transform(item)])
			);
		}

		return input;
	}

	return _transform(value) as ColorForName<
		Color,
		Format,
		Opacity extends Percent ? true : false
	>;
}
