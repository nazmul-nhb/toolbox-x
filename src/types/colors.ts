import type { Color } from 'src/colors/Color';
import type { CSS_COLORS } from 'src/colors/css-colors';
import type { AdvancedTypes, Branded, Maybe, Primitive } from 'src/types/index';
import type { NumberRange, Percent } from 'src/types/number';
import type { GenericObject } from 'src/types/object';
import type { LooseLiteral } from 'src/types/utils';

/** - A string, number for generating color. */
export type ColorInput = string | number;

/** - An array of strings/numbers or nested arrays of strings/numbers for generating colors. */
export type ColorInputArray = Array<ColorInput | ColorInputArray>;

/**
 * * Represents a hexadecimal color code.
 * * Format: `#3C6945`
 */
export type Hex = `#${string}`;

/**
 * * Represents a hexadecimal color code.
 * * Format: `#3C6945`
 */
export type Hex6 = Branded<Hex, 'Hex6'>;

/**
 * * Represents an RGB color string.
 * * Format: `rgb(R, G, B)`
 *
 * - R (Red): 0-255
 * - G (Green): 0-255
 * - B (Blue): 0-255
 */
export type RGB = `rgb(${number}, ${number}, ${number})` | `rgb(${number},${number},${number})`;

/**
 * * Represents an HSL color string.
 * * Format: `hsl(H, S%, L%)`
 *
 * - H (Hue): 0-360
 * - S (Saturation): 0-100%
 * - L (Lightness): 0-100%
 */
export type HSL =
	`hsl(${number}, ${number}%, ${number}%)` | `hsl(${number},${number}%,${number}%)`;

/**
 * * Represents a hexadecimal color code with optional alpha channel.
 * * Format: `#3C6945FF`
 */
export type Hex8 = Branded<Hex, 'Hex8'>;

/**
 * * Represents an RGBA color string, now includes optional alpha (opacity).
 * * Format: `rgba(R, G, B, A)`
 */
export type RGBA =
	| `rgba(${number}, ${number}, ${number}, ${number})`
	| `rgba(${number},${number},${number},${number})`;

/**
 * * Represents an HSLA color string with optional alpha channel.
 * * Format: `hsla(H, S%, L%, A)`
 */
export type HSLA =
	| `hsla(${number}, ${number}%, ${number}%, ${number})`
	| `hsla(${number},${number}%,${number}%,${number})`;

/** Basic color type: `hex`, `rgb` or `hsl`. */
export type $ColorType = 'hex' | 'rgb' | 'hsl';

/** Options for random color generation. */
export interface RandomColorOptions<C extends $ColorType> {
	/** The type of expected return type of color: `hex`, `rgb` or `hsl`. Default is `'hex'`. */
	colorType?: C | $ColorType;
	/** The maximum number of recent colors to store in memory. Default is `16`. */
	maxColors?: number;
}

/** Infers random color type (`Hex6`, `RGB`, or `HSL`) based on the provided color type `C`. */
export type RandomColor<C extends Maybe<$ColorType> = undefined> = C extends undefined | 'hex'
	? Hex6
	: C extends 'hsl'
		? HSL
		: C extends 'rgb'
			? RGB
			: Hex6;

/** * Union type representing a color in Hex6, RGB, or HSL format. */
export type ColorTypeSolid = Hex6 | RGB | HSL;

/** * Union type representing a color in Hex8, RGBA, or HSLA format. */
export type ColorTypeAlpha = Hex8 | RGBA | HSLA;

/** * Union of Alpha & Solid `Hex`, `RGB` and `HSL` */
export type ColorType = Hex | Hex6 | RGB | HSL | Hex8 | RGBA | HSLA;

/** - Colors Object that includes `Hex8`, `RGBA` and `HSLA` formats of the same color. */
export interface SolidColors {
	/** Represents a normal Hex color */
	hex: Hex6;
	/** Represents a normal RGB color */
	rgb: RGB;
	/** Represents a normal HSL color */
	hsl: HSL;
}

/** - Colors Object that includes `Hex`, `RGB` and `HSL` formats of the same color. */
export interface AlphaColors {
	/** Represents a Hex color with alpha channel */
	hex8: Hex8;
	/** Represents a RGBA color with alpha channel */
	rgba: RGBA;
	/** Represents a HSLA color with alpha channel */
	hsla: HSLA;
}

/** * Represents a tuple of three numerical values corresponding to RGB or HSL color components. */
export type SolidValues = [number, number, number];

/** * Represents a tuple of four numerical values corresponding to RGBA or HSLA color components. */
export type AlphaValues = [number, number, number, number];

/**
 * Names of the colors with color components `RGB/A` or `HSL/A`
 */
export type ColorWithComponents = 'rgb' | 'rgba' | 'hsl' | 'hsla';

/**
 * Extract tuple of color components based on color format
 */
export type ColorComponents<F extends ColorWithComponents = 'rgb'> = F extends 'rgba' | 'hsla'
	? AlphaValues
	: SolidValues;

/**
 * * Represents the converted color formats for a given color type.
 *
 * - If the input is `Hex`, the output includes `RGB` and `HSL`.
 * - If the input is `RGB`, the output includes `Hex` and `HSL`.
 * - If the input is `HSL`, the output includes `Hex` and `RGB`.
 */
export interface ConvertedColors<T extends ColorType> extends Record<string, ColorType> {
	/** - The Hex representation (excluded if the input is already Hex). */
	hex: T extends Hex6 | ColorTypeAlpha ? never : Hex6;
	/** - The RGB representation (excluded if the input is already RGB). */
	rgb: T extends RGB | ColorTypeAlpha ? never : RGB;
	/** - The HSL representation (excluded if the input is already HSL). */
	hsl: T extends HSL | ColorTypeAlpha ? never : HSL;
	/** - The Hex8 representation with opacity (excluded if the input is already Hex8). */
	hex8: T extends Hex8 | ColorTypeSolid ? never : Hex8;
	/** - The RGBA representation (excluded if the input is already RGBA). */
	rgba: T extends RGBA | ColorTypeSolid ? never : RGBA;
	/** - The HSLA representation (excluded if the input is already HSLA). */
	hsla: T extends HSLA | ColorTypeSolid ? never : HSLA;
}

/** Represents an alpha value between 0 and 1 */
export type AlphaValue = Branded<number, 'AlphaValue'>;

/** An Object representing all the colors from `Color` constructor. */
export interface Colors {
	/** - `Hex` color (e.g., `#ff5733`) */
	hex: Hex6;
	/** - `Hex8` color (Hex with opacity, e.g., `#ff573380`) */
	hex8: Hex8;
	/** - `RGB` color (e.g., `rgb(255, 87, 51)`) */
	rgb: RGB;
	/** - `RGBA` color (e.g., `rgba(255, 87, 51, 1)`) */
	rgba: RGBA;
	/** - `HSL` color (e.g., `hsl(14, 100%, 60%)`) */
	hsl: HSL;
	/** - `HSLA` color (e.g., `hsla(14, 100%, 60%, 1)`) */
	hsla: HSLA;
}

/** Analogous colors  */
export type Analogous = [Color, Color, Color];

/** Triad color */
export type Triad = [Color, Color, Color];

/** Tetrad color */
export type Tetrad = [Color, Color, Color, Color];

/** CSS named color, also includes different response colors */
export type CSSColor = keyof typeof CSS_COLORS;

/** Supported output formats for `getColorForName`. */
export type ColorNameFormat = $ColorType | 'hex8' | 'rgba' | 'hsla';

type ColorMap<O extends boolean = false> = {
	hex: O extends true ? Hex8 : Hex6;
	hex8: Hex8;
	hsl: O extends true ? HSLA : HSL;
	hsla: HSLA;
	rgb: O extends true ? RGBA : RGB;
	rgba: RGBA;
};

/** Resolves the output color string type from the requested format and whether opacity is set. */
export type ColorNameOutput<
	Format extends ColorNameFormat = 'hex',
	Opacity extends boolean = false,
> = ColorMap<Opacity>[Format];

/** Supported recursive input types for `getColorForName`. */
export type ColorNameInput =
	Primitive | AdvancedTypes | readonly ColorNameInput[] | { [key: string]: ColorNameInput };

/**
 * Recursively transforms `string` and `number` values into the resolved color type,
 * preserving nested array/tuple and object structures without flattening.
 */
export type ColorForName<
	T,
	Format extends ColorNameFormat = 'hex',
	HasOpacity extends boolean = false,
> = T extends string | number
	? ColorNameOutput<Format, HasOpacity>
	: T extends readonly (infer U)[]
		? number extends T['length']
			? ColorForName<U, Format, HasOpacity>[]
			: { [K in keyof T]: ColorForName<T[K], Format, HasOpacity> }
		: T extends AdvancedTypes
			? T
			: T extends GenericObject
				? { [K in keyof T]: ColorForName<T[K], Format, HasOpacity> }
				: T;

/**
 * Minimum and maximum of a range
 */
export type RangeTuple<Min extends number = 0, Max extends number = 100> = readonly [
	LooseLiteral<NumberRange<Min, Max>>,
	LooseLiteral<NumberRange<Min, Max>>,
];

/**
 * Represents integers from 1 to 360
 */
export type Positive360 = NumberRange<1, 360>;

/**
 * Represents integers from 1 to 360 and any other numbers
 */
export type Loose360 = LooseLiteral<Positive360>;

/** Configuration options for `getColorForName`. */
export interface ColorNameOptions<
	Format extends ColorNameFormat = 'hex',
	Opacity extends Maybe<Percent> = undefined,
> {
	/**
	 * Output color format. Defaults to `'hex'` (upgrades to `'hex8'`, `'rgba'`, or `'hsla'` when `opacity` is provided).
	 */
	colorType?: Format;
	/**
	 * Opacity percentage (`0` to `100`). When provided, `'hex'` -> `'hex8'`, `'rgb'` -> `'rgba'`, and `'hsl'` -> `'hsla'`.
	 */
	opacity?: Opacity;
	/**
	 * Optional seed (`string` or `number`) to deterministically shift the generated color space.
	 */
	seed?: string | number;
	/**
	 * Whether string matching and hashing are case-sensitive. Defaults to `true`.
	 */
	caseSensitive?: boolean;
	/**
	 * Whether to trim leading/trailing whitespace from strings before hashing. Defaults to `false`.
	 */
	trim?: boolean;
	/**
	 * Inclusive `[min, max]` hue range in degrees (`0`–`360`). Defaults to `[0, 360]`.
	 */
	hueRange?: RangeTuple<0, 360>;
	/**
	 * Inclusive `[min, max]` saturation percentage range (`0`–`100`). Defaults to `[45, 95]`.
	 */
	saturationRange?: RangeTuple<0, 100>;
	/**
	 * Inclusive `[min, max]` lightness percentage range (`0`–`100`). Defaults to `[30, 72]`.
	 */
	lightnessRange?: RangeTuple<0, 100>;
	/**
	 * Exact-match custom color overrides keyed by name/stringified number.
	 */
	customColors?: CustomColors;
	/**
	 * Custom character/alphabet color mapping (either a character-keyed record or a 26-color A–Z palette array).
	 * Characters in the input are blended deterministically with position weighting.
	 */
	alphabetColors?: AlphabetColors;
	/**
	 * Custom palette of colors to deterministically select from instead of generating HSL colors.
	 */
	palette?: ColorPalette | Readonly<ColorPalette>;
}

export type AlphabetColors =
	CustomColors | ColorPalette | Readonly<CustomColors | ColorPalette>;

/**
 * Record of different color types including css named colors
 */
export type CustomColors = Partial<Record<string, ColorType | CSSColor>>;

/**
 * Array of different color types including css named colors
 */
export type ColorPalette = Array<ColorType | CSSColor>;

/** Options for setting absolute HSL channels in `Color.setHsl()`. */
export interface HslOptions {
	/** Hue angle in degrees (`0–360`, wraps modulo `360`). */
	hue?: Loose360;
	/** Saturation percentage (`0–100`). */
	saturation?: Percent;
	/** Lightness percentage (`0–100`). */
	lightness?: Percent;
}

/** Options for relatively adjusting HSL channels in `Color.adjustHsl()`. */
export interface HslAdjustmentOptions {
	/** Degrees to rotate hue by (positive or negative, wraps modulo `360`). */
	hue?: Loose360;
	/** Percentage points to add or subtract from saturation (`-100` to `100`). */
	saturation?: Percent;
	/** Percentage points to add or subtract from lightness (`-100` to `100`). */
	lightness?: Percent;
}
