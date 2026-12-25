import { convertColorCode } from 'src/colors/convert';
import { CSS_COLORS } from 'src/colors/css-colors';
import { isCSSColor, isHex6, isHex8, isHSL, isHSLA, isRGB, isRGBA } from 'src/colors/guards';
import { _convertColorToOthers } from 'src/colors/helpers';
import { generateRandomHSLColor } from 'src/colors/random';
import {
	extractAlphaColorValues,
	extractSolidColorValues,
	percentToHex,
} from 'src/colors/utils';
import { clampNumber } from 'src/number/utilities';
import type {
	Analogous,
	ColorComponents,
	ColorType,
	ColorWithComponents,
	CSSColor,
	Hex6,
	Hex8,
	HSL,
	HSLA,
	HslAdjustmentOptions,
	HslOptions,
	Loose360,
	Positive360,
	RGB,
	RGBA,
	Tetrad,
	Triad,
} from 'src/types/colors';
import type { Percent } from 'src/types/number';

/**
 * @class Represents a color in {@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL}, and {@link HSLA} formats.
 *
 * @remarks
 * - Instance methods allow transforming, adjusting, and deriving new colors.
 * - Static methods provide format validation and type-guard–style checks for supported color representations.
 *
 * @property `hex`  - {@link Hex6 Hex} color representation (without alpha).
 * @property `hex8` - {@link Hex8} color representation including alpha.
 * @property `rgb`  - {@link RGB} color representation (without alpha).
 * @property `rgba` - {@link RGBA} color representation including alpha.
 * @property `hsl`  - {@link HSL} color representation (without alpha).
 * @property `hsla` - {@link HSLA} color representation including alpha.
 */
export class Color {
	/** {@link Hex6 Hex} color representation (without alpha). */
	readonly hex: Hex6;
	/** {@link Hex8} color representation including alpha. */
	readonly hex8: Hex8;
	/** {@link RGB} color representation (without alpha). */
	readonly rgb: RGB;
	/** {@link RGBA} color representation including alpha. */
	readonly rgba: RGBA;
	/** {@link HSL} color representation (without alpha). */
	readonly hsl: HSL;
	/** {@link HSLA} color representation including alpha. */
	readonly hsla: HSLA;

	/**
	 * * Creates a new `Color` instance with a random color and automatically converts the generated color to all other supported formats: {@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL}, and {@link HSLA}.
	 *
	 * @description
	 * The `Color` class generates a random color in six common color representations:
	 * - {@link Hex6 Hex} (e.g., `#ff5733`)
	 * - {@link Hex8} (Hex with opacity, e.g., `#ff573380`)
	 * - {@link RGB} (e.g., `rgb(255, 87, 51)`)
	 * - {@link RGBA} (e.g., `rgba(255, 87, 51, 1)`)
	 * - {@link HSL} (e.g., `hsl(14, 100%, 60%)`)
	 * - {@link HSLA} (e.g., `hsla(14, 100%, 60%, 1)`)
	 *
	 * @remarks
	 * - Instance methods allow transforming, adjusting, and deriving new colors.
	 * - Static methods provide format validation and type-guard–style checks for supported color representations.
	 *
	 * @example
	 * // Generate a random color
	 * const randomColor = new Color();
	 * console.log(randomColor.hex, randomColor.rgb, randomColor.hsl);
	 *
	 * @returns Instance of `Color`.
	 */
	constructor();

	/**
	 * * Creates a new `Color` instance with the input color and automatically converts it to all other supported formats: {@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL}, and {@link HSLA}.
	 *
	 * @description
	 * The `Color` class allows seamless transformation between six common color representations:
	 * - {@link Hex6 Hex} (e.g., `#ff5733`)
	 * - {@link Hex8} (Hex with opacity, e.g., `#ff573380`)
	 * - {@link RGB} (e.g., `rgb(255, 87, 51)`)
	 * - {@link RGBA} (e.g., `rgba(255, 87, 51, 1)`)
	 * - {@link HSL} (e.g., `hsl(14, 100%, 60%)`)
	 * - {@link HSLA} (e.g., `hsla(14, 100%, 60%, 1)`)
	 *
	 * You can create a color from any of these formats, and the class will populate the rest.
	 *
	 * @remarks
	 * - Instance methods allow transforming, adjusting, and deriving new colors.
	 * - Static methods provide format validation and type-guard–style checks for supported color representations.
	 *
	 * @param color - A color string in any supported format (`Hex`, `Hex8`, `RGB`, `RGBA`, `HSL`, or `HSLA`) to convert in all other formats (includes the current format).
	 *
	 * @example
	 * // Convert an existing Hex color to all other formats
	 * const color = new Color("#ff5733");
	 * console.log(color.rgb); // 'rgb(255, 87, 51)'
	 * console.log(color.hsl); // 'hsl(14, 100%, 60%)'
	 * console.log(color.rgba); // 'rgba(255, 87, 51, 1)'
	 * console.log(color.hsla); // 'hsla(14, 100%, 60%, 1)'
	 * console.log(color.hex8); // '#FF5733FF'
	 *
	 * @example
	 * // Handle a color with alpha
	 * const alphaColor = new Color("rgba(255, 0, 0, 0.5)");
	 * console.log(alphaColor.hex8); // '#FF000080'
	 * console.log(alphaColor.hsla); // 'hsla(0, 100%, 50%, 0.5)'
	 *
	 * @returns Instance of `Color`.
	 */
	constructor(color: ColorType);

	/**
	 * * Creates a new `Color` instance using a standard (CSS) named color and automatically converts it to all other supported formats: {@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL}, and {@link HSLA}.
	 *
	 * @description
	 * This allows you to use any valid named color from standard `150+` CSS color names (e.g., `"red"`, `"blue"`, `"rebeccapurple"`)
	 *
	 * @param color - A named color string from standard `150+` CSS color names ({@link CSSColor}).
	 *
	 * @remarks
	 * - Instance methods allow transforming, adjusting, and deriving new colors.
	 * - Static methods provide format validation and type-guard–style checks for supported color representations.
	 *
	 * @example
	 * // Using a CSS named color
	 * const sky = new Color("skyblue");
	 * console.log(sky.hex); // '#87CEEB'
	 * console.log(sky.rgba); // 'rgba(135, 206, 235, 1)'
	 *
	 * @returns Instance of `Color`.
	 */
	constructor(color: CSSColor);

	/**
	 * * Creates a new `Color` instance and automatically converts the input color to all other supported formats: {@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL}, and {@link HSLA}.
	 *
	 * @description
	 * The `Color` class allows seamless transformation between six common color representations:
	 * - {@link Hex6 Hex} (e.g., `#ff5733`)
	 * - {@link Hex8} (Hex with opacity, e.g., `#ff573380`)
	 * - {@link RGB} (e.g., `rgb(255, 87, 51)`)
	 * - {@link RGBA} (e.g., `rgba(255, 87, 51, 1)`)
	 * - {@link HSL} (e.g., `hsl(14, 100%, 60%)`)
	 * - {@link HSLA} (e.g., `hsla(14, 100%, 60%, 1)`)
	 *
	 * You can create a color from any of these formats, and the class will populate the rest.
	 * If no color is passed, a random color will be generated.
	 *
	 * @remarks
	 * - Instance methods allow transforming, adjusting, and deriving new colors.
	 * - Static methods provide format validation and type-guard–style checks for supported color representations.
	 *
	 * @param color - An optional input color string in any supported format (`Hex`, `Hex8`, `RGB`, `RGBA`, `HSL`, or `HSLA`) or a named color string from standard `150+` CSS color names ({@link CSSColor}) to convert in all other (includes the current format) formats.
	 *
	 * @example
	 * // Convert an existing Hex color to all other formats
	 * const color = new Color("#ff5733");
	 * console.log(color.rgb); // 'rgb(255, 87, 51)'
	 * console.log(color.hsl); // 'hsl(14, 100%, 60%)'
	 * console.log(color.rgba); // 'rgba(255, 87, 51, 1)'
	 * console.log(color.hsla); // 'hsla(14, 100%, 60%, 1)'
	 * console.log(color.hex8); // '#FF5733FF'
	 *
	 * @example
	 * // Handle a color with alpha
	 * const alphaColor = new Color("rgba(255, 0, 0, 0.5)");
	 * console.log(alphaColor.hex8); // '#FF000080'
	 * console.log(alphaColor.hsla); // 'hsla(0, 100%, 50%, 0.5)'
	 *
	 * @example
	 * // Generate a random color
	 * const randomColor = new Color();
	 * console.log(randomColor.hex, randomColor.rgb, randomColor.hsl);
	 *
	 * @example
	 * // Using a CSS named color
	 * const sky = new Color("skyblue");
	 * console.log(sky.hex); // '#87CEEB'
	 * console.log(sky.rgba); // 'rgba(135, 206, 235, 1)'
	 *
	 * @returns Instance of `Color`.
	 */
	constructor(color?: ColorType | CSSColor);

	/**
	 * * Creates a new `Color` instance and automatically converts the input color to all other supported formats: {@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL}, and {@link HSLA}.
	 *
	 * @param color - An optional input color string in any supported format (`Hex`, `Hex8`, `RGB`, `RGBA`, `HSL`, or `HSLA`) or a named color string from standard `150+` CSS color names ({@link CSSColor}) to convert in all other (includes the current format) formats.
	 */
	constructor(color?: ColorType | CSSColor) {
		if (color) {
			const $color = color.trim();

			if (Color.isCSSColor($color)) {
				const { hex, hex8, rgb, rgba, hsl, hsla } = new Color(CSS_COLORS[$color]);

				this.hex = hex;
				this.hex8 = hex8;
				this.rgb = rgb;
				this.rgba = rgba;
				this.hsl = hsl;
				this.hsla = hsla;
			} else {
				const colors = _convertColorToOthers($color);

				if ('hex8' in colors) {
					const [r, g, b, rA] = extractAlphaColorValues(colors.rgba);
					const [h, s, l, hA] = extractAlphaColorValues(colors.hsla);

					this.hex = colors.hex8.toUpperCase().slice(0, 7) as Hex6;
					this.hex8 = colors.hex8.toUpperCase() as Hex8;
					this.rgb = `rgb(${r}, ${g}, ${b})`;
					this.rgba = `rgba(${r}, ${g}, ${b}, ${rA})`;
					this.hsl = `hsl(${h}, ${s}%, ${l}%)`;
					this.hsla = `hsla(${h}, ${s}%, ${l}%, ${hA})`;
				} else {
					this.hex = colors.hex.toUpperCase() as Hex6;
					this.hex8 = this.#hex6ToHex8(colors.hex);
					this.rgb = colors.rgb;
					this.rgba = this.#rgbToRGBA(colors.rgb);
					this.hsl = colors.hsl;
					this.hsla = this.#hslToHSLA(colors.hsl);
				}
			}
		} else {
			const hsl = generateRandomHSLColor();
			const { hex, rgb } = convertColorCode(hsl);

			this.hex = hex.toUpperCase() as Hex6;
			this.hex8 = this.#hex6ToHex8(hex);
			this.rgb = rgb;
			this.rgba = this.#rgbToRGBA(rgb);
			this.hsl = hsl;
			this.hsla = this.#hslToHSLA(hsl);
		}
	}

	/** Iterates over the color representations (`Hex`, `RGB`, `HSL`). */
	*[Symbol.iterator]() {
		yield this.hex;
		yield this.hex8;
		yield this.rgb;
		yield this.rgba;
		yield this.hsl;
		yield this.hsla;
	}

	/**
	 * Allows the color to be used in string and number contexts.
	 * @param hint The hint to determine the conversion type.
	 */
	[Symbol.toPrimitive](hint: string) {
		if (hint === 'string') {
			return this.hex8;
		} else if (hint === 'number') {
			const hex = this.hex8.endsWith('FF') ? this.hex : this.hex8;

			return parseInt(hex.replace('#', '0x'), 16);
		}

		return this;
	}

	get [Symbol.toStringTag](): string {
		return this.hex8;
	}

	get [Symbol.isConcatSpreadable](): boolean {
		return true;
	}

	/**
	 * @private Convert `Hex6` color format to `Hex8` by applying `100%` opacity.
	 * @param hex `Hex6` color to convert to `Hex8`.
	 */
	#hex6ToHex8(hex: Hex6): Hex8 {
		return `${hex.toUpperCase()}${percentToHex(100)}` as Hex8;
	}

	/**
	 * @private Convert `RGB` color format to `RGBA`.
	 * @param rgb `RGB` color to convert to `RGBA`.
	 */
	#rgbToRGBA(rgb: RGB): RGBA {
		const [r, g, b] = extractSolidColorValues(rgb);
		return `rgba(${r}, ${g}, ${b}, 1)`;
	}

	/**
	 * @private Convert `HSL` color format to `HSLA`.
	 * @param hsl `HSL` color to convert to `HSLA`.
	 */
	#hslToHSLA(hsl: HSL): HSLA {
		const [h, s, l] = extractSolidColorValues(hsl);
		return `hsla(${h}, ${s}%, ${l}%, 1)`;
	}

	/**
	 * @private Create a new `Color` instance from HSL values.
	 * @param h Hue
	 * @param s Saturation
	 * @param l Lightness
	 * @param a Alpha (Opacity between 0-1)
	 * @returns Returns new `Color` instance
	 */
	#fromHslValues(h: number, s: number, l: number, a: number): Color {
		const nH = ((h % 360) + 360) % 360;
		const cS = clampNumber(s, 0, 100);
		const cL = clampNumber(l, 0, 100);
		const cA = parseFloat(clampNumber(a, 0, 1).toFixed(2));

		return new Color(`hsla(${nH}, ${cS}%, ${cL}%, ${cA})`);
	}

	/**
	 * @instance Extracts numeric color components for the specified format (`rgb`, `rgba`, `hsl`, or `hsla`).
	 *
	 * @param format - Target color format to extract components from. Defaults to `'rgb'`.
	 * @returns A 3-element tuple (`[number, number, number]`) for `'rgb'` / `'hsl'`, or a 4-element tuple (`[number, number, number, number]`) for `'rgba'` / `'hsla'`.
	 *
	 * @example
	 * const color = new Color('rgba(255, 87, 51, 0.5)');
	 * color.components();       // [255, 87, 51]
	 * color.components('rgba'); // [255, 87, 51, 0.5]
	 * color.components('hsl');  // [11, 100, 60]
	 */
	components<F extends ColorWithComponents = 'rgb'>(format?: F): ColorComponents<F> {
		switch (format) {
			case 'hsl':
				return extractSolidColorValues(this.hsl) as ColorComponents<F>;
			case 'hsla':
				return extractAlphaColorValues(this.hsla) as ColorComponents<F>;
			case 'rgba':
				return extractAlphaColorValues(this.rgba) as ColorComponents<F>;

			default:
				return extractSolidColorValues(this.rgb) as ColorComponents<F>;
		}
	}

	/**
	 * @instance Sets the opacity of this color to the given **absolute** percentage and returns a new instance.
	 *
	 * @remarks
	 * - This is an **absolute setter**: passing `50` means "set opacity to exactly 50%", regardless of the current opacity.
	 * - For solid colors ({@link Hex6}/{@link RGB}/{@link HSL}): Adds an alpha channel with the specified opacity.
	 * - For alpha colors ({@link Hex8}/{@link RGBA}/{@link HSLA}): Replaces the existing alpha channel.
	 *
	 * @param opacity - A number between `0-100` representing the opacity percentage.
	 * @returns A new instance of `Color` containing all color formats with the applied opacity.
	 *
	 * @example
	 * const color = new Color("#ff0000");
	 * const alpha50 = color.applyOpacity(50); // 50% opacity
	 * console.log(alpha50.rgba); // rgba(255, 0, 0, 0.5)
	 *
	 * @example
	 * const alphaColor = new Color("#ff000080"); // Color with 50% opacity
	 * const alpha75 = alphaColor.applyOpacity(75); // Change to 75% opacity
	 * console.log(alpha75.hex8); // #FF0000BF
	 */
	applyOpacity(opacity: Percent): Color {
		const [h, s, l] = extractSolidColorValues(this.hsl);

		return this.#fromHslValues(h, s, l, opacity / 100);
	}

	/**
	 * @instance Darkens the color by **subtracting** the given percentage points from the current lightness in HSL space.
	 *
	 * @remarks
	 * - This is a **relative adjustment**: passing `20` means "reduce lightness by 20 percentage points" from its current value.
	 * - Lightness is clamped to `0%` at minimum.
	 * - The original alpha (opacity) is preserved in the returned color.
	 *
	 * @param percent - The percentage points to subtract from lightness (`0–100`).
	 * @returns A new `Color` instance with the reduced lightness.
	 *
	 * @example
	 * const blue = new Color("#0000ff"); // hsl(240, 100%, 50%)
	 * const darkerBlue = blue.applyDarkness(20);
	 * console.log(darkerBlue.hsl); // hsl(240, 100%, 30%)
	 */
	applyDarkness(percent: Percent): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(h, s, l - percent, a);
	}

	/**
	 * @instance Lightens the color by **adding** the given percentage points to the current lightness in HSL space.
	 *
	 * @remarks
	 * - This is a **relative adjustment**: passing `30` means "increase lightness by 30 percentage points" from its current value.
	 * - Lightness is clamped to `100%` at maximum.
	 * - The original alpha (opacity) is preserved in the returned color.
	 *
	 * @param percent - The percentage points to add to lightness (`0–100`).
	 * @returns A new `Color` instance with the increased lightness.
	 *
	 * @example
	 * const green = new Color("#008000"); // hsl(120, 100%, 25.1%)
	 * const lighterGreen = green.applyBrightness(30);
	 * console.log(lighterGreen.hsl); // hsl(120, 100%, 55.1%)
	 */
	applyBrightness(percent: Percent): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(h, s, l + percent, a);
	}

	/**
	 * @instance Desaturates the color by **subtracting** the given percentage points from the current saturation in HSL space.
	 *
	 * @remarks
	 * - This is a **relative adjustment**: passing `50` means "reduce saturation by 50 percentage points" from its current value.
	 * - Saturation is clamped to `0%` at minimum (fully desaturated / grayscale).
	 * - The original alpha (opacity) is preserved in the returned color.
	 *
	 * @param percent - The percentage points to subtract from saturation (`0–100`).
	 * @returns A new `Color` instance with the reduced saturation.
	 *
	 * @example
	 * const pink = new Color("#ff69b4"); // hsl(330, 100%, 70.59%)
	 * const dullPink = pink.applyDullness(50);
	 * console.log(dullPink.hsl); // hsl(330, 50%, 70.59%)
	 */
	applyDullness(percent: Percent): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(h, s - percent, l, a);
	}

	/**
	 * @instance Saturates the color by **adding** the given percentage points to the current saturation in HSL space.
	 *
	 * @remarks
	 * - This is a **relative adjustment**: passing `25` means "increase saturation by 25 percentage points" from its current value.
	 * - Saturation is clamped to `100%` at maximum.
	 * - The original alpha (opacity) is preserved in the returned color.
	 *
	 * @param percent - The percentage points to add to saturation (`0–100`).
	 * @returns A new `Color` instance with the increased saturation.
	 *
	 * @example
	 * const muted = new Color("hsl(210, 40%, 50%)");
	 * const vivid = muted.applySaturation(30);
	 * console.log(vivid.hsl); // hsl(210, 70%, 50%)
	 */
	applySaturation(percent: Percent): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(h, s + percent, l, a);
	}

	/**
	 * @instance Rotates the color's hue by the given number of degrees around the HSL color wheel.
	 *
	 * @remarks
	 * - Positive values rotate clockwise; negative values rotate counter-clockwise.
	 * - Hue automatically wraps modulo `360°`.
	 * - Saturation, lightness, and the original alpha (opacity) are preserved.
	 *
	 * @param degrees - The angle in degrees to rotate the hue by (can be positive or negative).
	 * @returns A new `Color` instance with the rotated hue.
	 *
	 * @example
	 * const red = new Color("#ff0000"); // hsl(0, 100%, 50%)
	 * const green = red.rotateHue(120);
	 * console.log(green.hsl); // hsl(120, 100%, 50%)
	 *
	 * const magenta = red.rotateHue(-60);
	 * console.log(magenta.hsl); // hsl(300, 100%, 50%)
	 */
	rotateHue(degrees: Loose360): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(h + degrees, s, l, a);
	}

	/**
	 * @instance Sets absolute HSL channels (`hue`, `saturation`, and/or `lightness`) in a single operation.
	 *
	 * @remarks
	 * - This is an **absolute setter**: unspecified channels retain their current values.
	 * - `hue` wraps modulo `360°`; `saturation` and `lightness` are clamped to `0–100%`.
	 * - More efficient than chaining separate channel adjustments since it creates only one `Color` instance.
	 * - The original alpha (opacity) is preserved.
	 *
	 * @param options - Object specifying absolute `hue`, `saturation`, and/or `lightness` values.
	 * @returns A new `Color` instance with the updated HSL channels.
	 *
	 * @example
	 * const base = new Color("#3498db");
	 * const updated = base.setHsl({ saturation: 80, lightness: 45 });
	 */
	setHsl(options: HslOptions): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(
			options.hue ?? h,
			options.saturation ?? s,
			options.lightness ?? l,
			a
		);
	}

	/**
	 * @instance Relatively adjusts one or more HSL channels (`hue`, `saturation`, and/or `lightness`) in a single operation.
	 *
	 * @remarks
	 * - This is a **relative adjustment**: each provided value is added to the current channel.
	 * - `hue` wraps modulo `360°`; `saturation` and `lightness` are clamped to `0–100%`.
	 * - More efficient than chaining `rotateHue`, `applyBrightness`/`applyDarkness`, and `applySaturation`/`applyDullness` separately.
	 * - The original alpha (opacity) is preserved.
	 *
	 * @param options - Object specifying relative `hue` (degrees), `saturation`, and/or `lightness` deltas.
	 * @returns A new `Color` instance with the adjusted HSL channels.
	 *
	 * @example
	 * const base = new Color("#3498db");
	 * const shifted = base.adjustHsl({ hue: 30, saturation: 10, lightness: -15 });
	 */
	adjustHsl(options: HslAdjustmentOptions): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		return this.#fromHslValues(
			h + (options.hue ?? 0),
			s + (options.saturation ?? 0),
			l + (options.lightness ?? 0),
			a
		);
	}

	/**
	 * @instance Softens the color toward white by **proportionally** reducing saturation and increasing lightness.
	 *
	 * @remarks
	 * - This is a **proportional blend**: passing `40` means "move 40% of the *remaining distance* toward pure white".
	 * - Unlike {@link applyBrightness} or {@link applyDullness}, the effect scales relative to the current distance from white, producing a natural pastel/tint effect.
	 * - This creates a soft UI-like white shade effect (similar to some UI libraries' light color scale).
	 * - The original alpha (opacity) is preserved in the returned color.
	 *
	 * @param percent - Value from `0` to `100` representing how far to push the color toward white.
	 * @returns A new `Color` instance shifted toward white.
	 *
	 * @example
	 * const purple = new Color("#800080"); // hsl(300, 100%, 25.1%)
	 * const softPurple = purple.applyWhiteShade(40);
	 * console.log(softPurple.hsl); // hsl(300, 60%, 55.06%)
	 */
	applyWhiteShade(percent: Percent): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		// Cap values to avoid overshooting
		const newS = s - (s * percent) / 100;
		const newL = l + ((100 - l) * percent) / 100;

		return this.#fromHslValues(h, newS, newL, a);
	}

	/**
	 * @instance Blends the current color with another color based on the given weight.
	 *
	 * @remarks
	 * If any of the input colors has opacity (alpha channel), it might be lost or distorted from the generated alpha variants of the respective color formats.
	 *
	 * @param other - The color in any of 6 ({@link Hex6 Hex}, {@link Hex8}, {@link RGB}, {@link RGBA}, {@link HSL} or {@link HSLA}) formats or a {@link CSSColor} to blend with.
	 * @param weight - A number from `0` to `1` indicating the weight of the other color. Defaults to `0.5`.
	 *               - `weight = 0` → only the original color.
	 *               - `weight = 1` → only the other color.
	 *               - `weight = 0.5` → equal blend between the two.
	 * @returns A new `Color` instance representing the blended result, with proper alpha blending.
	 */
	blendWith(other: ColorType | CSSColor, weight = 0.5): Color {
		const w = Math.max(0, Math.min(1, weight));

		const otherColor = new Color(other);

		const [r1, g1, b1, a1] = extractAlphaColorValues(this.rgba);
		const [r2, g2, b2, a2] = extractAlphaColorValues(otherColor.rgba);

		const alpha = Math.round((a1 * (1 - w) + a2 * w) * 100) / 100;

		const _blendChannel = (c1: number, c2: number): number => {
			return Math.round((c1 * a1 * (1 - w) + c2 * a2 * w) / alpha);
		};

		const r = _blendChannel(r1, r2);
		const g = _blendChannel(g1, g2);
		const b = _blendChannel(b1, b2);

		const blended = `rgba(${r}, ${g}, ${b}, ${alpha})` as const;

		return new Color(blended);
	}

	/**
	 * @instance Calculates the contrast ratio between this color and another color (WCAG).
	 * @param other - The other color to compare against.
	 * @returns A number representing the contrast ratio (rounded to 2 decimal places).
	 */
	contrastRatio(other: ColorType | CSSColor): number {
		const otherColor = new Color(other);

		const _luminance = (rgb: RGB): number => {
			const [r, g, b] = extractSolidColorValues(rgb).map((v) => {
				const c = v / 255;
				return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
			});

			return 0.2126 * r + 0.7152 * g + 0.0722 * b;
		};

		const lum1 = _luminance(this.rgb);
		const lum2 = _luminance(otherColor.rgb);

		const brighter = Math.max(lum1, lum2);
		const darker = Math.min(lum1, lum2);

		const ratio = (brighter + 0.05) / (darker + 0.05);

		return Math.round(ratio * 100) / 100;
	}

	/**
	 * @instance Returns the complementary color by rotating the hue 180 degrees.
	 * @returns A new `Color` that is the complement of the current color.
	 */
	getComplementaryColor(): Color {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		const newHue = (h + 180) % 360;

		const modified = `hsla(${newHue}, ${s}%, ${l}%, ${a})` as const;

		return new Color(modified);
	}

	/**
	 * @instance Generates a color scheme of analogous colors, including the base color.
	 *
	 * @remarks
	 * Analogous colors are next to each other on the color wheel (±30°).
	 *
	 * @returns An array of three `Color` instances: `[base, left, right]`.
	 */
	getAnalogousColors(): Analogous {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		const left = `hsla(${(h + 330) % 360}, ${s}%, ${l}%, ${a})` as const;
		const right = `hsla(${(h + 30) % 360}, ${s}%, ${l}%, ${a})` as const;

		return [this, new Color(left), new Color(right)];
	}

	/**
	 * @instance Generates a color triad scheme including the base color.
	 *
	 * @remarks
	 * Triadic colors are evenly spaced (120° apart) on the color wheel.
	 *
	 * @returns An array of three `Color` instances: `[base, triad1, triad2]`.
	 */
	getTriadColors(): Triad {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		const c1 = `hsla(${(h + 120) % 360}, ${s}%, ${l}%, ${a})` as const;
		const c2 = `hsla(${(h + 240) % 360}, ${s}%, ${l}%, ${a})` as const;

		return [this, new Color(c1), new Color(c2)];
	}

	/**
	 * @instance Generates a tetradic color scheme including the base color.
	 *
	 * @remarks
	 * Tetradic colors form a rectangle on the color wheel (90° apart).
	 *
	 * @returns An array of four `Color` instances: `[base, tetrad1, tetrad2, tetrad3]`.
	 */
	getTetradColors(): Tetrad {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		const c1 = `hsla(${(h + 90) % 360}, ${s}%, ${l}%, ${a})` as const;
		const c2 = `hsla(${(h + 180) % 360}, ${s}%, ${l}%, ${a})` as const;
		const c3 = `hsla(${(h + 270) % 360}, ${s}%, ${l}%, ${a})` as const;

		return [this, new Color(c1), new Color(c2), new Color(c3)];
	}

	/**
	 * @instance Generates a color palette of evenly distributed hues based on the current color's saturation, lightness, and alpha.
	 *
	 * @remarks
	 * - Colors are spaced evenly around the color wheel (`360° / count` apart), starting from the current hue.
	 * - Saturation, lightness, and alpha from the source color are preserved across all generated colors.
	 *
	 * @typeParam N - A literal number type representing the palette size.
	 * @param count - The number of colors to generate in the palette (must be a positive integer ≥ `1`). Default: `7`.
	 * @param step - The step value (degree) to be added to the hue of the previous color. Default: `360 / count`.
	 * @returns Array of `Color` instances with the specified count.
	 *
	 * @example
	 * const red = new Color("#ff0000");
	 * const palette = red.generatePalette(4);
	 * console.log(palette.map((color) => color.hex));
	 * // ['#FF0000', '#80FF00', '#00FFFF', '#8000FF']
	 */
	generatePalette(count?: Positive360, step?: Positive360): Array<Color> {
		const [h, s, l, a] = extractAlphaColorValues(this.hsla);

		const clampedCount = clampNumber(count ?? 7, 1, 360);
		const calculatedStep = step ? clampNumber(step, 1, 360) : 360 / clampedCount;

		const colors: Array<Color> = [];

		for (let i = 0; i < clampedCount; i++) {
			const newHue = (h + calculatedStep * i) % 360;
			const modified = `hsla(${newHue}, ${s}%, ${l}%, ${a})` as const;

			colors.push(new Color(modified));
		}

		return colors;
	}

	/**
	 * @instance Gets the `WCAG` accessibility rating between this and another color.
	 * @param other - The other color to test contrast against.
	 * @returns `'Fail'`, `'AA'`, or `'AAA'` based on `WCAG 2.1` contrast standards.
	 */
	getWCAGRating(other: ColorType | CSSColor): 'Fail' | 'AA' | 'AAA' {
		const ratio = this.contrastRatio(other);

		if (ratio >= 7) return 'AAA';
		if (ratio >= 4.5) return 'AA';

		return 'Fail';
	}

	/**
	 * @instance Determines if the color is light based on its perceived brightness.
	 * @param threshold Optional brightness threshold (`0–255`). Defaults to `127.5`.
	 * @remarks The brightness {@link threshold} is clamped to the valid *RGB range* (`0–255`) to prevent invalid comparisons.
	 * @returns `true` if light, `false` if dark.
	 */
	isLightColor(threshold = 127.5): boolean {
		const [r, g, b] = extractSolidColorValues(this.rgb);

		const brightness = (r * 299 + g * 587 + b * 114) / 1000;

		return brightness > Math.min(255, Math.max(0, threshold));
	}

	/**
	 * @instance Convert the color to string.
	 * @returns The `Hex8` representation of the color.
	 *
	 * @remarks
	 * - Called by `String()`, `Object.prototype.toString()` or in template literals.
	 * - Uses the same implementation as `toJSON()`.
	 */
	toString() {
		return this.hex8;
	}

	/**
	 * @instance Convert the color to JSON.
	 * @returns The `Hex8` representation of the color.
	 *
	 * @remarks
	 * - Called by `JSON.stringify()`.
	 * - It uses the same implementation as `toString()`.
	 */
	toJSON() {
		return this.hex8;
	}

	/**
	 * @static Checks if a color is in {@link Hex6} format.
	 *
	 * @param color Color to check.
	 * @returns Boolean: `true` if it's a {@link Hex6} color, `false` if not.
	 */
	static isHex6(color: string): color is Hex6 {
		return isHex6(color);
	}

	/**
	 * @static Checks if a color is in {@link Hex8} format.
	 *
	 * @param color Color to check.
	 * @returns Boolean: `true` if it's a {@link Hex8} color, `false` if not.
	 */
	static isHex8(color: string): color is Hex8 {
		return isHex8(color);
	}

	/**
	 * @static Checks if a color is in {@link RGB} format and within valid ranges.
	 *
	 * @param color Color to check.
	 * @returns `true` if it's a {@link RGB} color, `false` if not.
	 */
	static isRGB(color: string): color is RGB {
		return isRGB(color);
	}

	/**
	 * @static Checks if a color is in {@link RGBA} format and within valid ranges.
	 *
	 * @param color Color to check.
	 * @returns `true` if it's a {@link RGBA} color, `false` if not.
	 */
	static isRGBA(color: string): color is RGBA {
		return isRGBA(color);
	}

	/**
	 * @static Checks if a color is in {@link HSL} format and within valid ranges.
	 *
	 * @param color Color to check.
	 * @returns `true` if it's a {@link HSL} color, `false` if not.
	 */
	static isHSL(color: string): color is HSL {
		return isHSL(color);
	}

	/**
	 * @static Checks if a color is in {@link HSLA} format and within valid ranges.
	 *
	 * @param color Color to check.
	 * @returns `true` if it's a {@link HSLA} color, `false` if not.
	 */
	static isHSLA(color: string): color is HSLA {
		return isHSLA(color);
	}

	/**
	 * @static Checks if a color is a valid CSS color name ({@link CSSColor}).
	 *
	 * @remarks
	 * - This method checks against a predefined list of CSS color names.
	 * - It does not validate format types like `Hex`, `RGB`, or `HSL` or their alpha channels.
	 *
	 * @param color - The color to check.
	 * @returns `true` if the color is a valid CSS color name, `false` otherwise.
	 */
	static isCSSColor(color: string): color is CSSColor {
		return isCSSColor(color);
	}
}
