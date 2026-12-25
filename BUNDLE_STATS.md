# Bundle Analysis Report

This report helps identify bundle size issues, dependency bloat, and optimization opportunities.

## Table of Contents

- [Quick Summary](#quick-summary)
- [Largest Modules by Rendered Size](#largest-modules-by-rendered-size)
- [Entry Point Analysis](#entry-point-analysis)
- [Dependency Chains](#dependency-chains)
- [Full Module Graph](#full-module-graph)
- [Raw Data for Searching](#raw-data-for-searching)

---

## Quick Summary

| Metric | Value |
|--------|-------|
| Total output size | 1.4 MB |
| Rendered modules (before minification) | 780.3 kB |
| Input modules | 230 |
| Entry points | 58 |
| Code-split chunks | 37 |

## Largest Modules by Rendered Size

Rendered size measures module code after tree-shaking, before chunk-level transforms and minification. Percentages use total rendered module bytes across all chunks, not final output size.

| Rendered Bytes | % of Rendered Bytes | Module |
|----------------|---------------------|--------|
| 107.2 kB | 13.7% | `src/date/timezone.ts` |
| 46.0 kB | 5.9% | `src/http-status/constants.ts` |
| 23.9 kB | 3.1% | `src/object/countries.ts` |
| 23.9 kB | 3.1% | `src/hash/utils.ts` |
| 22.2 kB | 2.8% | `src/date/timezone.d.ts` |
| 21.6 kB | 2.8% | `src/colors/Color.ts` |
| 20.1 kB | 2.6% | `src/string/case.ts` |
| 18.8 kB | 2.4% | `src/hash/Signet.ts` |
| 16.0 kB | 2.1% | `src/stylog/Stylog.ts` |
| 15.8 kB | 2.0% | `src/string/convert.ts` |
| 11.6 kB | 1.5% | `src/date/utils.ts` |
| 11.6 kB | 1.5% | `src/colors/name.ts` |
| 11.5 kB | 1.5% | `src/types/utils.d.ts` |
| 11.4 kB | 1.5% | `src/utils/miscellaneous.ts` |
| 10.2 kB | 1.3% | `src/colors/convert.ts` |
| 9.3 kB | 1.2% | `src/number/convert.ts` |
| 9.2 kB | 1.2% | `src/types/date.d.ts` |
| 9.2 kB | 1.2% | `src/types/object.d.ts` |
| 9.2 kB | 1.2% | `src/number/Unit.ts` |
| 9.1 kB | 1.2% | `src/pluralizer/Pluralizer.ts` |
| 9.0 kB | 1.1% | `src/number/basics.ts` |
| 8.6 kB | 1.1% | `src/array/Finder.ts` |
| 8.1 kB | 1.0% | `src/number/constants.ts` |
| 8.0 kB | 1.0% | `src/verbalizer/Verbalizer.ts` |
| 8.0 kB | 1.0% | `src/pluralizer/rules.ts` |
| 7.6 kB | 1.0% | `src/hash/helpers.ts` |
| 7.6 kB | 1.0% | `src/hash/uuid.ts` |
| 7.5 kB | 1.0% | `src/form/convert.ts` |
| 7.2 kB | 0.9% | `src/types/string.d.ts` |
| 7.2 kB | 0.9% | `src/object/objectify.ts` |
| 7.1 kB | 0.9% | `src/utils/Paginator.ts` |
| 6.3 kB | 0.8% | `src/verbalizer/rules.ts` |
| 5.9 kB | 0.8% | `src/converter/base.ts` |
| 5.7 kB | 0.7% | `src/object/countries.d.ts` |
| 5.7 kB | 0.7% | `src/hash/TextCodec.ts` |
| 5.6 kB | 0.7% | `src/guards/non-primitives.ts` |
| 5.5 kB | 0.7% | `src/number/Currency.ts` |
| 5.5 kB | 0.7% | `src/string/diff.ts` |
| 5.4 kB | 0.7% | `src/object/sanitize.ts` |
| 5.2 kB | 0.7% | `src/array/transform.ts` |
| 5.0 kB | 0.6% | `src/date/seasons.ts` |
| 4.8 kB | 0.6% | `src/types/colors.d.ts` |
| 4.7 kB | 0.6% | `src/http-status/HttpStatus.ts` |
| 4.6 kB | 0.6% | `src/hash/core.ts` |
| 4.4 kB | 0.6% | `src/guards/specials.ts` |
| 4.3 kB | 0.5% | `src/object/convert.ts` |
| 4.1 kB | 0.5% | `src/date/guards.ts` |
| 4.1 kB | 0.5% | `src/dom/query.ts` |
| 4.0 kB | 0.5% | `src/string/basics.ts` |
| 3.9 kB | 0.5% | `src/hash/Cipher.ts` |
| 3.8 kB | 0.5% | `src/array/calc.ts` |
| 3.7 kB | 0.5% | `src/date/constants.ts` |
| 3.7 kB | 0.5% | `src/converter/volume.ts` |
| 3.7 kB | 0.5% | `src/colors/css-colors.ts` |
| 3.6 kB | 0.5% | `src/types/number.d.ts` |
| 3.6 kB | 0.5% | `src/object/basics.ts` |
| 3.5 kB | 0.5% | `src/colors/helpers.ts` |
| 3.5 kB | 0.4% | `src/converter/temp.ts` |
| 3.5 kB | 0.4% | `src/array/sort.ts` |
| 3.4 kB | 0.4% | `src/form/guards.ts` |
| 3.4 kB | 0.4% | `src/converter/area.ts` |
| 3.4 kB | 0.4% | `src/guards/primitives.ts` |
| 3.4 kB | 0.4% | `src/number/utilities.ts` |
| 3.3 kB | 0.4% | `src/date/helpers.ts` |
| 3.3 kB | 0.4% | `src/converter/length.ts` |
| 3.1 kB | 0.4% | `src/converter/time.ts` |
| 3.1 kB | 0.4% | `src/types/index.d.ts` |
| 3.1 kB | 0.4% | `src/converter/data.ts` |
| 3.1 kB | 0.4% | `src/http-status/constants.d.ts` |
| 3.1 kB | 0.4% | `src/converter/mass.ts` |
| 2.9 kB | 0.4% | `src/colors/utils.ts` |
| 2.6 kB | 0.3% | `src/array/basics.ts` |
| 2.6 kB | 0.3% | `src/dom/storage.ts` |
| 2.6 kB | 0.3% | `src/number/percent.ts` |
| 2.5 kB | 0.3% | `src/colors/guards.ts` |
| 2.3 kB | 0.3% | `src/stylog/constants.ts` |
| 2.2 kB | 0.3% | `src/colors/random.ts` |
| 2.1 kB | 0.3% | `src/string/anagram.ts` |
| 2.1 kB | 0.3% | `src/string/case.d.ts` |
| 2.1 kB | 0.3% | `src/utils/xtras.ts` |
| 2.0 kB | 0.3% | `src/string/helpers.ts` |
| 2.0 kB | 0.3% | `src/number/fibonacci.ts` |
| 2.0 kB | 0.3% | `src/dom/utils.ts` |
| 2.0 kB | 0.3% | `src/form/transform.ts` |
| 2.0 kB | 0.3% | `src/types/hash.d.ts` |
| 2.0 kB | 0.3% | `src/colors/initials.ts` |
| 1.8 kB | 0.2% | `src/types/array.d.ts` |
| 1.8 kB | 0.2% | `src/stylog/utils.ts` |
| 1.8 kB | 0.2% | `src/date/parse.ts` |
| 1.8 kB | 0.2% | `src/colors/convert.d.ts` |
| 1.8 kB | 0.2% | `src/date/greet.ts` |
| 1.8 kB | 0.2% | `src/number/range.ts` |
| 1.8 kB | 0.2% | `src/guards/non-primitives.d.ts` |
| 1.7 kB | 0.2% | `src/string/utilities.ts` |
| 1.7 kB | 0.2% | `src/types/converter.d.ts` |
| 1.7 kB | 0.2% | `src/number/helpers.ts` |
| 1.7 kB | 0.2% | `src/number/constants.d.ts` |
| 1.7 kB | 0.2% | `src/converter/constants.ts` |
| 1.7 kB | 0.2% | `src/date/utils.d.ts` |
| 1.7 kB | 0.2% | `src/number/guards.ts` |
| 1.7 kB | 0.2% | `src/utils/miscellaneous.d.ts` |
| 1.5 kB | 0.2% | `src/colors/Color.d.ts` |
| 1.4 kB | 0.2% | `src/string/guards.ts` |
| 1.4 kB | 0.2% | `src/object/convert.d.ts` |
| 1.4 kB | 0.2% | `src/object/objectify.d.ts` |
| 1.3 kB | 0.2% | `src/string/constants.ts` |
| 1.2 kB | 0.2% | `src/stylog/helpers.ts` |
| 1.2 kB | 0.2% | `src/types/http-status.d.ts` |
| 1.2 kB | 0.2% | `src/types/form.d.ts` |
| 1.2 kB | 0.2% | `src/date/calculation.ts` |
| 1.1 kB | 0.1% | `src/date/seasons.d.ts` |
| 1.1 kB | 0.1% | `src/array/transform.d.ts` |
| 1.1 kB | 0.1% | `src/array/Finder.d.ts` |
| 1.1 kB | 0.1% | `src/object/sanitize.d.ts` |
| 1.1 kB | 0.1% | `src/hash/utils.d.ts` |
| 1.0 kB | 0.1% | `src/number/Unit.d.ts` |
| 1.0 kB | 0.1% | `src/colors/css-colors.d.ts` |
| 1019 B | 0.1% | `src/array/calc.d.ts` |
| 1000 B | 0.1% | `src/converter/base.d.ts` |
| 999 B | 0.1% | `src/number/basics.d.ts` |
| 967 B | 0.1% | `src/number/prime.ts` |
| 963 B | 0.1% | `src/date/constants.d.ts` |
| 923 B | 0.1% | `src/converter/Converter.ts` |
| 902 B | 0.1% | `src/guards/primitives.d.ts` |
| 887 B | 0.1% | `src/object/helpers.ts` |
| 792 B | 0.1% | `src/object/basics.d.ts` |
| 790 B | 0.1% | `src/guards/specials.d.ts` |
| 772 B | 0.1% | `src/hash/uuid.d.ts` |
| 735 B | 0.1% | `src/hash/Signet.d.ts` |
| 707 B | 0.1% | `src/converter/length.d.ts` |
| 707 B | 0.1% | `src/converter/volume.d.ts` |
| 696 B | 0.1% | `src/colors/constants.ts` |
| 689 B | 0.1% | `src/stylog/Stylog.d.ts` |
| 686 B | 0.1% | `src/converter/temp.d.ts` |
| 680 B | 0.1% | `src/string/convert.d.ts` |
| 679 B | 0.1% | `src/converter/data.d.ts` |
| 679 B | 0.1% | `src/converter/mass.d.ts` |
| 679 B | 0.1% | `src/converter/time.d.ts` |
| 679 B | 0.1% | `src/converter/area.d.ts` |
| 666 B | 0.1% | `src/dom/storage.d.ts` |
| 651 B | 0.1% | `src/form/guards.d.ts` |
| 642 B | 0.1% | `src/http-status/HttpStatus.d.ts` |
| 590 B | 0.1% | `src/types/stylog.d.ts` |
| 568 B | 0.1% | `src/array/basics.d.ts` |
| 565 B | 0.1% | `src/date/guards.d.ts` |
| 555 B | 0.1% | `src/number/convert.d.ts` |
| 523 B | 0.1% | `src/dom/query.d.ts` |
| 521 B | 0.1% | `src/utils/Paginator.d.ts` |
| 519 B | 0.1% | `src/number/utilities.d.ts` |
| 509 B | 0.1% | `src/colors/utils.d.ts` |
| 478 B | 0.1% | `src/colors/guards.d.ts` |
| 454 B | 0.1% | `src/number/Currency.d.ts` |
| 395 B | 0.0% | `src/stylog/utils.d.ts` |
| 391 B | 0.0% | `src/number/range.d.ts` |
| 383 B | 0.0% | `src/array/sort.d.ts` |
| 370 B | 0.0% | `src/colors/name.d.ts` |
| 350 B | 0.0% | `src/pluralizer/Pluralizer.d.ts` |
| 342 B | 0.0% | `src/verbalizer/Verbalizer.d.ts` |
| 338 B | 0.0% | `src/number/guards.d.ts` |
| 336 B | 0.0% | `src/number/fibonacci.d.ts` |
| 331 B | 0.0% | `src/form/transform.d.ts` |
| 330 B | 0.0% | `src/string/basics.d.ts` |
| 316 B | 0.0% | `src/string/guards.d.ts` |
| 294 B | 0.0% | `src/hash/TextCodec.d.ts` |
| 285 B | 0.0% | `src/stylog/constants.d.ts` |
| 252 B | 0.0% | `src/colors/random.d.ts` |
| 242 B | 0.0% | `src/colors/initials.d.ts` |
| 232 B | 0.0% | `src/dom/utils.d.ts` |
| 217 B | 0.0% | `src/types/pluralizer.d.ts` |
| 200 B | 0.0% | `src/string/utilities.d.ts` |
| 194 B | 0.0% | `src/string/diff.d.ts` |
| 192 B | 0.0% | `src/stylog/console.log.ts` |
| 183 B | 0.0% | `src/form/convert.d.ts` |
| 170 B | 0.0% | `src/converter/Converter.d.ts` |
| 155 B | 0.0% | `src/date/calculation.d.ts` |
| 148 B | 0.0% | `src/types/verbalizer.d.ts` |
| 146 B | 0.0% | `src/hash/core.d.ts` |
| 141 B | 0.0% | `src/colors/constants.d.ts` |
| 129 B | 0.0% | `src/converter/constants.d.ts` |
| 128 B | 0.0% | `src/string/anagram.d.ts` |
| 126 B | 0.0% | `src/number/prime.d.ts` |
| 124 B | 0.0% | `src/string/constants.d.ts` |
| 114 B | 0.0% | `src/hash/Cipher.d.ts` |
| 113 B | 0.0% | `src/date/parse.d.ts` |
| 104 B | 0.0% | `src/number/percent.d.ts` |
| 96 B | 0.0% | `src/utils/xtras.d.ts` |
| 90 B | 0.0% | `src/date/greet.d.ts` |
| 0 B | 0.0% | `src/change-case.d.ts` |
| 0 B | 0.0% | `src/change-case.ts` |
| 0 B | 0.0% | `src/colors/index.d.ts` |
| 0 B | 0.0% | `src/colors/index.ts` |
| 0 B | 0.0% | `src/constants.d.ts` |
| 0 B | 0.0% | `src/constants.ts` |
| 0 B | 0.0% | `src/converter/index.d.ts` |
| 0 B | 0.0% | `src/converter/index.ts` |
| 0 B | 0.0% | `src/date/index.d.ts` |
| 0 B | 0.0% | `src/date/index.ts` |
| 0 B | 0.0% | `src/dom/index.d.ts` |
| 0 B | 0.0% | `src/dom/index.ts` |
| 0 B | 0.0% | `src/guards/index.d.ts` |
| 0 B | 0.0% | `src/hash/index.d.ts` |
| 0 B | 0.0% | `src/hash/index.ts` |
| 0 B | 0.0% | `src/http-status/index.d.ts` |
| 0 B | 0.0% | `src/http-status/index.ts` |
| 0 B | 0.0% | `src/index.d.ts` |
| 0 B | 0.0% | `src/index.ts` |
| 0 B | 0.0% | `src/paginator.d.ts` |
| 0 B | 0.0% | `src/paginator.ts` |
| 0 B | 0.0% | `src/pluralizer/index.d.ts` |
| 0 B | 0.0% | `src/pluralizer/index.ts` |
| 0 B | 0.0% | `src/stylog/index.d.ts` |
| 0 B | 0.0% | `src/stylog/index.ts` |
| 0 B | 0.0% | `src/types/array.ts` |
| 0 B | 0.0% | `src/types/colors.ts` |
| 0 B | 0.0% | `src/types/converter.ts` |
| 0 B | 0.0% | `src/types/date.ts` |
| 0 B | 0.0% | `src/types/form.ts` |
| 0 B | 0.0% | `src/types/hash.ts` |
| 0 B | 0.0% | `src/types/http-status.ts` |
| 0 B | 0.0% | `src/types/index.ts` |
| 0 B | 0.0% | `src/types/number.ts` |
| 0 B | 0.0% | `src/types/object.ts` |
| 0 B | 0.0% | `src/types/pluralizer.ts` |
| 0 B | 0.0% | `src/types/string.ts` |
| 0 B | 0.0% | `src/types/stylog.ts` |
| 0 B | 0.0% | `src/types/utils.ts` |
| 0 B | 0.0% | `src/types/verbalizer.ts` |
| 0 B | 0.0% | `src/verbalizer/index.d.ts` |
| 0 B | 0.0% | `src/verbalizer/index.ts` |
| 0 B | 0.0% | `src/guards/index.ts` |

## Entry Point Analysis

Each entry point and the total code it loads (including shared chunks).

### Entry: `src/change-case.d.ts`

**Output file**: `change-case.d.mts`
**Bundle size**: 1.0 kB

**Loads these chunks** (code-splitting):
- `case-3606d821.d.mts` (16.5 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/change-case.d.ts` |

### Entry: `src/change-case.ts`

**Output file**: `change-case.mjs`
**Bundle size**: 1.0 kB

**Loads these chunks** (code-splitting):
- `case-6fffe93e.mjs` (21.0 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/change-case.ts` |

### Entry: `src/colors/index.d.ts`

**Output file**: `colors/index.d.mts`
**Bundle size**: 17.7 kB

**Loads these chunks** (code-splitting):
- `Color-7f6462ab.d.mts` (32.3 kB, import-statement)
- `guards-5b086e7c.d.mts` (2.1 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 1.8 kB | `src/colors/convert.d.ts` |
| 509 B | `src/colors/utils.d.ts` |
| 370 B | `src/colors/name.d.ts` |
| 252 B | `src/colors/random.d.ts` |
| 242 B | `src/colors/initials.d.ts` |
| 0 B | `src/colors/index.d.ts` |

### Entry: `src/colors/index.ts`

**Output file**: `colors/index.mjs`
**Bundle size**: 39.4 kB

**Loads these chunks** (code-splitting):
- `convert-c86ef0fa.mjs` (47.1 kB, import-statement)
- `css-colors-3ec627a6.mjs` (4.3 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `constants-bd3e981f.mjs` (1.3 kB, import-statement)
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 21.6 kB | `src/colors/Color.ts` |
| 11.6 kB | `src/colors/name.ts` |
| 2.2 kB | `src/colors/random.ts` |
| 2.0 kB | `src/colors/initials.ts` |
| 0 B | `src/colors/index.ts` |

### Entry: `src/constants.d.ts`

**Output file**: `constants.d.mts`
**Bundle size**: 4.8 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)
- `css-colors-7c8f8140.d.mts` (5.7 kB, import-statement)
- `constants-1403b51d.d.mts` (2.1 kB, import-statement)
- `constants-2affa34f.d.mts` (1.9 kB, import-statement)
- `constants-fc751e71.d.mts` (51.4 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 1.1 kB | `src/date/seasons.d.ts` |
| 141 B | `src/colors/constants.d.ts` |
| 0 B | `src/constants.d.ts` |

### Entry: `src/constants.ts`

**Output file**: `constants.mjs`
**Bundle size**: 7.1 kB

**Loads these chunks** (code-splitting):
- `constants-fda70b85.mjs` (4.5 kB, import-statement)
- `timezone-098c6d33.mjs` (107.9 kB, import-statement)
- `constants-bd3e981f.mjs` (1.3 kB, import-statement)
- `css-colors-3ec627a6.mjs` (4.3 kB, import-statement)
- `constants-c0d25955.mjs` (8.9 kB, import-statement)
- `constants-67b322a6.mjs` (1.9 kB, import-statement)
- `constants-d429fa7d.mjs` (2.3 kB, import-statement)
- `countries-7cac5376.mjs` (24.5 kB, import-statement)
- `constants-205046f1.mjs` (46.6 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 5.0 kB | `src/date/seasons.ts` |
| 0 B | `src/constants.ts` |

### Entry: `src/converter/index.d.ts`

**Output file**: `converter/index.d.mts`
**Bundle size**: 1.4 kB

**Loads these chunks** (code-splitting):
- `area-860b251b.d.mts` (20.9 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 170 B | `src/converter/Converter.d.ts` |
| 0 B | `src/converter/index.d.ts` |

### Entry: `src/converter/index.ts`

**Output file**: `converter/index.mjs`
**Bundle size**: 31.0 kB

**Loads these chunks** (code-splitting):
- `constants-d429fa7d.mjs` (2.3 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 5.9 kB | `src/converter/base.ts` |
| 3.7 kB | `src/converter/volume.ts` |
| 3.5 kB | `src/converter/temp.ts` |
| 3.4 kB | `src/converter/area.ts` |
| 3.3 kB | `src/converter/length.ts` |
| 3.1 kB | `src/converter/time.ts` |
| 3.1 kB | `src/converter/data.ts` |
| 3.1 kB | `src/converter/mass.ts` |
| 923 B | `src/converter/Converter.ts` |
| 0 B | `src/converter/index.ts` |

### Entry: `src/date/index.d.ts`

**Output file**: `date/index.d.mts`
**Bundle size**: 12.6 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 1.7 kB | `src/date/utils.d.ts` |
| 155 B | `src/date/calculation.d.ts` |
| 113 B | `src/date/parse.d.ts` |
| 90 B | `src/date/greet.d.ts` |
| 0 B | `src/date/index.d.ts` |

### Entry: `src/date/index.ts`

**Output file**: `date/index.mjs`
**Bundle size**: 16.8 kB

**Loads these chunks** (code-splitting):
- `constants-fda70b85.mjs` (4.5 kB, import-statement)
- `parse-ade3c0ce.mjs` (6.1 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)
- `guards-3573102b.mjs` (5.1 kB, import-statement)
- `timezone-098c6d33.mjs` (107.9 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 11.6 kB | `src/date/utils.ts` |
| 1.8 kB | `src/date/greet.ts` |
| 1.2 kB | `src/date/calculation.ts` |
| 0 B | `src/date/index.ts` |

### Entry: `src/dom/index.d.ts`

**Output file**: `dom/index.d.mts`
**Bundle size**: 8.4 kB

**Loads these chunks** (code-splitting):
- `query-54b76748.d.mts` (3.6 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)
- `form-58aa6a70.d.mts` (5.0 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 666 B | `src/dom/storage.d.ts` |
| 651 B | `src/form/guards.d.ts` |
| 331 B | `src/form/transform.d.ts` |
| 232 B | `src/dom/utils.d.ts` |
| 183 B | `src/form/convert.d.ts` |
| 0 B | `src/dom/index.d.ts` |

### Entry: `src/dom/index.ts`

**Output file**: `dom/index.mjs`
**Bundle size**: 16.0 kB

**Loads these chunks** (code-splitting):
- `query-c731f895.mjs` (21.4 kB, import-statement)
- `guards-3573102b.mjs` (5.1 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)
- `basics-1041fc1c.mjs` (65.2 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 7.5 kB | `src/form/convert.ts` |
| 2.6 kB | `src/dom/storage.ts` |
| 2.0 kB | `src/dom/utils.ts` |
| 2.0 kB | `src/form/transform.ts` |
| 0 B | `src/dom/index.ts` |

### Entry: `src/guards/index.d.ts`

**Output file**: `guards/index.d.mts`
**Bundle size**: 17.1 kB

**Loads these chunks** (code-splitting):
- `miscellaneous-d4fa91fb.d.mts` (12.1 kB, import-statement)
- `guards-5b086e7c.d.mts` (2.1 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)
- `uuid-a3117c35.d.mts` (9.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 1.8 kB | `src/guards/non-primitives.d.ts` |
| 902 B | `src/guards/primitives.d.ts` |
| 565 B | `src/date/guards.d.ts` |
| 338 B | `src/number/guards.d.ts` |
| 316 B | `src/string/guards.d.ts` |
| 0 B | `src/guards/index.d.ts` |

### Entry: `src/guards/index.ts`

**Output file**: `guards/index.mjs`
**Bundle size**: 3.6 kB

**Loads these chunks** (code-splitting):
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)
- `convert-c86ef0fa.mjs` (47.1 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `basics-1041fc1c.mjs` (65.2 kB, import-statement)
- `guards-3573102b.mjs` (5.1 kB, import-statement)

### Entry: `src/hash/index.d.ts`

**Output file**: `hash/index.d.mts`
**Bundle size**: 43.5 kB

**Loads these chunks** (code-splitting):
- `uuid-a3117c35.d.mts` (9.1 kB, import-statement)
- `hash-2b2d4c6d.d.mts` (6.1 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)
- `basics-c17e7488.d.mts` (3.9 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 1.1 kB | `src/hash/utils.d.ts` |
| 735 B | `src/hash/Signet.d.ts` |
| 294 B | `src/hash/TextCodec.d.ts` |
| 146 B | `src/hash/core.d.ts` |
| 114 B | `src/hash/Cipher.d.ts` |
| 0 B | `src/hash/index.d.ts` |

### Entry: `src/hash/index.ts`

**Output file**: `hash/index.mjs`
**Bundle size**: 30.1 kB

**Loads these chunks** (code-splitting):
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)
- `basics-1041fc1c.mjs` (65.2 kB, import-statement)
- `parse-ade3c0ce.mjs` (6.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 18.8 kB | `src/hash/Signet.ts` |
| 5.7 kB | `src/hash/TextCodec.ts` |
| 3.9 kB | `src/hash/Cipher.ts` |
| 0 B | `src/hash/index.ts` |

### Entry: `src/http-status/index.d.ts`

**Output file**: `http-status/index.d.mts`
**Bundle size**: 5.2 kB

**Loads these chunks** (code-splitting):
- `http-status-0a4380ff.d.mts` (3.4 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 642 B | `src/http-status/HttpStatus.d.ts` |
| 0 B | `src/http-status/index.d.ts` |

### Entry: `src/http-status/index.ts`

**Output file**: `http-status/index.mjs`
**Bundle size**: 5.4 kB

**Loads these chunks** (code-splitting):
- `constants-205046f1.mjs` (46.6 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 4.7 kB | `src/http-status/HttpStatus.ts` |
| 0 B | `src/http-status/index.ts` |

### Entry: `src/index.d.ts`

**Output file**: `index.d.mts`
**Bundle size**: 66.8 kB

**Loads these chunks** (code-splitting):
- `basics-c17e7488.d.mts` (3.9 kB, import-statement)
- `string-aafbf397.d.mts` (23.0 kB, import-statement)
- `case-3606d821.d.mts` (16.5 kB, import-statement)
- `index-635a11c1.d.mts` (290.1 kB, import-statement)
- `miscellaneous-d4fa91fb.d.mts` (12.1 kB, import-statement)
- `array-31811fb8.d.mts` (6.2 kB, import-statement)
- `query-54b76748.d.mts` (3.6 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 1.4 kB | `src/object/convert.d.ts` |
| 1.4 kB | `src/object/objectify.d.ts` |
| 1.1 kB | `src/array/transform.d.ts` |
| 1.1 kB | `src/array/Finder.d.ts` |
| 1.1 kB | `src/object/sanitize.d.ts` |
| 1019 B | `src/array/calc.d.ts` |
| 999 B | `src/number/basics.d.ts` |
| 792 B | `src/object/basics.d.ts` |
| 680 B | `src/string/convert.d.ts` |
| 555 B | `src/number/convert.d.ts` |
| 519 B | `src/number/utilities.d.ts` |
| 454 B | `src/number/Currency.d.ts` |
| 391 B | `src/number/range.d.ts` |
| 383 B | `src/array/sort.d.ts` |
| 336 B | `src/number/fibonacci.d.ts` |
| 200 B | `src/string/utilities.d.ts` |
| 194 B | `src/string/diff.d.ts` |
| 128 B | `src/string/anagram.d.ts` |
| 104 B | `src/number/percent.d.ts` |
| 96 B | `src/utils/xtras.d.ts` |
| 0 B | `src/index.d.ts` |

### Entry: `src/index.ts`

**Output file**: `index.mjs`
**Bundle size**: 84.2 kB

**Loads these chunks** (code-splitting):
- `basics-1041fc1c.mjs` (65.2 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)
- `case-6fffe93e.mjs` (21.0 kB, import-statement)
- `convert-c86ef0fa.mjs` (47.1 kB, import-statement)
- `constants-c0d25955.mjs` (8.9 kB, import-statement)
- `query-c731f895.mjs` (21.4 kB, import-statement)
- `countries-7cac5376.mjs` (24.5 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 9.3 kB | `src/number/convert.ts` |
| 9.2 kB | `src/number/Unit.ts` |
| 9.0 kB | `src/number/basics.ts` |
| 8.6 kB | `src/array/Finder.ts` |
| 5.5 kB | `src/number/Currency.ts` |
| 5.5 kB | `src/string/diff.ts` |
| 5.2 kB | `src/array/transform.ts` |
| 4.3 kB | `src/object/convert.ts` |
| 3.8 kB | `src/array/calc.ts` |
| 2.6 kB | `src/number/percent.ts` |
| 2.1 kB | `src/string/anagram.ts` |
| 2.1 kB | `src/utils/xtras.ts` |
| 2.0 kB | `src/string/helpers.ts` |
| 2.0 kB | `src/number/fibonacci.ts` |
| 1.8 kB | `src/number/range.ts` |
| 1.7 kB | `src/string/utilities.ts` |
| 1.7 kB | `src/number/helpers.ts` |
| 0 B | `src/index.ts` |

### Entry: `src/paginator.d.ts`

**Output file**: `paginator.d.mts`
**Bundle size**: 5.2 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 521 B | `src/utils/Paginator.d.ts` |
| 0 B | `src/paginator.d.ts` |

### Entry: `src/paginator.ts`

**Output file**: `paginator.mjs`
**Bundle size**: 7.7 kB

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 7.1 kB | `src/utils/Paginator.ts` |
| 0 B | `src/paginator.ts` |

### Entry: `src/pluralizer/index.d.ts`

**Output file**: `pluralizer/index.d.mts`
**Bundle size**: 6.4 kB

**Loads these chunks** (code-splitting):
- `pluralizer-8511e73d.d.mts` (1.4 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 350 B | `src/pluralizer/Pluralizer.d.ts` |
| 0 B | `src/pluralizer/index.d.ts` |

### Entry: `src/pluralizer/index.ts`

**Output file**: `pluralizer/index.mjs`
**Bundle size**: 17.9 kB

**Loads these chunks** (code-splitting):
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 9.1 kB | `src/pluralizer/Pluralizer.ts` |
| 8.0 kB | `src/pluralizer/rules.ts` |
| 0 B | `src/pluralizer/index.ts` |

### Entry: `src/stylog/index.d.ts`

**Output file**: `stylog/index.d.mts`
**Bundle size**: 2.3 kB

**Loads these chunks** (code-splitting):
- `guards-5b086e7c.d.mts` (2.1 kB, import-statement)
- `Stylog-34d3e1c2.d.mts` (20.7 kB, import-statement)
- `Color-7f6462ab.d.mts` (32.3 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 395 B | `src/stylog/utils.d.ts` |
| 0 B | `src/stylog/index.d.ts` |

### Entry: `src/stylog/index.ts`

**Output file**: `stylog/index.mjs`
**Bundle size**: 22.6 kB

**Loads these chunks** (code-splitting):
- `convert-c86ef0fa.mjs` (47.1 kB, import-statement)
- `css-colors-3ec627a6.mjs` (4.3 kB, import-statement)
- `utilities-1f1f1e02.mjs` (14.7 kB, import-statement)
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 16.0 kB | `src/stylog/Stylog.ts` |
| 2.3 kB | `src/stylog/constants.ts` |
| 1.8 kB | `src/stylog/utils.ts` |
| 1.2 kB | `src/stylog/helpers.ts` |
| 192 B | `src/stylog/console.log.ts` |
| 0 B | `src/stylog/index.ts` |

### Entry: `src/types/array.d.ts`

**Output file**: `types/array.d.mts`
**Bundle size**: 971 B

**Loads these chunks** (code-splitting):
- `array-31811fb8.d.mts` (6.2 kB, import-statement)

### Entry: `src/types/array.ts`

**Output file**: `types/array.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/array.ts` |

### Entry: `src/types/colors.d.ts`

**Output file**: `types/colors.d.mts`
**Bundle size**: 1.5 kB

**Loads these chunks** (code-splitting):
- `Color-7f6462ab.d.mts` (32.3 kB, import-statement)

### Entry: `src/types/colors.ts`

**Output file**: `types/colors.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/colors.ts` |

### Entry: `src/types/converter.d.ts`

**Output file**: `types/converter.d.mts`
**Bundle size**: 1.0 kB

**Loads these chunks** (code-splitting):
- `area-860b251b.d.mts` (20.9 kB, import-statement)

### Entry: `src/types/converter.ts`

**Output file**: `types/converter.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/converter.ts` |

### Entry: `src/types/date.d.ts`

**Output file**: `types/date.d.mts`
**Bundle size**: 2.6 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

### Entry: `src/types/date.ts`

**Output file**: `types/date.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/date.ts` |

### Entry: `src/types/form.d.ts`

**Output file**: `types/form.d.mts`
**Bundle size**: 856 B

**Loads these chunks** (code-splitting):
- `form-58aa6a70.d.mts` (5.0 kB, import-statement)

### Entry: `src/types/form.ts`

**Output file**: `types/form.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/form.ts` |

### Entry: `src/types/hash.d.ts`

**Output file**: `types/hash.d.mts`
**Bundle size**: 1.2 kB

**Loads these chunks** (code-splitting):
- `hash-2b2d4c6d.d.mts` (6.1 kB, import-statement)

### Entry: `src/types/hash.ts`

**Output file**: `types/hash.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/hash.ts` |

### Entry: `src/types/http-status.d.ts`

**Output file**: `types/http-status.d.mts`
**Bundle size**: 971 B

**Loads these chunks** (code-splitting):
- `http-status-0a4380ff.d.mts` (3.4 kB, import-statement)

### Entry: `src/types/http-status.ts`

**Output file**: `types/http-status.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/http-status.ts` |

### Entry: `src/types/index.d.ts`

**Output file**: `types/index.d.mts`
**Bundle size**: 1.5 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

### Entry: `src/types/index.ts`

**Output file**: `types/index.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/index.ts` |

### Entry: `src/types/number.d.ts`

**Output file**: `types/number.d.mts`
**Bundle size**: 1.7 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

### Entry: `src/types/number.ts`

**Output file**: `types/number.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/number.ts` |

### Entry: `src/types/object.d.ts`

**Output file**: `types/object.d.mts`
**Bundle size**: 1.8 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

### Entry: `src/types/object.ts`

**Output file**: `types/object.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/object.ts` |

### Entry: `src/types/pluralizer.d.ts`

**Output file**: `types/pluralizer.d.mts`
**Bundle size**: 758 B

**Loads these chunks** (code-splitting):
- `pluralizer-8511e73d.d.mts` (1.4 kB, import-statement)

### Entry: `src/types/pluralizer.ts`

**Output file**: `types/pluralizer.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/pluralizer.ts` |

### Entry: `src/types/string.d.ts`

**Output file**: `types/string.d.mts`
**Bundle size**: 2.2 kB

**Loads these chunks** (code-splitting):
- `string-aafbf397.d.mts` (23.0 kB, import-statement)

### Entry: `src/types/string.ts`

**Output file**: `types/string.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/string.ts` |

### Entry: `src/types/stylog.d.ts`

**Output file**: `types/stylog.d.mts`
**Bundle size**: 846 B

**Loads these chunks** (code-splitting):
- `Stylog-34d3e1c2.d.mts` (20.7 kB, import-statement)

### Entry: `src/types/stylog.ts`

**Output file**: `types/stylog.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/stylog.ts` |

### Entry: `src/types/utils.d.ts`

**Output file**: `types/utils.d.mts`
**Bundle size**: 2.4 kB

**Loads these chunks** (code-splitting):
- `index-635a11c1.d.mts` (290.1 kB, import-statement)

### Entry: `src/types/utils.ts`

**Output file**: `types/utils.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/utils.ts` |

### Entry: `src/types/verbalizer.d.ts`

**Output file**: `types/verbalizer.d.mts`
**Bundle size**: 947 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 148 B | `src/types/verbalizer.d.ts` |

### Entry: `src/types/verbalizer.ts`

**Output file**: `types/verbalizer.mjs`
**Bundle size**: 621 B

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 0 B | `src/types/verbalizer.ts` |

### Entry: `src/verbalizer/index.d.ts`

**Output file**: `verbalizer/index.d.mts`
**Bundle size**: 5.2 kB

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 342 B | `src/verbalizer/Verbalizer.d.ts` |
| 0 B | `src/verbalizer/index.d.ts` |

### Entry: `src/verbalizer/index.ts`

**Output file**: `verbalizer/index.mjs`
**Bundle size**: 15.0 kB

**Loads these chunks** (code-splitting):
- `primitives-73976ecd.mjs` (4.2 kB, import-statement)

**Bundled modules** (sorted by rendered size):

| Rendered Bytes | Module |
|----------------|--------|
| 8.0 kB | `src/verbalizer/Verbalizer.ts` |
| 6.3 kB | `src/verbalizer/rules.ts` |
| 0 B | `src/verbalizer/index.ts` |

## Dependency Chains

For each module, shows what files import it. Use this to understand why a module is included.

### Most Commonly Imported Modules

Modules imported by many files. Extracting these to shared chunks may help.

| Import Count | Module | Imported By |
|--------------|--------|-------------|
| 47 | `src/types/index.d.ts` | `src/colors/name.d.ts`, `src/converter/Converter.d.ts`, `src/date/calculation.d.ts`, `src/date/parse.d.ts`, `src/date/utils.d.ts`, `src/dom/storage.d.ts`, `src/date/guards.d.ts`, `src/guards/non-primitives.d.ts`, `src/guards/primitives.d.ts`, `src/number/guards.d.ts`, `src/hash/Signet.d.ts`, `src/hash/utils.d.ts`, `src/http-status/HttpStatus.d.ts`, `src/number/basics.d.ts`, `src/number/Currency.d.ts`, `src/number/fibonacci.d.ts`, `src/number/convert.d.ts`, `src/number/utilities.d.ts`, `src/array/calc.d.ts`, `src/array/Finder.d.ts`, `src/array/sort.d.ts`, `src/array/transform.d.ts`, `src/object/objectify.d.ts`, `src/object/sanitize.d.ts`, `src/utils/Paginator.d.ts`, `src/types/colors.d.ts`, `src/converter/data.d.ts`, `src/converter/length.d.ts`, `src/converter/mass.d.ts`, `src/converter/temp.d.ts`, `src/converter/time.d.ts`, `src/converter/volume.d.ts`, `src/converter/base.d.ts`, `src/converter/area.d.ts`, `src/types/array.d.ts`, `src/types/form.d.ts`, `src/types/hash.d.ts`, `src/types/object.d.ts`, `src/types/utils.d.ts`, `src/types/number.d.ts`, `src/types/date.d.ts`, `src/array/basics.d.ts`, `src/utils/miscellaneous.d.ts`, `src/types/pluralizer.d.ts`, `src/types/string.d.ts`, `src/guards/specials.d.ts`, `src/hash/uuid.d.ts` |
| 41 | `src/guards/primitives.ts` | `src/colors/initials.ts`, `src/colors/name.ts`, `src/date/calculation.ts`, `src/date/utils.ts`, `src/form/convert.ts`, `src/form/transform.ts`, `src/hash/Cipher.ts`, `src/hash/Signet.ts`, `src/hash/TextCodec.ts`, `src/string/anagram.ts`, `src/number/basics.ts`, `src/number/convert.ts`, `src/number/range.ts`, `src/array/transform.ts`, `src/array/Finder.ts`, `src/object/convert.ts`, `src/utils/xtras.ts`, `src/pluralizer/Pluralizer.ts`, `src/stylog/helpers.ts`, `src/stylog/Stylog.ts`, `src/verbalizer/Verbalizer.ts`, `src/array/sort.ts`, `src/utils/miscellaneous.ts`, `src/hash/utils.ts`, `src/hash/helpers.ts`, `src/hash/core.ts`, `src/string/basics.ts`, `src/string/case.ts`, `src/number/guards.ts`, `src/string/convert.ts`, `src/guards/index.ts`, `src/colors/utils.ts`, `src/date/guards.ts`, `src/date/helpers.ts`, `src/date/parse.ts`, `src/form/guards.ts`, `src/object/sanitize.ts`, `src/dom/query.ts`, `src/guards/non-primitives.ts`, `src/guards/specials.ts`, `src/number/utilities.ts` |
| 30 | `src/types/object.d.ts` | `src/colors/name.d.ts`, `src/form/convert.d.ts`, `src/guards/non-primitives.d.ts`, `src/hash/Signet.d.ts`, `src/array/calc.d.ts`, `src/array/Finder.d.ts`, `src/array/sort.d.ts`, `src/array/transform.d.ts`, `src/object/basics.d.ts`, `src/object/objectify.d.ts`, `src/object/sanitize.d.ts`, `src/object/convert.d.ts`, `src/utils/xtras.d.ts`, `src/types/colors.d.ts`, `src/converter/data.d.ts`, `src/converter/length.d.ts`, `src/converter/mass.d.ts`, `src/converter/temp.d.ts`, `src/converter/time.d.ts`, `src/converter/volume.d.ts`, `src/converter/area.d.ts`, `src/types/array.d.ts`, `src/types/form.d.ts`, `src/types/hash.d.ts`, `src/types/utils.d.ts`, `src/types/index.d.ts`, `src/array/basics.d.ts`, `src/utils/miscellaneous.d.ts`, `src/dom/query.d.ts`, `src/types/string.d.ts` |
| 24 | `src/guards/non-primitives.ts` | `src/colors/name.ts`, `src/date/calculation.ts`, `src/date/utils.ts`, `src/form/convert.ts`, `src/hash/Signet.ts`, `src/string/anagram.ts`, `src/array/transform.ts`, `src/array/calc.ts`, `src/array/Finder.ts`, `src/object/convert.ts`, `src/stylog/helpers.ts`, `src/object/helpers.ts`, `src/array/sort.ts`, `src/utils/miscellaneous.ts`, `src/hash/helpers.ts`, `src/string/basics.ts`, `src/object/basics.ts`, `src/array/basics.ts`, `src/string/convert.ts`, `src/guards/index.ts`, `src/date/guards.ts`, `src/object/sanitize.ts`, `src/object/objectify.ts`, `src/guards/specials.ts` |
| 15 | `src/number/utilities.ts` | `src/colors/Color.ts`, `src/colors/name.ts`, `src/converter/base.ts`, `src/converter/temp.ts`, `src/date/calculation.ts`, `src/date/utils.ts`, `src/number/basics.ts`, `src/number/Currency.ts`, `src/number/convert.ts`, `src/index.ts`, `src/pluralizer/Pluralizer.ts`, `src/object/helpers.ts`, `src/number/guards.ts`, `src/date/guards.ts`, `src/date/helpers.ts` |
| 13 | `src/types/number.d.ts` | `src/colors/initials.d.ts`, `src/colors/name.d.ts`, `src/colors/utils.d.ts`, `src/number/basics.d.ts`, `src/number/Currency.d.ts`, `src/number/percent.d.ts`, `src/number/convert.d.ts`, `src/number/utilities.d.ts`, `src/number/range.d.ts`, `src/types/colors.d.ts`, `src/colors/Color.d.ts`, `src/number/Unit.d.ts`, `src/types/date.d.ts` |
| 13 | `src/guards/specials.ts` | `src/hash/Cipher.ts`, `src/hash/TextCodec.ts`, `src/hash/index.ts`, `src/number/convert.ts`, `src/stylog/Stylog.ts`, `src/utils/miscellaneous.ts`, `src/hash/utils.ts`, `src/hash/helpers.ts`, `src/hash/uuid.ts`, `src/guards/index.ts`, `src/date/guards.ts`, `src/date/parse.ts`, `src/number/utilities.ts` |
| 12 | `src/types/utils.d.ts` | `src/guards/non-primitives.d.ts`, `src/object/basics.d.ts`, `src/utils/Paginator.d.ts`, `src/types/colors.d.ts`, `src/types/converter.d.ts`, `src/types/form.d.ts`, `src/types/http-status.d.ts`, `src/types/object.d.ts`, `src/types/number.d.ts`, `src/types/date.d.ts`, `src/utils/miscellaneous.d.ts`, `src/types/string.d.ts` |
| 10 | `src/converter/constants.ts` | `src/constants.ts`, `src/converter/base.ts`, `src/converter/area.ts`, `src/converter/data.ts`, `src/converter/length.ts`, `src/converter/mass.ts`, `src/converter/temp.ts`, `src/converter/time.ts`, `src/converter/volume.ts`, `src/converter/Converter.ts` |
| 10 | `src/colors/guards.ts` | `src/colors/Color.ts`, `src/colors/name.ts`, `src/colors/index.ts`, `src/stylog/utils.ts`, `src/stylog/Stylog.ts`, `src/stylog/index.ts`, `src/colors/helpers.ts`, `src/guards/index.ts`, `src/colors/utils.ts`, `src/colors/convert.ts` |
| 9 | `src/types/colors.d.ts` | `src/colors/convert.d.ts`, `src/colors/initials.d.ts`, `src/colors/name.d.ts`, `src/colors/random.d.ts`, `src/colors/utils.d.ts`, `src/stylog/utils.d.ts`, `src/colors/Color.d.ts`, `src/types/stylog.d.ts`, `src/colors/guards.d.ts` |
| 9 | `src/types/converter.d.ts` | `src/converter/Converter.d.ts`, `src/converter/data.d.ts`, `src/converter/length.d.ts`, `src/converter/mass.d.ts`, `src/converter/temp.d.ts`, `src/converter/time.d.ts`, `src/converter/volume.d.ts`, `src/converter/base.d.ts`, `src/converter/area.d.ts` |
| 8 | `src/converter/base.ts` | `src/converter/area.ts`, `src/converter/data.ts`, `src/converter/length.ts`, `src/converter/mass.ts`, `src/converter/temp.ts`, `src/converter/time.ts`, `src/converter/volume.ts`, `src/converter/Converter.ts` |
| 8 | `src/converter/base.d.ts` | `src/converter/data.d.ts`, `src/converter/length.d.ts`, `src/converter/mass.d.ts`, `src/converter/temp.d.ts`, `src/converter/time.d.ts`, `src/converter/volume.d.ts`, `src/types/converter.d.ts`, `src/converter/area.d.ts` |
| 8 | `src/colors/helpers.ts` | `src/colors/random.ts`, `src/colors/Color.ts`, `src/colors/initials.ts`, `src/colors/name.ts`, `src/stylog/Stylog.ts`, `src/colors/guards.ts`, `src/colors/utils.ts`, `src/colors/convert.ts` |
| 8 | `src/date/guards.ts` | `src/date/utils.ts`, `src/date/greet.ts`, `src/form/convert.ts`, `src/utils/miscellaneous.ts`, `src/guards/index.ts`, `src/date/parse.ts`, `src/object/sanitize.ts`, `src/object/objectify.ts` |
| 8 | `src/types/date.d.ts` | `src/date/calculation.d.ts`, `src/date/greet.d.ts`, `src/date/parse.d.ts`, `src/date/utils.d.ts`, `src/date/guards.d.ts`, `src/types/hash.d.ts`, `src/date/constants.d.ts`, `src/types/index.d.ts` |
| 7 | `src/utils/miscellaneous.ts` | `src/hash/Signet.ts`, `src/array/transform.ts`, `src/index.ts`, `src/object/basics.ts`, `src/guards/index.ts`, `src/object/objectify.ts`, `src/dom/query.ts` |
| 7 | `src/hash/utils.ts` | `src/hash/Cipher.ts`, `src/hash/Signet.ts`, `src/hash/TextCodec.ts`, `src/hash/index.ts`, `src/hash/helpers.ts`, `src/hash/core.ts`, `src/hash/uuid.ts` |
| 7 | `src/colors/convert.ts` | `src/colors/random.ts`, `src/colors/Color.ts`, `src/colors/name.ts`, `src/colors/index.ts`, `src/stylog/utils.ts`, `src/stylog/Stylog.ts`, `src/colors/helpers.ts` |
| 7 | `src/types/string.d.ts` | `src/string/anagram.d.ts`, `src/string/convert.d.ts`, `src/string/diff.d.ts`, `src/string/basics.d.ts`, `src/string/case.d.ts`, `src/types/form.d.ts`, `src/dom/query.d.ts` |
| 6 | `src/hash/helpers.ts` | `src/hash/Cipher.ts`, `src/hash/Signet.ts`, `src/hash/TextCodec.ts`, `src/hash/utils.ts`, `src/hash/core.ts`, `src/hash/uuid.ts` |
| 6 | `src/colors/utils.ts` | `src/colors/random.ts`, `src/colors/Color.ts`, `src/colors/initials.ts`, `src/colors/name.ts`, `src/colors/index.ts`, `src/colors/convert.ts` |
| 5 | `src/types/array.d.ts` | `src/array/Finder.d.ts`, `src/array/sort.d.ts`, `src/array/transform.d.ts`, `src/types/form.d.ts`, `src/array/basics.d.ts` |
| 5 | `src/string/basics.ts` | `src/form/convert.ts`, `src/hash/index.ts`, `src/index.ts`, `src/string/convert.ts`, `src/object/sanitize.ts` |
| 5 | `src/number/constants.ts` | `src/constants.ts`, `src/number/helpers.ts`, `src/number/Unit.ts`, `src/number/convert.ts`, `src/number/utilities.ts` |
| 5 | `src/date/constants.ts` | `src/constants.ts`, `src/date/calculation.ts`, `src/date/utils.ts`, `src/date/helpers.ts`, `src/date/parse.ts` |
| 5 | `src/colors/css-colors.ts` | `src/colors/Color.ts`, `src/colors/name.ts`, `src/constants.ts`, `src/stylog/Stylog.ts`, `src/colors/guards.ts` |
| 4 | `src/object/helpers.ts` | `src/array/transform.ts`, `src/array/calc.ts`, `src/array/sort.ts`, `src/utils/miscellaneous.ts` |
| 4 | `src/form/guards.ts` | `src/form/convert.ts`, `src/dom/index.ts`, `src/object/sanitize.ts`, `src/object/objectify.ts` |
| 4 | `src/object/sanitize.ts` | `src/form/transform.ts`, `src/index.ts`, `src/object/objectify.ts`, `src/dom/query.ts` |
| 3 | `src/number/helpers.ts` | `src/number/basics.ts`, `src/number/convert.ts`, `src/number/range.ts` |
| 3 | `src/number/basics.ts` | `src/number/percent.ts`, `src/array/calc.ts`, `src/index.ts` |
| 3 | `src/stylog/constants.ts` | `src/stylog/helpers.ts`, `src/stylog/utils.ts`, `src/stylog/Stylog.ts` |
| 3 | `src/array/basics.ts` | `src/number/range.ts`, `src/index.ts`, `src/guards/index.ts` |
| 3 | `src/number/guards.ts` | `src/number/percent.ts`, `src/number/range.ts`, `src/guards/index.ts` |
| 3 | `src/number/prime.ts` | `src/number/range.ts`, `src/index.ts`, `src/guards/index.ts` |
| 3 | `src/guards/index.ts` | `src/stylog/Stylog.ts`, `src/colors/guards.ts`, `src/form/guards.ts` |
| 3 | `src/types/form.d.ts` | `src/form/convert.d.ts`, `src/form/guards.d.ts`, `src/form/transform.d.ts` |
| 3 | `src/colors/guards.d.ts` | `src/colors/index.d.ts`, `src/guards/index.d.ts`, `src/stylog/index.d.ts` |
| 3 | `src/types/hash.d.ts` | `src/hash/Signet.d.ts`, `src/guards/specials.d.ts`, `src/hash/uuid.d.ts` |
| 3 | `src/date/helpers.ts` | `src/date/calculation.ts`, `src/date/utils.ts`, `src/hash/Signet.ts` |
| 3 | `src/dom/query.ts` | `src/form/transform.ts`, `src/dom/index.ts`, `src/index.ts` |
| 3 | `src/date/timezone.ts` | `src/constants.ts`, `src/date/utils.ts`, `src/date/guards.ts` |
| 2 | `src/colors/random.ts` | `src/colors/Color.ts`, `src/colors/index.ts` |
| 2 | `src/date/utils.ts` | `src/date/greet.ts`, `src/date/index.ts` |
| 2 | `src/string/utilities.ts` | `src/string/helpers.ts`, `src/index.ts` |
| 2 | `src/array/transform.ts` | `src/array/calc.ts`, `src/index.ts` |
| 2 | `src/stylog/utils.ts` | `src/stylog/Stylog.ts`, `src/stylog/index.ts` |
| 2 | `src/colors/Color.d.ts` | `src/colors/index.d.ts`, `src/types/colors.d.ts` |
| 2 | `src/types/stylog.d.ts` | `src/stylog/utils.d.ts`, `src/stylog/Stylog.d.ts` |
| 2 | `src/stylog/Stylog.d.ts` | `src/stylog/index.d.ts`, `src/types/stylog.d.ts` |
| 2 | `src/converter/data.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/converter/length.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/converter/mass.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/converter/temp.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/converter/time.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/converter/volume.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/converter/area.d.ts` | `src/converter/Converter.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/array/sort.ts` | `src/index.ts`, `src/utils/miscellaneous.ts` |
| 2 | `src/hash/core.ts` | `src/hash/index.ts`, `src/hash/uuid.ts` |
| 2 | `src/hash/uuid.ts` | `src/hash/index.ts`, `src/guards/index.ts` |
| 2 | `src/string/basics.d.ts` | `src/hash/index.d.ts`, `src/index.d.ts` |
| 2 | `src/string/case.d.ts` | `src/change-case.d.ts`, `src/index.d.ts` |
| 2 | `src/string/case.ts` | `src/change-case.ts`, `src/index.ts` |
| 2 | `src/string/constants.d.ts` | `src/constants.d.ts`, `src/types/string.d.ts` |
| 2 | `src/http-status/constants.ts` | `src/constants.ts`, `src/http-status/HttpStatus.ts` |
| 2 | `src/converter/constants.d.ts` | `src/constants.d.ts`, `src/types/converter.d.ts` |
| 2 | `src/string/constants.ts` | `src/constants.ts`, `src/string/case.ts` |
| 2 | `src/colors/constants.ts` | `src/colors/initials.ts`, `src/constants.ts` |
| 2 | `src/http-status/constants.d.ts` | `src/constants.d.ts`, `src/types/http-status.d.ts` |
| 2 | `src/object/basics.ts` | `src/index.ts`, `src/array/basics.ts` |
| 2 | `src/string/convert.ts` | `src/index.ts`, `src/string/guards.ts` |
| 2 | `src/object/countries.ts` | `src/constants.ts`, `src/utils/xtras.ts` |
| 2 | `src/colors/css-colors.d.ts` | `src/constants.d.ts`, `src/types/colors.d.ts` |
| 2 | `src/date/constants.d.ts` | `src/constants.d.ts`, `src/types/date.d.ts` |
| 2 | `src/date/timezone.d.ts` | `src/constants.d.ts`, `src/types/date.d.ts` |
| 2 | `src/number/constants.d.ts` | `src/constants.d.ts`, `src/types/number.d.ts` |
| 2 | `src/number/Unit.d.ts` | `src/index.d.ts`, `src/types/number.d.ts` |
| 2 | `src/object/countries.d.ts` | `src/constants.d.ts`, `src/types/object.d.ts` |
| 2 | `src/array/basics.d.ts` | `src/guards/index.d.ts`, `src/index.d.ts` |
| 2 | `src/number/prime.d.ts` | `src/guards/index.d.ts`, `src/index.d.ts` |
| 2 | `src/utils/miscellaneous.d.ts` | `src/guards/index.d.ts`, `src/index.d.ts` |
| 2 | `src/date/parse.ts` | `src/date/index.ts`, `src/hash/Signet.ts` |
| 2 | `src/dom/query.d.ts` | `src/dom/index.d.ts`, `src/index.d.ts` |
| 2 | `src/object/objectify.ts` | `src/index.ts`, `src/dom/query.ts` |
| 2 | `src/guards/specials.d.ts` | `src/guards/index.d.ts`, `src/hash/index.d.ts` |
| 2 | `src/hash/uuid.d.ts` | `src/guards/index.d.ts`, `src/hash/index.d.ts` |

## Full Module Graph

Complete dependency information for each module.

### `src/array/Finder.d.ts`

- **Rendered size**: 1.1 kB
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/array.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/array/Finder.ts`

- **Rendered size**: 8.6 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/array/basics.d.ts`

- **Rendered size**: 568 B
- **Imported by** (2 files): `src/guards/index.d.ts` `src/index.d.ts`
- **Imports**:
  - `src/types/array.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/array/basics.ts`

- **Rendered size**: 2.6 kB
- **Imported by** (3 files): `src/number/range.ts` `src/index.ts` `src/guards/index.ts`
- **Imports**:
  - `src/object/basics.ts`
  - `src/guards/non-primitives.ts`

### `src/array/calc.d.ts`

- **Rendered size**: 1019 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/array/calc.ts`

- **Rendered size**: 3.8 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/number/basics.ts`
  - `src/array/transform.ts`
  - `src/object/helpers.ts`
  - `src/guards/non-primitives.ts`

### `src/array/sort.d.ts`

- **Rendered size**: 383 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/array.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/array/sort.ts`

- **Rendered size**: 3.5 kB
- **Imported by** (2 files): `src/index.ts` `src/utils/miscellaneous.ts`
- **Imports**:
  - `src/object/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/array/transform.d.ts`

- **Rendered size**: 1.1 kB
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/array.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/array/transform.ts`

- **Rendered size**: 5.2 kB
- **Imported by** (2 files): `src/array/calc.ts` `src/index.ts`
- **Imports**:
  - `src/object/helpers.ts`
  - `src/utils/miscellaneous.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/change-case.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/string/case.d.ts`

### `src/change-case.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/string/case.ts`

### `src/colors/Color.d.ts`

- **Rendered size**: 1.5 kB
- **Imported by** (2 files): `src/colors/index.d.ts` `src/types/colors.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`
  - `src/types/number.d.ts`

### `src/colors/Color.ts`

- **Rendered size**: 21.6 kB
- **Imported by** (1 files): `src/colors/index.ts`
- **Imports**:
  - `src/colors/random.ts`
  - `src/colors/helpers.ts`
  - `src/colors/guards.ts`
  - `src/colors/utils.ts`
  - `src/colors/convert.ts`
  - `src/colors/css-colors.ts`
  - `src/number/utilities.ts`

### `src/colors/constants.d.ts`

- **Rendered size**: 141 B
- **Imported by** (1 files): `src/constants.d.ts`

### `src/colors/constants.ts`

- **Rendered size**: 696 B
- **Imported by** (2 files): `src/colors/initials.ts` `src/constants.ts`

### `src/colors/convert.d.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (1 files): `src/colors/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`

### `src/colors/convert.ts`

- **Rendered size**: 10.2 kB
- **Imported by** (7 files): `src/colors/random.ts` `src/colors/Color.ts` `src/colors/name.ts` `src/colors/index.ts` `src/stylog/utils.ts` `src/stylog/Stylog.ts` `src/colors/helpers.ts`
- **Imports**:
  - `src/colors/helpers.ts`
  - `src/colors/guards.ts`
  - `src/colors/utils.ts`

### `src/colors/css-colors.d.ts`

- **Rendered size**: 1.0 kB
- **Imported by** (2 files): `src/constants.d.ts` `src/types/colors.d.ts`

### `src/colors/css-colors.ts`

- **Rendered size**: 3.7 kB
- **Imported by** (5 files): `src/colors/Color.ts` `src/colors/name.ts` `src/constants.ts` `src/stylog/Stylog.ts` `src/colors/guards.ts`

### `src/colors/guards.d.ts`

- **Rendered size**: 478 B
- **Imported by** (3 files): `src/colors/index.d.ts` `src/guards/index.d.ts` `src/stylog/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`

### `src/colors/guards.ts`

- **Rendered size**: 2.5 kB
- **Imported by** (10 files): `src/colors/Color.ts` `src/colors/name.ts` `src/colors/index.ts` `src/stylog/utils.ts` `src/stylog/Stylog.ts` `src/stylog/index.ts` `src/colors/helpers.ts` `src/guards/index.ts` `src/colors/utils.ts` `src/colors/convert.ts`
- **Imports**:
  - `src/colors/helpers.ts`
  - `src/guards/index.ts`
  - `src/colors/css-colors.ts`

### `src/colors/helpers.ts`

- **Rendered size**: 3.5 kB
- **Imported by** (8 files): `src/colors/random.ts` `src/colors/Color.ts` `src/colors/initials.ts` `src/colors/name.ts` `src/stylog/Stylog.ts` `src/colors/guards.ts` `src/colors/utils.ts` `src/colors/convert.ts`
- **Imports**:
  - `src/colors/guards.ts`
  - `src/colors/convert.ts`

### `src/colors/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/colors/convert.d.ts`
  - `src/colors/initials.d.ts`
  - `src/colors/name.d.ts`
  - `src/colors/random.d.ts`
  - `src/colors/utils.d.ts`
  - `src/colors/Color.d.ts`
  - `src/colors/guards.d.ts`

### `src/colors/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/colors/random.ts`
  - `src/colors/Color.ts`
  - `src/colors/initials.ts`
  - `src/colors/name.ts`
  - `src/colors/guards.ts`
  - `src/colors/utils.ts`
  - `src/colors/convert.ts`

### `src/colors/initials.d.ts`

- **Rendered size**: 242 B
- **Imported by** (1 files): `src/colors/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`
  - `src/types/number.d.ts`

### `src/colors/initials.ts`

- **Rendered size**: 2.0 kB
- **Imported by** (1 files): `src/colors/index.ts`
- **Imports**:
  - `src/colors/constants.ts`
  - `src/colors/helpers.ts`
  - `src/colors/utils.ts`
  - `src/guards/primitives.ts`

### `src/colors/name.d.ts`

- **Rendered size**: 370 B
- **Imported by** (1 files): `src/colors/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`
  - `src/types/object.d.ts`
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/colors/name.ts`

- **Rendered size**: 11.6 kB
- **Imported by** (1 files): `src/colors/index.ts`
- **Imports**:
  - `src/colors/helpers.ts`
  - `src/colors/guards.ts`
  - `src/colors/utils.ts`
  - `src/colors/convert.ts`
  - `src/colors/css-colors.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`
  - `src/number/utilities.ts`

### `src/colors/random.d.ts`

- **Rendered size**: 252 B
- **Imported by** (1 files): `src/colors/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`

### `src/colors/random.ts`

- **Rendered size**: 2.2 kB
- **Imported by** (2 files): `src/colors/Color.ts` `src/colors/index.ts`
- **Imports**:
  - `src/colors/helpers.ts`
  - `src/colors/utils.ts`
  - `src/colors/convert.ts`

### `src/colors/utils.d.ts`

- **Rendered size**: 509 B
- **Imported by** (1 files): `src/colors/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`
  - `src/types/number.d.ts`

### `src/colors/utils.ts`

- **Rendered size**: 2.9 kB
- **Imported by** (6 files): `src/colors/random.ts` `src/colors/Color.ts` `src/colors/initials.ts` `src/colors/name.ts` `src/colors/index.ts` `src/colors/convert.ts`
- **Imports**:
  - `src/colors/helpers.ts`
  - `src/colors/guards.ts`
  - `src/guards/primitives.ts`

### `src/constants.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/date/seasons.d.ts`
  - `src/colors/constants.d.ts`
  - `src/string/constants.d.ts`
  - `src/converter/constants.d.ts`
  - `src/http-status/constants.d.ts`
  - `src/colors/css-colors.d.ts`
  - `src/date/constants.d.ts`
  - `src/date/timezone.d.ts`
  - `src/number/constants.d.ts`
  - `src/object/countries.d.ts`

### `src/constants.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/date/seasons.ts`
  - `src/http-status/constants.ts`
  - `src/string/constants.ts`
  - `src/colors/constants.ts`
  - `src/number/constants.ts`
  - `src/converter/constants.ts`
  - `src/date/constants.ts`
  - `src/object/countries.ts`
  - `src/colors/css-colors.ts`
  - `src/date/timezone.ts`

### `src/converter/Converter.d.ts`

- **Rendered size**: 170 B
- **Imported by** (1 files): `src/converter/index.d.ts`
- **Imports**:
  - `src/converter/data.d.ts`
  - `src/converter/length.d.ts`
  - `src/converter/mass.d.ts`
  - `src/converter/temp.d.ts`
  - `src/converter/time.d.ts`
  - `src/converter/volume.d.ts`
  - `src/types/converter.d.ts`
  - `src/converter/area.d.ts`
  - `src/types/index.d.ts`

### `src/converter/Converter.ts`

- **Rendered size**: 923 B
- **Imported by** (1 files): `src/converter/index.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/area.ts`
  - `src/converter/data.ts`
  - `src/converter/length.ts`
  - `src/converter/mass.ts`
  - `src/converter/temp.ts`
  - `src/converter/time.ts`
  - `src/converter/volume.ts`
  - `src/converter/constants.ts`

### `src/converter/area.d.ts`

- **Rendered size**: 679 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/area.ts`

- **Rendered size**: 3.4 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`

### `src/converter/base.d.ts`

- **Rendered size**: 1000 B
- **Imported by** (8 files): `src/converter/data.d.ts` `src/converter/length.d.ts` `src/converter/mass.d.ts` `src/converter/temp.d.ts` `src/converter/time.d.ts` `src/converter/volume.d.ts` `src/types/converter.d.ts` `src/converter/area.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/types/index.d.ts`

### `src/converter/base.ts`

- **Rendered size**: 5.9 kB
- **Imported by** (8 files): `src/converter/area.ts` `src/converter/data.ts` `src/converter/length.ts` `src/converter/mass.ts` `src/converter/temp.ts` `src/converter/time.ts` `src/converter/volume.ts` `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/constants.ts`
  - `src/number/utilities.ts`

### `src/converter/constants.d.ts`

- **Rendered size**: 129 B
- **Imported by** (2 files): `src/constants.d.ts` `src/types/converter.d.ts`

### `src/converter/constants.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (10 files): `src/constants.ts` `src/converter/base.ts` `src/converter/area.ts` `src/converter/data.ts` `src/converter/length.ts` `src/converter/mass.ts` `src/converter/temp.ts` `src/converter/time.ts` `src/converter/volume.ts` `src/converter/Converter.ts`

### `src/converter/data.d.ts`

- **Rendered size**: 679 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/data.ts`

- **Rendered size**: 3.1 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`

### `src/converter/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/converter/Converter.d.ts`

### `src/converter/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/converter/Converter.ts`

### `src/converter/length.d.ts`

- **Rendered size**: 707 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/length.ts`

- **Rendered size**: 3.3 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`

### `src/converter/mass.d.ts`

- **Rendered size**: 679 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/mass.ts`

- **Rendered size**: 3.1 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`

### `src/converter/temp.d.ts`

- **Rendered size**: 686 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/temp.ts`

- **Rendered size**: 3.5 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`
  - `src/number/utilities.ts`

### `src/converter/time.d.ts`

- **Rendered size**: 679 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/time.ts`

- **Rendered size**: 3.1 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`

### `src/converter/volume.d.ts`

- **Rendered size**: 707 B
- **Imported by** (2 files): `src/converter/Converter.d.ts` `src/types/converter.d.ts`
- **Imports**:
  - `src/types/converter.d.ts`
  - `src/converter/base.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/converter/volume.ts`

- **Rendered size**: 3.7 kB
- **Imported by** (1 files): `src/converter/Converter.ts`
- **Imports**:
  - `src/converter/base.ts`
  - `src/converter/constants.ts`

### `src/date/calculation.d.ts`

- **Rendered size**: 155 B
- **Imported by** (1 files): `src/date/index.d.ts`
- **Imports**:
  - `src/types/date.d.ts`
  - `src/types/index.d.ts`

### `src/date/calculation.ts`

- **Rendered size**: 1.2 kB
- **Imported by** (1 files): `src/date/index.ts`
- **Imports**:
  - `src/date/constants.ts`
  - `src/date/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`
  - `src/number/utilities.ts`

### `src/date/constants.d.ts`

- **Rendered size**: 963 B
- **Imported by** (2 files): `src/constants.d.ts` `src/types/date.d.ts`
- **Imports**:
  - `src/types/date.d.ts`

### `src/date/constants.ts`

- **Rendered size**: 3.7 kB
- **Imported by** (5 files): `src/constants.ts` `src/date/calculation.ts` `src/date/utils.ts` `src/date/helpers.ts` `src/date/parse.ts`

### `src/date/greet.d.ts`

- **Rendered size**: 90 B
- **Imported by** (1 files): `src/date/index.d.ts`
- **Imports**:
  - `src/types/date.d.ts`

### `src/date/greet.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (1 files): `src/date/index.ts`
- **Imports**:
  - `src/date/utils.ts`
  - `src/date/guards.ts`

### `src/date/guards.d.ts`

- **Rendered size**: 565 B
- **Imported by** (1 files): `src/guards/index.d.ts`
- **Imports**:
  - `src/types/date.d.ts`
  - `src/types/index.d.ts`

### `src/date/guards.ts`

- **Rendered size**: 4.1 kB
- **Imported by** (8 files): `src/date/utils.ts` `src/date/greet.ts` `src/form/convert.ts` `src/utils/miscellaneous.ts` `src/guards/index.ts` `src/date/parse.ts` `src/object/sanitize.ts` `src/object/objectify.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/date/timezone.ts`
  - `src/guards/non-primitives.ts`
  - `src/guards/specials.ts`
  - `src/number/utilities.ts`

### `src/date/helpers.ts`

- **Rendered size**: 3.3 kB
- **Imported by** (3 files): `src/date/calculation.ts` `src/date/utils.ts` `src/hash/Signet.ts`
- **Imports**:
  - `src/date/constants.ts`
  - `src/guards/primitives.ts`
  - `src/number/utilities.ts`

### `src/date/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/date/calculation.d.ts`
  - `src/date/greet.d.ts`
  - `src/date/parse.d.ts`
  - `src/date/utils.d.ts`

### `src/date/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/date/calculation.ts`
  - `src/date/utils.ts`
  - `src/date/greet.ts`
  - `src/date/parse.ts`

### `src/date/parse.d.ts`

- **Rendered size**: 113 B
- **Imported by** (1 files): `src/date/index.d.ts`
- **Imports**:
  - `src/types/date.d.ts`
  - `src/types/index.d.ts`

### `src/date/parse.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (2 files): `src/date/index.ts` `src/hash/Signet.ts`
- **Imports**:
  - `src/date/constants.ts`
  - `src/date/guards.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`

### `src/date/seasons.d.ts`

- **Rendered size**: 1.1 kB
- **Imported by** (1 files): `src/constants.d.ts`

### `src/date/seasons.ts`

- **Rendered size**: 5.0 kB
- **Imported by** (1 files): `src/constants.ts`

### `src/date/timezone.d.ts`

- **Rendered size**: 22.2 kB
- **Imported by** (2 files): `src/constants.d.ts` `src/types/date.d.ts`

### `src/date/timezone.ts`

- **Rendered size**: 107.2 kB
- **Imported by** (3 files): `src/constants.ts` `src/date/utils.ts` `src/date/guards.ts`

### `src/date/utils.d.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (1 files): `src/date/index.d.ts`
- **Imports**:
  - `src/types/date.d.ts`
  - `src/types/index.d.ts`

### `src/date/utils.ts`

- **Rendered size**: 11.6 kB
- **Imported by** (2 files): `src/date/greet.ts` `src/date/index.ts`
- **Imports**:
  - `src/date/constants.ts`
  - `src/date/guards.ts`
  - `src/date/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/date/timezone.ts`
  - `src/guards/non-primitives.ts`
  - `src/number/utilities.ts`

### `src/dom/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/dom/storage.d.ts`
  - `src/dom/utils.d.ts`
  - `src/form/convert.d.ts`
  - `src/form/guards.d.ts`
  - `src/form/transform.d.ts`
  - `src/dom/query.d.ts`

### `src/dom/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/dom/storage.ts`
  - `src/dom/utils.ts`
  - `src/form/convert.ts`
  - `src/form/transform.ts`
  - `src/form/guards.ts`
  - `src/dom/query.ts`

### `src/dom/query.d.ts`

- **Rendered size**: 523 B
- **Imported by** (2 files): `src/dom/index.d.ts` `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/string.d.ts`

### `src/dom/query.ts`

- **Rendered size**: 4.1 kB
- **Imported by** (3 files): `src/form/transform.ts` `src/dom/index.ts` `src/index.ts`
- **Imports**:
  - `src/utils/miscellaneous.ts`
  - `src/guards/primitives.ts`
  - `src/object/sanitize.ts`
  - `src/object/objectify.ts`

### `src/dom/storage.d.ts`

- **Rendered size**: 666 B
- **Imported by** (1 files): `src/dom/index.d.ts`
- **Imports**:
  - `src/types/index.d.ts`

### `src/dom/storage.ts`

- **Rendered size**: 2.6 kB
- **Imported by** (1 files): `src/dom/index.ts`

### `src/dom/utils.d.ts`

- **Rendered size**: 232 B
- **Imported by** (1 files): `src/dom/index.d.ts`

### `src/dom/utils.ts`

- **Rendered size**: 2.0 kB
- **Imported by** (1 files): `src/dom/index.ts`

### `src/form/convert.d.ts`

- **Rendered size**: 183 B
- **Imported by** (1 files): `src/dom/index.d.ts`
- **Imports**:
  - `src/types/form.d.ts`
  - `src/types/object.d.ts`

### `src/form/convert.ts`

- **Rendered size**: 7.5 kB
- **Imported by** (1 files): `src/dom/index.ts`
- **Imports**:
  - `src/string/basics.ts`
  - `src/date/guards.ts`
  - `src/guards/primitives.ts`
  - `src/form/guards.ts`
  - `src/guards/non-primitives.ts`

### `src/form/guards.d.ts`

- **Rendered size**: 651 B
- **Imported by** (1 files): `src/dom/index.d.ts`
- **Imports**:
  - `src/types/form.d.ts`

### `src/form/guards.ts`

- **Rendered size**: 3.4 kB
- **Imported by** (4 files): `src/form/convert.ts` `src/dom/index.ts` `src/object/sanitize.ts` `src/object/objectify.ts`
- **Imports**:
  - `src/guards/index.ts`
  - `src/guards/primitives.ts`

### `src/form/transform.d.ts`

- **Rendered size**: 331 B
- **Imported by** (1 files): `src/dom/index.d.ts`
- **Imports**:
  - `src/types/form.d.ts`

### `src/form/transform.ts`

- **Rendered size**: 2.0 kB
- **Imported by** (1 files): `src/dom/index.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/object/sanitize.ts`
  - `src/dom/query.ts`

### `src/guards/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/date/guards.d.ts`
  - `src/guards/non-primitives.d.ts`
  - `src/guards/primitives.d.ts`
  - `src/number/guards.d.ts`
  - `src/string/guards.d.ts`
  - `src/colors/guards.d.ts`
  - `src/array/basics.d.ts`
  - `src/number/prime.d.ts`
  - `src/utils/miscellaneous.d.ts`
  - `src/guards/specials.d.ts`
  - `src/hash/uuid.d.ts`

### `src/guards/index.ts`

- **Rendered size**: 0 B
- **Imported by** (3 files): `src/stylog/Stylog.ts` `src/colors/guards.ts` `src/form/guards.ts`
- **Imports**:
  - `src/utils/miscellaneous.ts`
  - `src/hash/uuid.ts`
  - `src/array/basics.ts`
  - `src/number/guards.ts`
  - `src/number/prime.ts`
  - `src/string/guards.ts`
  - `src/colors/guards.ts`
  - `src/date/guards.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`
  - `src/guards/specials.ts`

### `src/guards/non-primitives.d.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (1 files): `src/guards/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`

### `src/guards/non-primitives.ts`

- **Rendered size**: 5.6 kB
- **Imported by** (24 files): `src/colors/name.ts` `src/date/calculation.ts` `src/date/utils.ts` `src/form/convert.ts` `src/hash/Signet.ts` `src/string/anagram.ts` `src/array/transform.ts` `src/array/calc.ts` `src/array/Finder.ts` `src/object/convert.ts` `src/stylog/helpers.ts` `src/object/helpers.ts` `src/array/sort.ts` `src/utils/miscellaneous.ts` `src/hash/helpers.ts` `src/string/basics.ts` `src/object/basics.ts` `src/array/basics.ts` `src/string/convert.ts` `src/guards/index.ts` `src/date/guards.ts` `src/object/sanitize.ts` `src/object/objectify.ts` `src/guards/specials.ts`
- **Imports**:
  - `src/guards/primitives.ts`

### `src/guards/primitives.d.ts`

- **Rendered size**: 902 B
- **Imported by** (1 files): `src/guards/index.d.ts`
- **Imports**:
  - `src/types/index.d.ts`

### `src/guards/primitives.ts`

- **Rendered size**: 3.4 kB
- **Imported by** (41 files): `src/colors/initials.ts` `src/colors/name.ts` `src/date/calculation.ts` `src/date/utils.ts` `src/form/convert.ts` `src/form/transform.ts` `src/hash/Cipher.ts` `src/hash/Signet.ts` `src/hash/TextCodec.ts` `src/string/anagram.ts` `src/number/basics.ts` `src/number/convert.ts` `src/number/range.ts` `src/array/transform.ts` `src/array/Finder.ts` `src/object/convert.ts` `src/utils/xtras.ts` `src/pluralizer/Pluralizer.ts` `src/stylog/helpers.ts` `src/stylog/Stylog.ts` `src/verbalizer/Verbalizer.ts` `src/array/sort.ts` `src/utils/miscellaneous.ts` `src/hash/utils.ts` `src/hash/helpers.ts` `src/hash/core.ts` `src/string/basics.ts` `src/string/case.ts` `src/number/guards.ts` `src/string/convert.ts` `src/guards/index.ts` `src/colors/utils.ts` `src/date/guards.ts` `src/date/helpers.ts` `src/date/parse.ts` `src/form/guards.ts` `src/object/sanitize.ts` `src/dom/query.ts` `src/guards/non-primitives.ts` `src/guards/specials.ts` `src/number/utilities.ts`

### `src/guards/specials.d.ts`

- **Rendered size**: 790 B
- **Imported by** (2 files): `src/guards/index.d.ts` `src/hash/index.d.ts`
- **Imports**:
  - `src/types/hash.d.ts`
  - `src/types/index.d.ts`

### `src/guards/specials.ts`

- **Rendered size**: 4.4 kB
- **Imported by** (13 files): `src/hash/Cipher.ts` `src/hash/TextCodec.ts` `src/hash/index.ts` `src/number/convert.ts` `src/stylog/Stylog.ts` `src/utils/miscellaneous.ts` `src/hash/utils.ts` `src/hash/helpers.ts` `src/hash/uuid.ts` `src/guards/index.ts` `src/date/guards.ts` `src/date/parse.ts` `src/number/utilities.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/hash/Cipher.d.ts`

- **Rendered size**: 114 B
- **Imported by** (1 files): `src/hash/index.d.ts`

### `src/hash/Cipher.ts`

- **Rendered size**: 3.9 kB
- **Imported by** (1 files): `src/hash/index.ts`
- **Imports**:
  - `src/hash/utils.ts`
  - `src/hash/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`

### `src/hash/Signet.d.ts`

- **Rendered size**: 735 B
- **Imported by** (1 files): `src/hash/index.d.ts`
- **Imports**:
  - `src/types/hash.d.ts`
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/hash/Signet.ts`

- **Rendered size**: 18.8 kB
- **Imported by** (1 files): `src/hash/index.ts`
- **Imports**:
  - `src/utils/miscellaneous.ts`
  - `src/hash/utils.ts`
  - `src/hash/helpers.ts`
  - `src/date/helpers.ts`
  - `src/date/parse.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/hash/TextCodec.d.ts`

- **Rendered size**: 294 B
- **Imported by** (1 files): `src/hash/index.d.ts`

### `src/hash/TextCodec.ts`

- **Rendered size**: 5.7 kB
- **Imported by** (1 files): `src/hash/index.ts`
- **Imports**:
  - `src/hash/utils.ts`
  - `src/hash/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`

### `src/hash/core.d.ts`

- **Rendered size**: 146 B
- **Imported by** (1 files): `src/hash/index.d.ts`

### `src/hash/core.ts`

- **Rendered size**: 4.6 kB
- **Imported by** (2 files): `src/hash/index.ts` `src/hash/uuid.ts`
- **Imports**:
  - `src/hash/utils.ts`
  - `src/hash/helpers.ts`
  - `src/guards/primitives.ts`

### `src/hash/helpers.ts`

- **Rendered size**: 7.6 kB
- **Imported by** (6 files): `src/hash/Cipher.ts` `src/hash/Signet.ts` `src/hash/TextCodec.ts` `src/hash/utils.ts` `src/hash/core.ts` `src/hash/uuid.ts`
- **Imports**:
  - `src/hash/utils.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`
  - `src/guards/specials.ts`

### `src/hash/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/hash/Cipher.d.ts`
  - `src/hash/core.d.ts`
  - `src/hash/Signet.d.ts`
  - `src/hash/TextCodec.d.ts`
  - `src/hash/utils.d.ts`
  - `src/string/basics.d.ts`
  - `src/guards/specials.d.ts`
  - `src/hash/uuid.d.ts`

### `src/hash/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/hash/Cipher.ts`
  - `src/hash/Signet.ts`
  - `src/hash/TextCodec.ts`
  - `src/hash/utils.ts`
  - `src/hash/core.ts`
  - `src/hash/uuid.ts`
  - `src/string/basics.ts`
  - `src/guards/specials.ts`

### `src/hash/utils.d.ts`

- **Rendered size**: 1.1 kB
- **Imported by** (1 files): `src/hash/index.d.ts`
- **Imports**:
  - `src/types/index.d.ts`

### `src/hash/utils.ts`

- **Rendered size**: 23.9 kB
- **Imported by** (7 files): `src/hash/Cipher.ts` `src/hash/Signet.ts` `src/hash/TextCodec.ts` `src/hash/index.ts` `src/hash/helpers.ts` `src/hash/core.ts` `src/hash/uuid.ts`
- **Imports**:
  - `src/hash/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`

### `src/hash/uuid.d.ts`

- **Rendered size**: 772 B
- **Imported by** (2 files): `src/guards/index.d.ts` `src/hash/index.d.ts`
- **Imports**:
  - `src/types/hash.d.ts`
  - `src/types/index.d.ts`

### `src/hash/uuid.ts`

- **Rendered size**: 7.6 kB
- **Imported by** (2 files): `src/hash/index.ts` `src/guards/index.ts`
- **Imports**:
  - `src/hash/utils.ts`
  - `src/hash/helpers.ts`
  - `src/hash/core.ts`
  - `src/guards/specials.ts`

### `src/http-status/HttpStatus.d.ts`

- **Rendered size**: 642 B
- **Imported by** (1 files): `src/http-status/index.d.ts`
- **Imports**:
  - `src/types/http-status.d.ts`
  - `src/types/index.d.ts`

### `src/http-status/HttpStatus.ts`

- **Rendered size**: 4.7 kB
- **Imported by** (1 files): `src/http-status/index.ts`
- **Imports**:
  - `src/http-status/constants.ts`

### `src/http-status/constants.d.ts`

- **Rendered size**: 3.1 kB
- **Imported by** (2 files): `src/constants.d.ts` `src/types/http-status.d.ts`

### `src/http-status/constants.ts`

- **Rendered size**: 46.0 kB
- **Imported by** (2 files): `src/constants.ts` `src/http-status/HttpStatus.ts`

### `src/http-status/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/http-status/HttpStatus.d.ts`

### `src/http-status/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/http-status/HttpStatus.ts`

### `src/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/string/anagram.d.ts`
  - `src/string/convert.d.ts`
  - `src/string/diff.d.ts`
  - `src/string/utilities.d.ts`
  - `src/number/basics.d.ts`
  - `src/number/Currency.d.ts`
  - `src/number/percent.d.ts`
  - `src/number/fibonacci.d.ts`
  - `src/number/convert.d.ts`
  - `src/number/utilities.d.ts`
  - `src/number/range.d.ts`
  - `src/array/calc.d.ts`
  - `src/array/Finder.d.ts`
  - `src/array/sort.d.ts`
  - `src/array/transform.d.ts`
  - `src/object/basics.d.ts`
  - `src/object/objectify.d.ts`
  - `src/object/sanitize.d.ts`
  - `src/object/convert.d.ts`
  - `src/utils/xtras.d.ts`
  - `src/string/basics.d.ts`
  - `src/string/case.d.ts`
  - `src/number/Unit.d.ts`
  - `src/array/basics.d.ts`
  - `src/number/prime.d.ts`
  - `src/utils/miscellaneous.d.ts`
  - `src/dom/query.d.ts`

### `src/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/string/anagram.ts`
  - `src/string/utilities.ts`
  - `src/string/diff.ts`
  - `src/number/basics.ts`
  - `src/number/Currency.ts`
  - `src/number/Unit.ts`
  - `src/number/percent.ts`
  - `src/number/fibonacci.ts`
  - `src/number/convert.ts`
  - `src/number/range.ts`
  - `src/array/transform.ts`
  - `src/array/calc.ts`
  - `src/array/Finder.ts`
  - `src/object/convert.ts`
  - `src/utils/xtras.ts`
  - `src/array/sort.ts`
  - `src/utils/miscellaneous.ts`
  - `src/string/basics.ts`
  - `src/string/case.ts`
  - `src/object/basics.ts`
  - `src/array/basics.ts`
  - `src/number/prime.ts`
  - `src/string/convert.ts`
  - `src/object/sanitize.ts`
  - `src/object/objectify.ts`
  - `src/dom/query.ts`
  - `src/number/utilities.ts`

### `src/number/Currency.d.ts`

- **Rendered size**: 454 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/number/Currency.ts`

- **Rendered size**: 5.5 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/number/utilities.ts`

### `src/number/Unit.d.ts`

- **Rendered size**: 1.0 kB
- **Imported by** (2 files): `src/index.d.ts` `src/types/number.d.ts`
- **Imports**:
  - `src/types/number.d.ts`

### `src/number/Unit.ts`

- **Rendered size**: 9.2 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/number/constants.ts`

### `src/number/basics.d.ts`

- **Rendered size**: 999 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/number/basics.ts`

- **Rendered size**: 9.0 kB
- **Imported by** (3 files): `src/number/percent.ts` `src/array/calc.ts` `src/index.ts`
- **Imports**:
  - `src/number/helpers.ts`
  - `src/guards/primitives.ts`
  - `src/number/utilities.ts`

### `src/number/constants.d.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (2 files): `src/constants.d.ts` `src/types/number.d.ts`

### `src/number/constants.ts`

- **Rendered size**: 8.1 kB
- **Imported by** (5 files): `src/constants.ts` `src/number/helpers.ts` `src/number/Unit.ts` `src/number/convert.ts` `src/number/utilities.ts`

### `src/number/convert.d.ts`

- **Rendered size**: 555 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/number/convert.ts`

- **Rendered size**: 9.3 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/number/helpers.ts`
  - `src/number/constants.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`
  - `src/number/utilities.ts`

### `src/number/fibonacci.d.ts`

- **Rendered size**: 336 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/index.d.ts`

### `src/number/fibonacci.ts`

- **Rendered size**: 2.0 kB
- **Imported by** (1 files): `src/index.ts`

### `src/number/guards.d.ts`

- **Rendered size**: 338 B
- **Imported by** (1 files): `src/guards/index.d.ts`
- **Imports**:
  - `src/types/index.d.ts`

### `src/number/guards.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (3 files): `src/number/percent.ts` `src/number/range.ts` `src/guards/index.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/number/utilities.ts`

### `src/number/helpers.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (3 files): `src/number/basics.ts` `src/number/convert.ts` `src/number/range.ts`
- **Imports**:
  - `src/number/constants.ts`

### `src/number/percent.d.ts`

- **Rendered size**: 104 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/number.d.ts`

### `src/number/percent.ts`

- **Rendered size**: 2.6 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/number/basics.ts`
  - `src/number/guards.ts`

### `src/number/prime.d.ts`

- **Rendered size**: 126 B
- **Imported by** (2 files): `src/guards/index.d.ts` `src/index.d.ts`

### `src/number/prime.ts`

- **Rendered size**: 967 B
- **Imported by** (3 files): `src/number/range.ts` `src/index.ts` `src/guards/index.ts`

### `src/number/range.d.ts`

- **Rendered size**: 391 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/number.d.ts`

### `src/number/range.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/number/helpers.ts`
  - `src/array/basics.ts`
  - `src/number/guards.ts`
  - `src/number/prime.ts`
  - `src/guards/primitives.ts`

### `src/number/utilities.d.ts`

- **Rendered size**: 519 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/number/utilities.ts`

- **Rendered size**: 3.4 kB
- **Imported by** (15 files): `src/colors/Color.ts` `src/colors/name.ts` `src/converter/base.ts` `src/converter/temp.ts` `src/date/calculation.ts` `src/date/utils.ts` `src/number/basics.ts` `src/number/Currency.ts` `src/number/convert.ts` `src/index.ts` `src/pluralizer/Pluralizer.ts` `src/object/helpers.ts` `src/number/guards.ts` `src/date/guards.ts` `src/date/helpers.ts`
- **Imports**:
  - `src/number/constants.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`

### `src/object/basics.d.ts`

- **Rendered size**: 792 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/utils.d.ts`

### `src/object/basics.ts`

- **Rendered size**: 3.6 kB
- **Imported by** (2 files): `src/index.ts` `src/array/basics.ts`
- **Imports**:
  - `src/utils/miscellaneous.ts`
  - `src/guards/non-primitives.ts`

### `src/object/convert.d.ts`

- **Rendered size**: 1.4 kB
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`

### `src/object/convert.ts`

- **Rendered size**: 4.3 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/object/countries.d.ts`

- **Rendered size**: 5.7 kB
- **Imported by** (2 files): `src/constants.d.ts` `src/types/object.d.ts`

### `src/object/countries.ts`

- **Rendered size**: 23.9 kB
- **Imported by** (2 files): `src/constants.ts` `src/utils/xtras.ts`

### `src/object/helpers.ts`

- **Rendered size**: 887 B
- **Imported by** (4 files): `src/array/transform.ts` `src/array/calc.ts` `src/array/sort.ts` `src/utils/miscellaneous.ts`
- **Imports**:
  - `src/guards/non-primitives.ts`
  - `src/number/utilities.ts`

### `src/object/objectify.d.ts`

- **Rendered size**: 1.4 kB
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/object/objectify.ts`

- **Rendered size**: 7.2 kB
- **Imported by** (2 files): `src/index.ts` `src/dom/query.ts`
- **Imports**:
  - `src/utils/miscellaneous.ts`
  - `src/date/guards.ts`
  - `src/form/guards.ts`
  - `src/object/sanitize.ts`
  - `src/guards/non-primitives.ts`

### `src/object/sanitize.d.ts`

- **Rendered size**: 1.1 kB
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/object/sanitize.ts`

- **Rendered size**: 5.4 kB
- **Imported by** (4 files): `src/form/transform.ts` `src/index.ts` `src/object/objectify.ts` `src/dom/query.ts`
- **Imports**:
  - `src/string/basics.ts`
  - `src/date/guards.ts`
  - `src/guards/primitives.ts`
  - `src/form/guards.ts`
  - `src/guards/non-primitives.ts`

### `src/paginator.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/utils/Paginator.d.ts`

### `src/paginator.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/utils/Paginator.ts`

### `src/pluralizer/Pluralizer.d.ts`

- **Rendered size**: 350 B
- **Imported by** (1 files): `src/pluralizer/index.d.ts`
- **Imports**:
  - `src/types/pluralizer.d.ts`

### `src/pluralizer/Pluralizer.ts`

- **Rendered size**: 9.1 kB
- **Imported by** (1 files): `src/pluralizer/index.ts`
- **Imports**:
  - `src/pluralizer/rules.ts`
  - `src/guards/primitives.ts`
  - `src/number/utilities.ts`

### `src/pluralizer/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/pluralizer/Pluralizer.d.ts`

### `src/pluralizer/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/pluralizer/Pluralizer.ts`

### `src/pluralizer/rules.ts`

- **Rendered size**: 8.0 kB
- **Imported by** (1 files): `src/pluralizer/Pluralizer.ts`

### `src/string/anagram.d.ts`

- **Rendered size**: 128 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/string.d.ts`

### `src/string/anagram.ts`

- **Rendered size**: 2.1 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/string/basics.d.ts`

- **Rendered size**: 330 B
- **Imported by** (2 files): `src/hash/index.d.ts` `src/index.d.ts`
- **Imports**:
  - `src/types/string.d.ts`

### `src/string/basics.ts`

- **Rendered size**: 4.0 kB
- **Imported by** (5 files): `src/form/convert.ts` `src/hash/index.ts` `src/index.ts` `src/string/convert.ts` `src/object/sanitize.ts`
- **Imports**:
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/string/case.d.ts`

- **Rendered size**: 2.1 kB
- **Imported by** (2 files): `src/change-case.d.ts` `src/index.d.ts`
- **Imports**:
  - `src/types/string.d.ts`

### `src/string/case.ts`

- **Rendered size**: 20.1 kB
- **Imported by** (2 files): `src/change-case.ts` `src/index.ts`
- **Imports**:
  - `src/string/constants.ts`
  - `src/guards/primitives.ts`

### `src/string/constants.d.ts`

- **Rendered size**: 124 B
- **Imported by** (2 files): `src/constants.d.ts` `src/types/string.d.ts`

### `src/string/constants.ts`

- **Rendered size**: 1.3 kB
- **Imported by** (2 files): `src/constants.ts` `src/string/case.ts`

### `src/string/convert.d.ts`

- **Rendered size**: 680 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/string.d.ts`

### `src/string/convert.ts`

- **Rendered size**: 15.8 kB
- **Imported by** (2 files): `src/index.ts` `src/string/guards.ts`
- **Imports**:
  - `src/string/basics.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/string/diff.d.ts`

- **Rendered size**: 194 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/string.d.ts`

### `src/string/diff.ts`

- **Rendered size**: 5.5 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/string/helpers.ts`

### `src/string/guards.d.ts`

- **Rendered size**: 316 B
- **Imported by** (1 files): `src/guards/index.d.ts`

### `src/string/guards.ts`

- **Rendered size**: 1.4 kB
- **Imported by** (1 files): `src/guards/index.ts`
- **Imports**:
  - `src/string/convert.ts`

### `src/string/helpers.ts`

- **Rendered size**: 2.0 kB
- **Imported by** (1 files): `src/string/diff.ts`
- **Imports**:
  - `src/string/utilities.ts`

### `src/string/utilities.d.ts`

- **Rendered size**: 200 B
- **Imported by** (1 files): `src/index.d.ts`

### `src/string/utilities.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (2 files): `src/string/helpers.ts` `src/index.ts`

### `src/stylog/Stylog.d.ts`

- **Rendered size**: 689 B
- **Imported by** (2 files): `src/stylog/index.d.ts` `src/types/stylog.d.ts`
- **Imports**:
  - `src/types/stylog.d.ts`

### `src/stylog/Stylog.ts`

- **Rendered size**: 16.0 kB
- **Imported by** (1 files): `src/stylog/index.ts`
- **Imports**:
  - `src/stylog/console.log.ts`
  - `src/stylog/constants.ts`
  - `src/stylog/helpers.ts`
  - `src/stylog/utils.ts`
  - `src/colors/helpers.ts`
  - `src/guards/index.ts`
  - `src/colors/guards.ts`
  - `src/colors/convert.ts`
  - `src/colors/css-colors.ts`
  - `src/guards/primitives.ts`
  - `src/guards/specials.ts`

### `src/stylog/console.log.ts`

- **Rendered size**: 192 B
- **Imported by** (1 files): `src/stylog/Stylog.ts`

### `src/stylog/constants.d.ts`

- **Rendered size**: 285 B
- **Imported by** (1 files): `src/types/stylog.d.ts`

### `src/stylog/constants.ts`

- **Rendered size**: 2.3 kB
- **Imported by** (3 files): `src/stylog/helpers.ts` `src/stylog/utils.ts` `src/stylog/Stylog.ts`

### `src/stylog/helpers.ts`

- **Rendered size**: 1.2 kB
- **Imported by** (1 files): `src/stylog/Stylog.ts`
- **Imports**:
  - `src/stylog/constants.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`

### `src/stylog/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/stylog/utils.d.ts`
  - `src/stylog/Stylog.d.ts`
  - `src/colors/guards.d.ts`

### `src/stylog/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/stylog/utils.ts`
  - `src/stylog/Stylog.ts`
  - `src/colors/guards.ts`

### `src/stylog/utils.d.ts`

- **Rendered size**: 395 B
- **Imported by** (1 files): `src/stylog/index.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`
  - `src/types/stylog.d.ts`

### `src/stylog/utils.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (2 files): `src/stylog/Stylog.ts` `src/stylog/index.ts`
- **Imports**:
  - `src/stylog/constants.ts`
  - `src/colors/guards.ts`
  - `src/colors/convert.ts`

### `src/types/array.d.ts`

- **Rendered size**: 1.8 kB
- **Imported by** (5 files): `src/array/Finder.d.ts` `src/array/sort.d.ts` `src/array/transform.d.ts` `src/types/form.d.ts` `src/array/basics.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/types/array.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/colors.d.ts`

- **Rendered size**: 4.8 kB
- **Imported by** (9 files): `src/colors/convert.d.ts` `src/colors/initials.d.ts` `src/colors/name.d.ts` `src/colors/random.d.ts` `src/colors/utils.d.ts` `src/stylog/utils.d.ts` `src/colors/Color.d.ts` `src/types/stylog.d.ts` `src/colors/guards.d.ts`
- **Imports**:
  - `src/colors/Color.d.ts`
  - `src/colors/css-colors.d.ts`
  - `src/types/object.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/types/colors.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/converter.d.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (9 files): `src/converter/Converter.d.ts` `src/converter/data.d.ts` `src/converter/length.d.ts` `src/converter/mass.d.ts` `src/converter/temp.d.ts` `src/converter/time.d.ts` `src/converter/volume.d.ts` `src/converter/base.d.ts` `src/converter/area.d.ts`
- **Imports**:
  - `src/converter/data.d.ts`
  - `src/converter/length.d.ts`
  - `src/converter/mass.d.ts`
  - `src/converter/temp.d.ts`
  - `src/converter/time.d.ts`
  - `src/converter/volume.d.ts`
  - `src/converter/base.d.ts`
  - `src/converter/area.d.ts`
  - `src/converter/constants.d.ts`
  - `src/types/utils.d.ts`

### `src/types/converter.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/date.d.ts`

- **Rendered size**: 9.2 kB
- **Imported by** (8 files): `src/date/calculation.d.ts` `src/date/greet.d.ts` `src/date/parse.d.ts` `src/date/utils.d.ts` `src/date/guards.d.ts` `src/types/hash.d.ts` `src/date/constants.d.ts` `src/types/index.d.ts`
- **Imports**:
  - `src/date/constants.d.ts`
  - `src/date/timezone.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/number.d.ts`
  - `src/types/index.d.ts`

### `src/types/date.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/form.d.ts`

- **Rendered size**: 1.2 kB
- **Imported by** (3 files): `src/form/convert.d.ts` `src/form/guards.d.ts` `src/form/transform.d.ts`
- **Imports**:
  - `src/types/array.d.ts`
  - `src/types/object.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`
  - `src/types/string.d.ts`

### `src/types/form.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/hash.d.ts`

- **Rendered size**: 2.0 kB
- **Imported by** (3 files): `src/hash/Signet.d.ts` `src/guards/specials.d.ts` `src/hash/uuid.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/date.d.ts`
  - `src/types/index.d.ts`

### `src/types/hash.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/http-status.d.ts`

- **Rendered size**: 1.2 kB
- **Imported by** (1 files): `src/http-status/HttpStatus.d.ts`
- **Imports**:
  - `src/http-status/constants.d.ts`
  - `src/types/utils.d.ts`

### `src/types/http-status.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/index.d.ts`

- **Rendered size**: 3.1 kB
- **Imported by** (47 files): `src/colors/name.d.ts` `src/converter/Converter.d.ts` `src/date/calculation.d.ts` `src/date/parse.d.ts` `src/date/utils.d.ts` `src/dom/storage.d.ts` `src/date/guards.d.ts` `src/guards/non-primitives.d.ts` `src/guards/primitives.d.ts` `src/number/guards.d.ts` `src/hash/Signet.d.ts` `src/hash/utils.d.ts` `src/http-status/HttpStatus.d.ts` `src/number/basics.d.ts` `src/number/Currency.d.ts` `src/number/fibonacci.d.ts` `src/number/convert.d.ts` `src/number/utilities.d.ts` `src/array/calc.d.ts` `src/array/Finder.d.ts` `src/array/sort.d.ts` `src/array/transform.d.ts` `src/object/objectify.d.ts` `src/object/sanitize.d.ts` `src/utils/Paginator.d.ts` `src/types/colors.d.ts` `src/converter/data.d.ts` `src/converter/length.d.ts` `src/converter/mass.d.ts` `src/converter/temp.d.ts` `src/converter/time.d.ts` `src/converter/volume.d.ts` `src/converter/base.d.ts` `src/converter/area.d.ts` `src/types/array.d.ts` `src/types/form.d.ts` `src/types/hash.d.ts` `src/types/object.d.ts` `src/types/utils.d.ts` `src/types/number.d.ts` `src/types/date.d.ts` `src/array/basics.d.ts` `src/utils/miscellaneous.d.ts` `src/types/pluralizer.d.ts` `src/types/string.d.ts` `src/guards/specials.d.ts` `src/hash/uuid.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/date.d.ts`

### `src/types/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/number.d.ts`

- **Rendered size**: 3.6 kB
- **Imported by** (13 files): `src/colors/initials.d.ts` `src/colors/name.d.ts` `src/colors/utils.d.ts` `src/number/basics.d.ts` `src/number/Currency.d.ts` `src/number/percent.d.ts` `src/number/convert.d.ts` `src/number/utilities.d.ts` `src/number/range.d.ts` `src/types/colors.d.ts` `src/colors/Color.d.ts` `src/number/Unit.d.ts` `src/types/date.d.ts`
- **Imports**:
  - `src/number/constants.d.ts`
  - `src/number/Unit.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`

### `src/types/number.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/object.d.ts`

- **Rendered size**: 9.2 kB
- **Imported by** (30 files): `src/colors/name.d.ts` `src/form/convert.d.ts` `src/guards/non-primitives.d.ts` `src/hash/Signet.d.ts` `src/array/calc.d.ts` `src/array/Finder.d.ts` `src/array/sort.d.ts` `src/array/transform.d.ts` `src/object/basics.d.ts` `src/object/objectify.d.ts` `src/object/sanitize.d.ts` `src/object/convert.d.ts` `src/utils/xtras.d.ts` `src/types/colors.d.ts` `src/converter/data.d.ts` `src/converter/length.d.ts` `src/converter/mass.d.ts` `src/converter/temp.d.ts` `src/converter/time.d.ts` `src/converter/volume.d.ts` `src/converter/area.d.ts` `src/types/array.d.ts` `src/types/form.d.ts` `src/types/hash.d.ts` `src/types/utils.d.ts` `src/types/index.d.ts` `src/array/basics.d.ts` `src/utils/miscellaneous.d.ts` `src/dom/query.d.ts` `src/types/string.d.ts`
- **Imports**:
  - `src/object/countries.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`

### `src/types/object.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/pluralizer.d.ts`

- **Rendered size**: 217 B
- **Imported by** (1 files): `src/pluralizer/Pluralizer.d.ts`
- **Imports**:
  - `src/types/index.d.ts`

### `src/types/pluralizer.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/string.d.ts`

- **Rendered size**: 7.2 kB
- **Imported by** (7 files): `src/string/anagram.d.ts` `src/string/convert.d.ts` `src/string/diff.d.ts` `src/string/basics.d.ts` `src/string/case.d.ts` `src/types/form.d.ts` `src/dom/query.d.ts`
- **Imports**:
  - `src/string/constants.d.ts`
  - `src/types/object.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`

### `src/types/string.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/stylog.d.ts`

- **Rendered size**: 590 B
- **Imported by** (2 files): `src/stylog/utils.d.ts` `src/stylog/Stylog.d.ts`
- **Imports**:
  - `src/types/colors.d.ts`
  - `src/stylog/constants.d.ts`
  - `src/stylog/Stylog.d.ts`

### `src/types/stylog.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/utils.d.ts`

- **Rendered size**: 11.5 kB
- **Imported by** (12 files): `src/guards/non-primitives.d.ts` `src/object/basics.d.ts` `src/utils/Paginator.d.ts` `src/types/colors.d.ts` `src/types/converter.d.ts` `src/types/form.d.ts` `src/types/http-status.d.ts` `src/types/object.d.ts` `src/types/number.d.ts` `src/types/date.d.ts` `src/utils/miscellaneous.d.ts` `src/types/string.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/index.d.ts`

### `src/types/utils.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/types/verbalizer.d.ts`

- **Rendered size**: 148 B
- **Imported by**: (entry point or orphan)

### `src/types/verbalizer.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)

### `src/utils/Paginator.d.ts`

- **Rendered size**: 521 B
- **Imported by** (1 files): `src/paginator.d.ts`
- **Imports**:
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`

### `src/utils/Paginator.ts`

- **Rendered size**: 7.1 kB
- **Imported by** (1 files): `src/paginator.ts`

### `src/utils/miscellaneous.d.ts`

- **Rendered size**: 1.7 kB
- **Imported by** (2 files): `src/guards/index.d.ts` `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`
  - `src/types/utils.d.ts`
  - `src/types/index.d.ts`

### `src/utils/miscellaneous.ts`

- **Rendered size**: 11.4 kB
- **Imported by** (7 files): `src/hash/Signet.ts` `src/array/transform.ts` `src/index.ts` `src/object/basics.ts` `src/guards/index.ts` `src/object/objectify.ts` `src/dom/query.ts`
- **Imports**:
  - `src/object/helpers.ts`
  - `src/array/sort.ts`
  - `src/date/guards.ts`
  - `src/guards/primitives.ts`
  - `src/guards/non-primitives.ts`
  - `src/guards/specials.ts`

### `src/utils/xtras.d.ts`

- **Rendered size**: 96 B
- **Imported by** (1 files): `src/index.d.ts`
- **Imports**:
  - `src/types/object.d.ts`

### `src/utils/xtras.ts`

- **Rendered size**: 2.1 kB
- **Imported by** (1 files): `src/index.ts`
- **Imports**:
  - `src/object/countries.ts`
  - `src/guards/primitives.ts`

### `src/verbalizer/Verbalizer.d.ts`

- **Rendered size**: 342 B
- **Imported by** (1 files): `src/verbalizer/index.d.ts`

### `src/verbalizer/Verbalizer.ts`

- **Rendered size**: 8.0 kB
- **Imported by** (1 files): `src/verbalizer/index.ts`
- **Imports**:
  - `src/verbalizer/rules.ts`
  - `src/guards/primitives.ts`

### `src/verbalizer/index.d.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/verbalizer/Verbalizer.d.ts`

### `src/verbalizer/index.ts`

- **Rendered size**: 0 B
- **Imported by**: (entry point or orphan)
- **Imports**:
  - `src/verbalizer/Verbalizer.ts`

### `src/verbalizer/rules.ts`

- **Rendered size**: 6.3 kB
- **Imported by** (1 files): `src/verbalizer/Verbalizer.ts`

## Raw Data for Searching

This section contains raw, grep-friendly data. Use these patterns:
- `[MODULE:` - Find all modules
- `[RENDERED_BYTES:` - Find rendered size for each module
- `[IMPORT:` - Find all import relationships
- `[IMPORTED_BY:` - Find reverse dependencies
- `[ENTRY:` - Find entry points
- `[CHUNK:` - Find code-split chunks

### All Modules

```
[MODULE: src/date/timezone.ts]
[RENDERED_BYTES: src/date/timezone.ts = 109773 bytes]
[MODULE: src/http-status/constants.ts]
[RENDERED_BYTES: src/http-status/constants.ts = 47054 bytes]
[MODULE: src/object/countries.ts]
[RENDERED_BYTES: src/object/countries.ts = 24504 bytes]
[MODULE: src/hash/utils.ts]
[RENDERED_BYTES: src/hash/utils.ts = 24473 bytes]
[MODULE: src/date/timezone.d.ts]
[RENDERED_BYTES: src/date/timezone.d.ts = 22738 bytes]
[MODULE: src/colors/Color.ts]
[RENDERED_BYTES: src/colors/Color.ts = 22101 bytes]
[MODULE: src/string/case.ts]
[RENDERED_BYTES: src/string/case.ts = 20590 bytes]
[MODULE: src/hash/Signet.ts]
[RENDERED_BYTES: src/hash/Signet.ts = 19297 bytes]
[MODULE: src/stylog/Stylog.ts]
[RENDERED_BYTES: src/stylog/Stylog.ts = 16392 bytes]
[MODULE: src/string/convert.ts]
[RENDERED_BYTES: src/string/convert.ts = 16137 bytes]
[MODULE: src/date/utils.ts]
[RENDERED_BYTES: src/date/utils.ts = 11891 bytes]
[MODULE: src/colors/name.ts]
[RENDERED_BYTES: src/colors/name.ts = 11846 bytes]
[MODULE: src/types/utils.d.ts]
[RENDERED_BYTES: src/types/utils.d.ts = 11766 bytes]
[MODULE: src/utils/miscellaneous.ts]
[RENDERED_BYTES: src/utils/miscellaneous.ts = 11708 bytes]
[MODULE: src/colors/convert.ts]
[RENDERED_BYTES: src/colors/convert.ts = 10437 bytes]
[MODULE: src/number/convert.ts]
[RENDERED_BYTES: src/number/convert.ts = 9551 bytes]
[MODULE: src/types/date.d.ts]
[RENDERED_BYTES: src/types/date.d.ts = 9470 bytes]
[MODULE: src/types/object.d.ts]
[RENDERED_BYTES: src/types/object.d.ts = 9411 bytes]
[MODULE: src/number/Unit.ts]
[RENDERED_BYTES: src/number/Unit.ts = 9403 bytes]
[MODULE: src/pluralizer/Pluralizer.ts]
[RENDERED_BYTES: src/pluralizer/Pluralizer.ts = 9353 bytes]
[MODULE: src/number/basics.ts]
[RENDERED_BYTES: src/number/basics.ts = 9182 bytes]
[MODULE: src/array/Finder.ts]
[RENDERED_BYTES: src/array/Finder.ts = 8777 bytes]
[MODULE: src/number/constants.ts]
[RENDERED_BYTES: src/number/constants.ts = 8308 bytes]
[MODULE: src/verbalizer/Verbalizer.ts]
[RENDERED_BYTES: src/verbalizer/Verbalizer.ts = 8202 bytes]
[MODULE: src/pluralizer/rules.ts]
[RENDERED_BYTES: src/pluralizer/rules.ts = 8187 bytes]
[MODULE: src/hash/helpers.ts]
[RENDERED_BYTES: src/hash/helpers.ts = 7783 bytes]
[MODULE: src/hash/uuid.ts]
[RENDERED_BYTES: src/hash/uuid.ts = 7735 bytes]
[MODULE: src/form/convert.ts]
[RENDERED_BYTES: src/form/convert.ts = 7689 bytes]
[MODULE: src/types/string.d.ts]
[RENDERED_BYTES: src/types/string.d.ts = 7390 bytes]
[MODULE: src/object/objectify.ts]
[RENDERED_BYTES: src/object/objectify.ts = 7366 bytes]
[MODULE: src/utils/Paginator.ts]
[RENDERED_BYTES: src/utils/Paginator.ts = 7270 bytes]
[MODULE: src/verbalizer/rules.ts]
[RENDERED_BYTES: src/verbalizer/rules.ts = 6489 bytes]
[MODULE: src/converter/base.ts]
[RENDERED_BYTES: src/converter/base.ts = 6073 bytes]
[MODULE: src/object/countries.d.ts]
[RENDERED_BYTES: src/object/countries.d.ts = 5834 bytes]
[MODULE: src/hash/TextCodec.ts]
[RENDERED_BYTES: src/hash/TextCodec.ts = 5804 bytes]
[MODULE: src/guards/non-primitives.ts]
[RENDERED_BYTES: src/guards/non-primitives.ts = 5780 bytes]
[MODULE: src/number/Currency.ts]
[RENDERED_BYTES: src/number/Currency.ts = 5619 bytes]
[MODULE: src/string/diff.ts]
[RENDERED_BYTES: src/string/diff.ts = 5609 bytes]
[MODULE: src/object/sanitize.ts]
[RENDERED_BYTES: src/object/sanitize.ts = 5488 bytes]
[MODULE: src/array/transform.ts]
[RENDERED_BYTES: src/array/transform.ts = 5308 bytes]
[MODULE: src/date/seasons.ts]
[RENDERED_BYTES: src/date/seasons.ts = 5146 bytes]
[MODULE: src/types/colors.d.ts]
[RENDERED_BYTES: src/types/colors.d.ts = 4901 bytes]
[MODULE: src/http-status/HttpStatus.ts]
[RENDERED_BYTES: src/http-status/HttpStatus.ts = 4860 bytes]
[MODULE: src/hash/core.ts]
[RENDERED_BYTES: src/hash/core.ts = 4745 bytes]
[MODULE: src/guards/specials.ts]
[RENDERED_BYTES: src/guards/specials.ts = 4531 bytes]
[MODULE: src/object/convert.ts]
[RENDERED_BYTES: src/object/convert.ts = 4393 bytes]
[MODULE: src/date/guards.ts]
[RENDERED_BYTES: src/date/guards.ts = 4227 bytes]
[MODULE: src/dom/query.ts]
[RENDERED_BYTES: src/dom/query.ts = 4148 bytes]
[MODULE: src/string/basics.ts]
[RENDERED_BYTES: src/string/basics.ts = 4069 bytes]
[MODULE: src/hash/Cipher.ts]
[RENDERED_BYTES: src/hash/Cipher.ts = 3955 bytes]
[MODULE: src/array/calc.ts]
[RENDERED_BYTES: src/array/calc.ts = 3883 bytes]
[MODULE: src/date/constants.ts]
[RENDERED_BYTES: src/date/constants.ts = 3837 bytes]
[MODULE: src/converter/volume.ts]
[RENDERED_BYTES: src/converter/volume.ts = 3800 bytes]
[MODULE: src/colors/css-colors.ts]
[RENDERED_BYTES: src/colors/css-colors.ts = 3743 bytes]
[MODULE: src/types/number.d.ts]
[RENDERED_BYTES: src/types/number.d.ts = 3719 bytes]
[MODULE: src/object/basics.ts]
[RENDERED_BYTES: src/object/basics.ts = 3697 bytes]
[MODULE: src/colors/helpers.ts]
[RENDERED_BYTES: src/colors/helpers.ts = 3603 bytes]
[MODULE: src/converter/temp.ts]
[RENDERED_BYTES: src/converter/temp.ts = 3563 bytes]
[MODULE: src/array/sort.ts]
[RENDERED_BYTES: src/array/sort.ts = 3535 bytes]
[MODULE: src/form/guards.ts]
[RENDERED_BYTES: src/form/guards.ts = 3532 bytes]
[MODULE: src/converter/area.ts]
[RENDERED_BYTES: src/converter/area.ts = 3485 bytes]
[MODULE: src/guards/primitives.ts]
[RENDERED_BYTES: src/guards/primitives.ts = 3485 bytes]
[MODULE: src/number/utilities.ts]
[RENDERED_BYTES: src/number/utilities.ts = 3458 bytes]
[MODULE: src/date/helpers.ts]
[RENDERED_BYTES: src/date/helpers.ts = 3361 bytes]
[MODULE: src/converter/length.ts]
[RENDERED_BYTES: src/converter/length.ts = 3353 bytes]
[MODULE: src/converter/time.ts]
[RENDERED_BYTES: src/converter/time.ts = 3221 bytes]
[MODULE: src/types/index.d.ts]
[RENDERED_BYTES: src/types/index.d.ts = 3197 bytes]
[MODULE: src/converter/data.ts]
[RENDERED_BYTES: src/converter/data.ts = 3182 bytes]
[MODULE: src/http-status/constants.d.ts]
[RENDERED_BYTES: src/http-status/constants.d.ts = 3177 bytes]
[MODULE: src/converter/mass.ts]
[RENDERED_BYTES: src/converter/mass.ts = 3137 bytes]
[MODULE: src/colors/utils.ts]
[RENDERED_BYTES: src/colors/utils.ts = 2968 bytes]
[MODULE: src/array/basics.ts]
[RENDERED_BYTES: src/array/basics.ts = 2677 bytes]
[MODULE: src/dom/storage.ts]
[RENDERED_BYTES: src/dom/storage.ts = 2668 bytes]
[MODULE: src/number/percent.ts]
[RENDERED_BYTES: src/number/percent.ts = 2656 bytes]
[MODULE: src/colors/guards.ts]
[RENDERED_BYTES: src/colors/guards.ts = 2556 bytes]
[MODULE: src/stylog/constants.ts]
[RENDERED_BYTES: src/stylog/constants.ts = 2344 bytes]
[MODULE: src/colors/random.ts]
[RENDERED_BYTES: src/colors/random.ts = 2293 bytes]
[MODULE: src/string/anagram.ts]
[RENDERED_BYTES: src/string/anagram.ts = 2175 bytes]
[MODULE: src/string/case.d.ts]
[RENDERED_BYTES: src/string/case.d.ts = 2135 bytes]
[MODULE: src/utils/xtras.ts]
[RENDERED_BYTES: src/utils/xtras.ts = 2103 bytes]
[MODULE: src/string/helpers.ts]
[RENDERED_BYTES: src/string/helpers.ts = 2091 bytes]
[MODULE: src/number/fibonacci.ts]
[RENDERED_BYTES: src/number/fibonacci.ts = 2088 bytes]
[MODULE: src/dom/utils.ts]
[RENDERED_BYTES: src/dom/utils.ts = 2061 bytes]
[MODULE: src/form/transform.ts]
[RENDERED_BYTES: src/form/transform.ts = 2060 bytes]
[MODULE: src/types/hash.d.ts]
[RENDERED_BYTES: src/types/hash.d.ts = 2044 bytes]
[MODULE: src/colors/initials.ts]
[RENDERED_BYTES: src/colors/initials.ts = 2013 bytes]
[MODULE: src/types/array.d.ts]
[RENDERED_BYTES: src/types/array.d.ts = 1887 bytes]
[MODULE: src/stylog/utils.ts]
[RENDERED_BYTES: src/stylog/utils.ts = 1849 bytes]
[MODULE: src/date/parse.ts]
[RENDERED_BYTES: src/date/parse.ts = 1832 bytes]
[MODULE: src/colors/convert.d.ts]
[RENDERED_BYTES: src/colors/convert.d.ts = 1805 bytes]
[MODULE: src/date/greet.ts]
[RENDERED_BYTES: src/date/greet.ts = 1803 bytes]
[MODULE: src/number/range.ts]
[RENDERED_BYTES: src/number/range.ts = 1802 bytes]
[MODULE: src/guards/non-primitives.d.ts]
[RENDERED_BYTES: src/guards/non-primitives.d.ts = 1801 bytes]
[MODULE: src/string/utilities.ts]
[RENDERED_BYTES: src/string/utilities.ts = 1786 bytes]
[MODULE: src/types/converter.d.ts]
[RENDERED_BYTES: src/types/converter.d.ts = 1766 bytes]
[MODULE: src/number/helpers.ts]
[RENDERED_BYTES: src/number/helpers.ts = 1762 bytes]
[MODULE: src/number/constants.d.ts]
[RENDERED_BYTES: src/number/constants.d.ts = 1738 bytes]
[MODULE: src/converter/constants.ts]
[RENDERED_BYTES: src/converter/constants.ts = 1715 bytes]
[MODULE: src/date/utils.d.ts]
[RENDERED_BYTES: src/date/utils.d.ts = 1707 bytes]
[MODULE: src/number/guards.ts]
[RENDERED_BYTES: src/number/guards.ts = 1707 bytes]
[MODULE: src/utils/miscellaneous.d.ts]
[RENDERED_BYTES: src/utils/miscellaneous.d.ts = 1698 bytes]
[MODULE: src/colors/Color.d.ts]
[RENDERED_BYTES: src/colors/Color.d.ts = 1525 bytes]
[MODULE: src/string/guards.ts]
[RENDERED_BYTES: src/string/guards.ts = 1466 bytes]
[MODULE: src/object/convert.d.ts]
[RENDERED_BYTES: src/object/convert.d.ts = 1431 bytes]
[MODULE: src/object/objectify.d.ts]
[RENDERED_BYTES: src/object/objectify.d.ts = 1423 bytes]
[MODULE: src/string/constants.ts]
[RENDERED_BYTES: src/string/constants.ts = 1357 bytes]
[MODULE: src/stylog/helpers.ts]
[RENDERED_BYTES: src/stylog/helpers.ts = 1254 bytes]
[MODULE: src/types/http-status.d.ts]
[RENDERED_BYTES: src/types/http-status.d.ts = 1245 bytes]
[MODULE: src/types/form.d.ts]
[RENDERED_BYTES: src/types/form.d.ts = 1224 bytes]
[MODULE: src/date/calculation.ts]
[RENDERED_BYTES: src/date/calculation.ts = 1209 bytes]
[MODULE: src/date/seasons.d.ts]
[RENDERED_BYTES: src/date/seasons.d.ts = 1161 bytes]
[MODULE: src/array/transform.d.ts]
[RENDERED_BYTES: src/array/transform.d.ts = 1146 bytes]
[MODULE: src/array/Finder.d.ts]
[RENDERED_BYTES: src/array/Finder.d.ts = 1145 bytes]
[MODULE: src/object/sanitize.d.ts]
[RENDERED_BYTES: src/object/sanitize.d.ts = 1090 bytes]
[MODULE: src/hash/utils.d.ts]
[RENDERED_BYTES: src/hash/utils.d.ts = 1085 bytes]
[MODULE: src/number/Unit.d.ts]
[RENDERED_BYTES: src/number/Unit.d.ts = 1069 bytes]
[MODULE: src/colors/css-colors.d.ts]
[RENDERED_BYTES: src/colors/css-colors.d.ts = 1032 bytes]
[MODULE: src/array/calc.d.ts]
[RENDERED_BYTES: src/array/calc.d.ts = 1019 bytes]
[MODULE: src/converter/base.d.ts]
[RENDERED_BYTES: src/converter/base.d.ts = 1000 bytes]
[MODULE: src/number/basics.d.ts]
[RENDERED_BYTES: src/number/basics.d.ts = 999 bytes]
[MODULE: src/number/prime.ts]
[RENDERED_BYTES: src/number/prime.ts = 967 bytes]
[MODULE: src/date/constants.d.ts]
[RENDERED_BYTES: src/date/constants.d.ts = 963 bytes]
[MODULE: src/converter/Converter.ts]
[RENDERED_BYTES: src/converter/Converter.ts = 923 bytes]
[MODULE: src/guards/primitives.d.ts]
[RENDERED_BYTES: src/guards/primitives.d.ts = 902 bytes]
[MODULE: src/object/helpers.ts]
[RENDERED_BYTES: src/object/helpers.ts = 887 bytes]
[MODULE: src/object/basics.d.ts]
[RENDERED_BYTES: src/object/basics.d.ts = 792 bytes]
[MODULE: src/guards/specials.d.ts]
[RENDERED_BYTES: src/guards/specials.d.ts = 790 bytes]
[MODULE: src/hash/uuid.d.ts]
[RENDERED_BYTES: src/hash/uuid.d.ts = 772 bytes]
[MODULE: src/hash/Signet.d.ts]
[RENDERED_BYTES: src/hash/Signet.d.ts = 735 bytes]
[MODULE: src/converter/length.d.ts]
[RENDERED_BYTES: src/converter/length.d.ts = 707 bytes]
[MODULE: src/converter/volume.d.ts]
[RENDERED_BYTES: src/converter/volume.d.ts = 707 bytes]
[MODULE: src/colors/constants.ts]
[RENDERED_BYTES: src/colors/constants.ts = 696 bytes]
[MODULE: src/stylog/Stylog.d.ts]
[RENDERED_BYTES: src/stylog/Stylog.d.ts = 689 bytes]
[MODULE: src/converter/temp.d.ts]
[RENDERED_BYTES: src/converter/temp.d.ts = 686 bytes]
[MODULE: src/string/convert.d.ts]
[RENDERED_BYTES: src/string/convert.d.ts = 680 bytes]
[MODULE: src/converter/data.d.ts]
[RENDERED_BYTES: src/converter/data.d.ts = 679 bytes]
[MODULE: src/converter/mass.d.ts]
[RENDERED_BYTES: src/converter/mass.d.ts = 679 bytes]
[MODULE: src/converter/time.d.ts]
[RENDERED_BYTES: src/converter/time.d.ts = 679 bytes]
[MODULE: src/converter/area.d.ts]
[RENDERED_BYTES: src/converter/area.d.ts = 679 bytes]
[MODULE: src/dom/storage.d.ts]
[RENDERED_BYTES: src/dom/storage.d.ts = 666 bytes]
[MODULE: src/form/guards.d.ts]
[RENDERED_BYTES: src/form/guards.d.ts = 651 bytes]
[MODULE: src/http-status/HttpStatus.d.ts]
[RENDERED_BYTES: src/http-status/HttpStatus.d.ts = 642 bytes]
[MODULE: src/types/stylog.d.ts]
[RENDERED_BYTES: src/types/stylog.d.ts = 590 bytes]
[MODULE: src/array/basics.d.ts]
[RENDERED_BYTES: src/array/basics.d.ts = 568 bytes]
[MODULE: src/date/guards.d.ts]
[RENDERED_BYTES: src/date/guards.d.ts = 565 bytes]
[MODULE: src/number/convert.d.ts]
[RENDERED_BYTES: src/number/convert.d.ts = 555 bytes]
[MODULE: src/dom/query.d.ts]
[RENDERED_BYTES: src/dom/query.d.ts = 523 bytes]
[MODULE: src/utils/Paginator.d.ts]
[RENDERED_BYTES: src/utils/Paginator.d.ts = 521 bytes]
[MODULE: src/number/utilities.d.ts]
[RENDERED_BYTES: src/number/utilities.d.ts = 519 bytes]
[MODULE: src/colors/utils.d.ts]
[RENDERED_BYTES: src/colors/utils.d.ts = 509 bytes]
[MODULE: src/colors/guards.d.ts]
[RENDERED_BYTES: src/colors/guards.d.ts = 478 bytes]
[MODULE: src/number/Currency.d.ts]
[RENDERED_BYTES: src/number/Currency.d.ts = 454 bytes]
[MODULE: src/stylog/utils.d.ts]
[RENDERED_BYTES: src/stylog/utils.d.ts = 395 bytes]
[MODULE: src/number/range.d.ts]
[RENDERED_BYTES: src/number/range.d.ts = 391 bytes]
[MODULE: src/array/sort.d.ts]
[RENDERED_BYTES: src/array/sort.d.ts = 383 bytes]
[MODULE: src/colors/name.d.ts]
[RENDERED_BYTES: src/colors/name.d.ts = 370 bytes]
[MODULE: src/pluralizer/Pluralizer.d.ts]
[RENDERED_BYTES: src/pluralizer/Pluralizer.d.ts = 350 bytes]
[MODULE: src/verbalizer/Verbalizer.d.ts]
[RENDERED_BYTES: src/verbalizer/Verbalizer.d.ts = 342 bytes]
[MODULE: src/number/guards.d.ts]
[RENDERED_BYTES: src/number/guards.d.ts = 338 bytes]
[MODULE: src/number/fibonacci.d.ts]
[RENDERED_BYTES: src/number/fibonacci.d.ts = 336 bytes]
[MODULE: src/form/transform.d.ts]
[RENDERED_BYTES: src/form/transform.d.ts = 331 bytes]
[MODULE: src/string/basics.d.ts]
[RENDERED_BYTES: src/string/basics.d.ts = 330 bytes]
[MODULE: src/string/guards.d.ts]
[RENDERED_BYTES: src/string/guards.d.ts = 316 bytes]
[MODULE: src/hash/TextCodec.d.ts]
[RENDERED_BYTES: src/hash/TextCodec.d.ts = 294 bytes]
[MODULE: src/stylog/constants.d.ts]
[RENDERED_BYTES: src/stylog/constants.d.ts = 285 bytes]
[MODULE: src/colors/random.d.ts]
[RENDERED_BYTES: src/colors/random.d.ts = 252 bytes]
[MODULE: src/colors/initials.d.ts]
[RENDERED_BYTES: src/colors/initials.d.ts = 242 bytes]
[MODULE: src/dom/utils.d.ts]
[RENDERED_BYTES: src/dom/utils.d.ts = 232 bytes]
[MODULE: src/types/pluralizer.d.ts]
[RENDERED_BYTES: src/types/pluralizer.d.ts = 217 bytes]
[MODULE: src/string/utilities.d.ts]
[RENDERED_BYTES: src/string/utilities.d.ts = 200 bytes]
[MODULE: src/string/diff.d.ts]
[RENDERED_BYTES: src/string/diff.d.ts = 194 bytes]
[MODULE: src/stylog/console.log.ts]
[RENDERED_BYTES: src/stylog/console.log.ts = 192 bytes]
[MODULE: src/form/convert.d.ts]
[RENDERED_BYTES: src/form/convert.d.ts = 183 bytes]
[MODULE: src/converter/Converter.d.ts]
[RENDERED_BYTES: src/converter/Converter.d.ts = 170 bytes]
[MODULE: src/date/calculation.d.ts]
[RENDERED_BYTES: src/date/calculation.d.ts = 155 bytes]
[MODULE: src/types/verbalizer.d.ts]
[RENDERED_BYTES: src/types/verbalizer.d.ts = 148 bytes]
[MODULE: src/hash/core.d.ts]
[RENDERED_BYTES: src/hash/core.d.ts = 146 bytes]
[MODULE: src/colors/constants.d.ts]
[RENDERED_BYTES: src/colors/constants.d.ts = 141 bytes]
[MODULE: src/converter/constants.d.ts]
[RENDERED_BYTES: src/converter/constants.d.ts = 129 bytes]
[MODULE: src/string/anagram.d.ts]
[RENDERED_BYTES: src/string/anagram.d.ts = 128 bytes]
[MODULE: src/number/prime.d.ts]
[RENDERED_BYTES: src/number/prime.d.ts = 126 bytes]
[MODULE: src/string/constants.d.ts]
[RENDERED_BYTES: src/string/constants.d.ts = 124 bytes]
[MODULE: src/hash/Cipher.d.ts]
[RENDERED_BYTES: src/hash/Cipher.d.ts = 114 bytes]
[MODULE: src/date/parse.d.ts]
[RENDERED_BYTES: src/date/parse.d.ts = 113 bytes]
[MODULE: src/number/percent.d.ts]
[RENDERED_BYTES: src/number/percent.d.ts = 104 bytes]
[MODULE: src/utils/xtras.d.ts]
[RENDERED_BYTES: src/utils/xtras.d.ts = 96 bytes]
[MODULE: src/date/greet.d.ts]
[RENDERED_BYTES: src/date/greet.d.ts = 90 bytes]
[MODULE: src/change-case.d.ts]
[RENDERED_BYTES: src/change-case.d.ts = 0 bytes]
[MODULE: src/change-case.ts]
[RENDERED_BYTES: src/change-case.ts = 0 bytes]
[MODULE: src/colors/index.d.ts]
[RENDERED_BYTES: src/colors/index.d.ts = 0 bytes]
[MODULE: src/colors/index.ts]
[RENDERED_BYTES: src/colors/index.ts = 0 bytes]
[MODULE: src/constants.d.ts]
[RENDERED_BYTES: src/constants.d.ts = 0 bytes]
[MODULE: src/constants.ts]
[RENDERED_BYTES: src/constants.ts = 0 bytes]
[MODULE: src/converter/index.d.ts]
[RENDERED_BYTES: src/converter/index.d.ts = 0 bytes]
[MODULE: src/converter/index.ts]
[RENDERED_BYTES: src/converter/index.ts = 0 bytes]
[MODULE: src/date/index.d.ts]
[RENDERED_BYTES: src/date/index.d.ts = 0 bytes]
[MODULE: src/date/index.ts]
[RENDERED_BYTES: src/date/index.ts = 0 bytes]
[MODULE: src/dom/index.d.ts]
[RENDERED_BYTES: src/dom/index.d.ts = 0 bytes]
[MODULE: src/dom/index.ts]
[RENDERED_BYTES: src/dom/index.ts = 0 bytes]
[MODULE: src/guards/index.d.ts]
[RENDERED_BYTES: src/guards/index.d.ts = 0 bytes]
[MODULE: src/hash/index.d.ts]
[RENDERED_BYTES: src/hash/index.d.ts = 0 bytes]
[MODULE: src/hash/index.ts]
[RENDERED_BYTES: src/hash/index.ts = 0 bytes]
[MODULE: src/http-status/index.d.ts]
[RENDERED_BYTES: src/http-status/index.d.ts = 0 bytes]
[MODULE: src/http-status/index.ts]
[RENDERED_BYTES: src/http-status/index.ts = 0 bytes]
[MODULE: src/index.d.ts]
[RENDERED_BYTES: src/index.d.ts = 0 bytes]
[MODULE: src/index.ts]
[RENDERED_BYTES: src/index.ts = 0 bytes]
[MODULE: src/paginator.d.ts]
[RENDERED_BYTES: src/paginator.d.ts = 0 bytes]
[MODULE: src/paginator.ts]
[RENDERED_BYTES: src/paginator.ts = 0 bytes]
[MODULE: src/pluralizer/index.d.ts]
[RENDERED_BYTES: src/pluralizer/index.d.ts = 0 bytes]
[MODULE: src/pluralizer/index.ts]
[RENDERED_BYTES: src/pluralizer/index.ts = 0 bytes]
[MODULE: src/stylog/index.d.ts]
[RENDERED_BYTES: src/stylog/index.d.ts = 0 bytes]
[MODULE: src/stylog/index.ts]
[RENDERED_BYTES: src/stylog/index.ts = 0 bytes]
[MODULE: src/types/array.ts]
[RENDERED_BYTES: src/types/array.ts = 0 bytes]
[MODULE: src/types/colors.ts]
[RENDERED_BYTES: src/types/colors.ts = 0 bytes]
[MODULE: src/types/converter.ts]
[RENDERED_BYTES: src/types/converter.ts = 0 bytes]
[MODULE: src/types/date.ts]
[RENDERED_BYTES: src/types/date.ts = 0 bytes]
[MODULE: src/types/form.ts]
[RENDERED_BYTES: src/types/form.ts = 0 bytes]
[MODULE: src/types/hash.ts]
[RENDERED_BYTES: src/types/hash.ts = 0 bytes]
[MODULE: src/types/http-status.ts]
[RENDERED_BYTES: src/types/http-status.ts = 0 bytes]
[MODULE: src/types/index.ts]
[RENDERED_BYTES: src/types/index.ts = 0 bytes]
[MODULE: src/types/number.ts]
[RENDERED_BYTES: src/types/number.ts = 0 bytes]
[MODULE: src/types/object.ts]
[RENDERED_BYTES: src/types/object.ts = 0 bytes]
[MODULE: src/types/pluralizer.ts]
[RENDERED_BYTES: src/types/pluralizer.ts = 0 bytes]
[MODULE: src/types/string.ts]
[RENDERED_BYTES: src/types/string.ts = 0 bytes]
[MODULE: src/types/stylog.ts]
[RENDERED_BYTES: src/types/stylog.ts = 0 bytes]
[MODULE: src/types/utils.ts]
[RENDERED_BYTES: src/types/utils.ts = 0 bytes]
[MODULE: src/types/verbalizer.ts]
[RENDERED_BYTES: src/types/verbalizer.ts = 0 bytes]
[MODULE: src/verbalizer/index.d.ts]
[RENDERED_BYTES: src/verbalizer/index.d.ts = 0 bytes]
[MODULE: src/verbalizer/index.ts]
[RENDERED_BYTES: src/verbalizer/index.ts = 0 bytes]
[MODULE: src/guards/index.ts]
[RENDERED_BYTES: src/guards/index.ts = 0 bytes]
```

### All Imports

```
[IMPORT: src/array/Finder.d.ts -> src/types/array.d.ts]
[IMPORT: src/array/Finder.d.ts -> src/types/object.d.ts]
[IMPORT: src/array/Finder.d.ts -> src/types/index.d.ts]
[IMPORT: src/array/Finder.ts -> src/guards/primitives.ts]
[IMPORT: src/array/Finder.ts -> src/guards/non-primitives.ts]
[IMPORT: src/array/basics.d.ts -> src/types/array.d.ts]
[IMPORT: src/array/basics.d.ts -> src/types/object.d.ts]
[IMPORT: src/array/basics.d.ts -> src/types/index.d.ts]
[IMPORT: src/array/basics.ts -> src/object/basics.ts]
[IMPORT: src/array/basics.ts -> src/guards/non-primitives.ts]
[IMPORT: src/array/calc.d.ts -> src/types/object.d.ts]
[IMPORT: src/array/calc.d.ts -> src/types/index.d.ts]
[IMPORT: src/array/calc.ts -> src/number/basics.ts]
[IMPORT: src/array/calc.ts -> src/array/transform.ts]
[IMPORT: src/array/calc.ts -> src/object/helpers.ts]
[IMPORT: src/array/calc.ts -> src/guards/non-primitives.ts]
[IMPORT: src/array/sort.d.ts -> src/types/array.d.ts]
[IMPORT: src/array/sort.d.ts -> src/types/object.d.ts]
[IMPORT: src/array/sort.d.ts -> src/types/index.d.ts]
[IMPORT: src/array/sort.ts -> src/object/helpers.ts]
[IMPORT: src/array/sort.ts -> src/guards/primitives.ts]
[IMPORT: src/array/sort.ts -> src/guards/non-primitives.ts]
[IMPORT: src/array/transform.d.ts -> src/types/array.d.ts]
[IMPORT: src/array/transform.d.ts -> src/types/object.d.ts]
[IMPORT: src/array/transform.d.ts -> src/types/index.d.ts]
[IMPORT: src/array/transform.ts -> src/object/helpers.ts]
[IMPORT: src/array/transform.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/array/transform.ts -> src/guards/primitives.ts]
[IMPORT: src/array/transform.ts -> src/guards/non-primitives.ts]
[IMPORT: src/change-case.d.ts -> src/string/case.d.ts]
[IMPORT: src/change-case.ts -> src/string/case.ts]
[IMPORT: src/colors/Color.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/Color.d.ts -> src/types/number.d.ts]
[IMPORT: src/colors/Color.ts -> src/colors/random.ts]
[IMPORT: src/colors/Color.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/Color.ts -> src/colors/guards.ts]
[IMPORT: src/colors/Color.ts -> src/colors/utils.ts]
[IMPORT: src/colors/Color.ts -> src/colors/convert.ts]
[IMPORT: src/colors/Color.ts -> src/colors/css-colors.ts]
[IMPORT: src/colors/Color.ts -> src/number/utilities.ts]
[IMPORT: src/colors/convert.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/convert.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/convert.ts -> src/colors/guards.ts]
[IMPORT: src/colors/convert.ts -> src/colors/utils.ts]
[IMPORT: src/colors/guards.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/guards.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/guards.ts -> src/guards/index.ts]
[IMPORT: src/colors/guards.ts -> src/colors/css-colors.ts]
[IMPORT: src/colors/helpers.ts -> src/colors/guards.ts]
[IMPORT: src/colors/helpers.ts -> src/colors/convert.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/convert.d.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/initials.d.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/name.d.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/random.d.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/utils.d.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/Color.d.ts]
[IMPORT: src/colors/index.d.ts -> src/colors/guards.d.ts]
[IMPORT: src/colors/index.ts -> src/colors/random.ts]
[IMPORT: src/colors/index.ts -> src/colors/Color.ts]
[IMPORT: src/colors/index.ts -> src/colors/initials.ts]
[IMPORT: src/colors/index.ts -> src/colors/name.ts]
[IMPORT: src/colors/index.ts -> src/colors/guards.ts]
[IMPORT: src/colors/index.ts -> src/colors/utils.ts]
[IMPORT: src/colors/index.ts -> src/colors/convert.ts]
[IMPORT: src/colors/initials.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/initials.d.ts -> src/types/number.d.ts]
[IMPORT: src/colors/initials.ts -> src/colors/constants.ts]
[IMPORT: src/colors/initials.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/initials.ts -> src/colors/utils.ts]
[IMPORT: src/colors/initials.ts -> src/guards/primitives.ts]
[IMPORT: src/colors/name.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/name.d.ts -> src/types/object.d.ts]
[IMPORT: src/colors/name.d.ts -> src/types/number.d.ts]
[IMPORT: src/colors/name.d.ts -> src/types/index.d.ts]
[IMPORT: src/colors/name.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/name.ts -> src/colors/guards.ts]
[IMPORT: src/colors/name.ts -> src/colors/utils.ts]
[IMPORT: src/colors/name.ts -> src/colors/convert.ts]
[IMPORT: src/colors/name.ts -> src/colors/css-colors.ts]
[IMPORT: src/colors/name.ts -> src/guards/primitives.ts]
[IMPORT: src/colors/name.ts -> src/guards/non-primitives.ts]
[IMPORT: src/colors/name.ts -> src/number/utilities.ts]
[IMPORT: src/colors/random.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/random.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/random.ts -> src/colors/utils.ts]
[IMPORT: src/colors/random.ts -> src/colors/convert.ts]
[IMPORT: src/colors/utils.d.ts -> src/types/colors.d.ts]
[IMPORT: src/colors/utils.d.ts -> src/types/number.d.ts]
[IMPORT: src/colors/utils.ts -> src/colors/helpers.ts]
[IMPORT: src/colors/utils.ts -> src/colors/guards.ts]
[IMPORT: src/colors/utils.ts -> src/guards/primitives.ts]
[IMPORT: src/constants.d.ts -> src/date/seasons.d.ts]
[IMPORT: src/constants.d.ts -> src/colors/constants.d.ts]
[IMPORT: src/constants.d.ts -> src/string/constants.d.ts]
[IMPORT: src/constants.d.ts -> src/converter/constants.d.ts]
[IMPORT: src/constants.d.ts -> src/http-status/constants.d.ts]
[IMPORT: src/constants.d.ts -> src/colors/css-colors.d.ts]
[IMPORT: src/constants.d.ts -> src/date/constants.d.ts]
[IMPORT: src/constants.d.ts -> src/date/timezone.d.ts]
[IMPORT: src/constants.d.ts -> src/number/constants.d.ts]
[IMPORT: src/constants.d.ts -> src/object/countries.d.ts]
[IMPORT: src/constants.ts -> src/date/seasons.ts]
[IMPORT: src/constants.ts -> src/http-status/constants.ts]
[IMPORT: src/constants.ts -> src/string/constants.ts]
[IMPORT: src/constants.ts -> src/colors/constants.ts]
[IMPORT: src/constants.ts -> src/number/constants.ts]
[IMPORT: src/constants.ts -> src/converter/constants.ts]
[IMPORT: src/constants.ts -> src/date/constants.ts]
[IMPORT: src/constants.ts -> src/object/countries.ts]
[IMPORT: src/constants.ts -> src/colors/css-colors.ts]
[IMPORT: src/constants.ts -> src/date/timezone.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/data.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/length.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/mass.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/temp.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/time.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/volume.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/converter/area.d.ts]
[IMPORT: src/converter/Converter.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/base.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/area.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/data.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/length.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/mass.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/temp.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/time.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/volume.ts]
[IMPORT: src/converter/Converter.ts -> src/converter/constants.ts]
[IMPORT: src/converter/area.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/area.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/area.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/area.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/area.ts -> src/converter/base.ts]
[IMPORT: src/converter/area.ts -> src/converter/constants.ts]
[IMPORT: src/converter/base.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/base.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/base.ts -> src/converter/constants.ts]
[IMPORT: src/converter/base.ts -> src/number/utilities.ts]
[IMPORT: src/converter/data.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/data.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/data.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/data.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/data.ts -> src/converter/base.ts]
[IMPORT: src/converter/data.ts -> src/converter/constants.ts]
[IMPORT: src/converter/index.d.ts -> src/converter/Converter.d.ts]
[IMPORT: src/converter/index.ts -> src/converter/Converter.ts]
[IMPORT: src/converter/length.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/length.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/length.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/length.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/length.ts -> src/converter/base.ts]
[IMPORT: src/converter/length.ts -> src/converter/constants.ts]
[IMPORT: src/converter/mass.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/mass.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/mass.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/mass.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/mass.ts -> src/converter/base.ts]
[IMPORT: src/converter/mass.ts -> src/converter/constants.ts]
[IMPORT: src/converter/temp.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/temp.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/temp.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/temp.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/temp.ts -> src/converter/base.ts]
[IMPORT: src/converter/temp.ts -> src/converter/constants.ts]
[IMPORT: src/converter/temp.ts -> src/number/utilities.ts]
[IMPORT: src/converter/time.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/time.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/time.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/time.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/time.ts -> src/converter/base.ts]
[IMPORT: src/converter/time.ts -> src/converter/constants.ts]
[IMPORT: src/converter/volume.d.ts -> src/types/converter.d.ts]
[IMPORT: src/converter/volume.d.ts -> src/converter/base.d.ts]
[IMPORT: src/converter/volume.d.ts -> src/types/object.d.ts]
[IMPORT: src/converter/volume.d.ts -> src/types/index.d.ts]
[IMPORT: src/converter/volume.ts -> src/converter/base.ts]
[IMPORT: src/converter/volume.ts -> src/converter/constants.ts]
[IMPORT: src/date/calculation.d.ts -> src/types/date.d.ts]
[IMPORT: src/date/calculation.d.ts -> src/types/index.d.ts]
[IMPORT: src/date/calculation.ts -> src/date/constants.ts]
[IMPORT: src/date/calculation.ts -> src/date/helpers.ts]
[IMPORT: src/date/calculation.ts -> src/guards/primitives.ts]
[IMPORT: src/date/calculation.ts -> src/guards/non-primitives.ts]
[IMPORT: src/date/calculation.ts -> src/number/utilities.ts]
[IMPORT: src/date/constants.d.ts -> src/types/date.d.ts]
[IMPORT: src/date/greet.d.ts -> src/types/date.d.ts]
[IMPORT: src/date/greet.ts -> src/date/utils.ts]
[IMPORT: src/date/greet.ts -> src/date/guards.ts]
[IMPORT: src/date/guards.d.ts -> src/types/date.d.ts]
[IMPORT: src/date/guards.d.ts -> src/types/index.d.ts]
[IMPORT: src/date/guards.ts -> src/guards/primitives.ts]
[IMPORT: src/date/guards.ts -> src/date/timezone.ts]
[IMPORT: src/date/guards.ts -> src/guards/non-primitives.ts]
[IMPORT: src/date/guards.ts -> src/guards/specials.ts]
[IMPORT: src/date/guards.ts -> src/number/utilities.ts]
[IMPORT: src/date/helpers.ts -> src/date/constants.ts]
[IMPORT: src/date/helpers.ts -> src/guards/primitives.ts]
[IMPORT: src/date/helpers.ts -> src/number/utilities.ts]
[IMPORT: src/date/index.d.ts -> src/date/calculation.d.ts]
[IMPORT: src/date/index.d.ts -> src/date/greet.d.ts]
[IMPORT: src/date/index.d.ts -> src/date/parse.d.ts]
[IMPORT: src/date/index.d.ts -> src/date/utils.d.ts]
[IMPORT: src/date/index.ts -> src/date/calculation.ts]
[IMPORT: src/date/index.ts -> src/date/utils.ts]
[IMPORT: src/date/index.ts -> src/date/greet.ts]
[IMPORT: src/date/index.ts -> src/date/parse.ts]
[IMPORT: src/date/parse.d.ts -> src/types/date.d.ts]
[IMPORT: src/date/parse.d.ts -> src/types/index.d.ts]
[IMPORT: src/date/parse.ts -> src/date/constants.ts]
[IMPORT: src/date/parse.ts -> src/date/guards.ts]
[IMPORT: src/date/parse.ts -> src/guards/primitives.ts]
[IMPORT: src/date/parse.ts -> src/guards/specials.ts]
[IMPORT: src/date/utils.d.ts -> src/types/date.d.ts]
[IMPORT: src/date/utils.d.ts -> src/types/index.d.ts]
[IMPORT: src/date/utils.ts -> src/date/constants.ts]
[IMPORT: src/date/utils.ts -> src/date/guards.ts]
[IMPORT: src/date/utils.ts -> src/date/helpers.ts]
[IMPORT: src/date/utils.ts -> src/guards/primitives.ts]
[IMPORT: src/date/utils.ts -> src/date/timezone.ts]
[IMPORT: src/date/utils.ts -> src/guards/non-primitives.ts]
[IMPORT: src/date/utils.ts -> src/number/utilities.ts]
[IMPORT: src/dom/index.d.ts -> src/dom/storage.d.ts]
[IMPORT: src/dom/index.d.ts -> src/dom/utils.d.ts]
[IMPORT: src/dom/index.d.ts -> src/form/convert.d.ts]
[IMPORT: src/dom/index.d.ts -> src/form/guards.d.ts]
[IMPORT: src/dom/index.d.ts -> src/form/transform.d.ts]
[IMPORT: src/dom/index.d.ts -> src/dom/query.d.ts]
[IMPORT: src/dom/index.ts -> src/dom/storage.ts]
[IMPORT: src/dom/index.ts -> src/dom/utils.ts]
[IMPORT: src/dom/index.ts -> src/form/convert.ts]
[IMPORT: src/dom/index.ts -> src/form/transform.ts]
[IMPORT: src/dom/index.ts -> src/form/guards.ts]
[IMPORT: src/dom/index.ts -> src/dom/query.ts]
[IMPORT: src/dom/query.d.ts -> src/types/object.d.ts]
[IMPORT: src/dom/query.d.ts -> src/types/string.d.ts]
[IMPORT: src/dom/query.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/dom/query.ts -> src/guards/primitives.ts]
[IMPORT: src/dom/query.ts -> src/object/sanitize.ts]
[IMPORT: src/dom/query.ts -> src/object/objectify.ts]
[IMPORT: src/dom/storage.d.ts -> src/types/index.d.ts]
[IMPORT: src/form/convert.d.ts -> src/types/form.d.ts]
[IMPORT: src/form/convert.d.ts -> src/types/object.d.ts]
[IMPORT: src/form/convert.ts -> src/string/basics.ts]
[IMPORT: src/form/convert.ts -> src/date/guards.ts]
[IMPORT: src/form/convert.ts -> src/guards/primitives.ts]
[IMPORT: src/form/convert.ts -> src/form/guards.ts]
[IMPORT: src/form/convert.ts -> src/guards/non-primitives.ts]
[IMPORT: src/form/guards.d.ts -> src/types/form.d.ts]
[IMPORT: src/form/guards.ts -> src/guards/index.ts]
[IMPORT: src/form/guards.ts -> src/guards/primitives.ts]
[IMPORT: src/form/transform.d.ts -> src/types/form.d.ts]
[IMPORT: src/form/transform.ts -> src/guards/primitives.ts]
[IMPORT: src/form/transform.ts -> src/object/sanitize.ts]
[IMPORT: src/form/transform.ts -> src/dom/query.ts]
[IMPORT: src/guards/index.d.ts -> src/date/guards.d.ts]
[IMPORT: src/guards/index.d.ts -> src/guards/non-primitives.d.ts]
[IMPORT: src/guards/index.d.ts -> src/guards/primitives.d.ts]
[IMPORT: src/guards/index.d.ts -> src/number/guards.d.ts]
[IMPORT: src/guards/index.d.ts -> src/string/guards.d.ts]
[IMPORT: src/guards/index.d.ts -> src/colors/guards.d.ts]
[IMPORT: src/guards/index.d.ts -> src/array/basics.d.ts]
[IMPORT: src/guards/index.d.ts -> src/number/prime.d.ts]
[IMPORT: src/guards/index.d.ts -> src/utils/miscellaneous.d.ts]
[IMPORT: src/guards/index.d.ts -> src/guards/specials.d.ts]
[IMPORT: src/guards/index.d.ts -> src/hash/uuid.d.ts]
[IMPORT: src/guards/index.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/guards/index.ts -> src/hash/uuid.ts]
[IMPORT: src/guards/index.ts -> src/array/basics.ts]
[IMPORT: src/guards/index.ts -> src/number/guards.ts]
[IMPORT: src/guards/index.ts -> src/number/prime.ts]
[IMPORT: src/guards/index.ts -> src/string/guards.ts]
[IMPORT: src/guards/index.ts -> src/colors/guards.ts]
[IMPORT: src/guards/index.ts -> src/date/guards.ts]
[IMPORT: src/guards/index.ts -> src/guards/primitives.ts]
[IMPORT: src/guards/index.ts -> src/guards/non-primitives.ts]
[IMPORT: src/guards/index.ts -> src/guards/specials.ts]
[IMPORT: src/guards/non-primitives.d.ts -> src/types/object.d.ts]
[IMPORT: src/guards/non-primitives.d.ts -> src/types/utils.d.ts]
[IMPORT: src/guards/non-primitives.d.ts -> src/types/index.d.ts]
[IMPORT: src/guards/non-primitives.ts -> src/guards/primitives.ts]
[IMPORT: src/guards/primitives.d.ts -> src/types/index.d.ts]
[IMPORT: src/guards/specials.d.ts -> src/types/hash.d.ts]
[IMPORT: src/guards/specials.d.ts -> src/types/index.d.ts]
[IMPORT: src/guards/specials.ts -> src/guards/primitives.ts]
[IMPORT: src/guards/specials.ts -> src/guards/non-primitives.ts]
[IMPORT: src/hash/Cipher.ts -> src/hash/utils.ts]
[IMPORT: src/hash/Cipher.ts -> src/hash/helpers.ts]
[IMPORT: src/hash/Cipher.ts -> src/guards/primitives.ts]
[IMPORT: src/hash/Cipher.ts -> src/guards/specials.ts]
[IMPORT: src/hash/Signet.d.ts -> src/types/hash.d.ts]
[IMPORT: src/hash/Signet.d.ts -> src/types/object.d.ts]
[IMPORT: src/hash/Signet.d.ts -> src/types/index.d.ts]
[IMPORT: src/hash/Signet.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/hash/Signet.ts -> src/hash/utils.ts]
[IMPORT: src/hash/Signet.ts -> src/hash/helpers.ts]
[IMPORT: src/hash/Signet.ts -> src/date/helpers.ts]
[IMPORT: src/hash/Signet.ts -> src/date/parse.ts]
[IMPORT: src/hash/Signet.ts -> src/guards/primitives.ts]
[IMPORT: src/hash/Signet.ts -> src/guards/non-primitives.ts]
[IMPORT: src/hash/TextCodec.ts -> src/hash/utils.ts]
[IMPORT: src/hash/TextCodec.ts -> src/hash/helpers.ts]
[IMPORT: src/hash/TextCodec.ts -> src/guards/primitives.ts]
[IMPORT: src/hash/TextCodec.ts -> src/guards/specials.ts]
[IMPORT: src/hash/core.ts -> src/hash/utils.ts]
[IMPORT: src/hash/core.ts -> src/hash/helpers.ts]
[IMPORT: src/hash/core.ts -> src/guards/primitives.ts]
[IMPORT: src/hash/helpers.ts -> src/hash/utils.ts]
[IMPORT: src/hash/helpers.ts -> src/guards/primitives.ts]
[IMPORT: src/hash/helpers.ts -> src/guards/non-primitives.ts]
[IMPORT: src/hash/helpers.ts -> src/guards/specials.ts]
[IMPORT: src/hash/index.d.ts -> src/hash/Cipher.d.ts]
[IMPORT: src/hash/index.d.ts -> src/hash/core.d.ts]
[IMPORT: src/hash/index.d.ts -> src/hash/Signet.d.ts]
[IMPORT: src/hash/index.d.ts -> src/hash/TextCodec.d.ts]
[IMPORT: src/hash/index.d.ts -> src/hash/utils.d.ts]
[IMPORT: src/hash/index.d.ts -> src/string/basics.d.ts]
[IMPORT: src/hash/index.d.ts -> src/guards/specials.d.ts]
[IMPORT: src/hash/index.d.ts -> src/hash/uuid.d.ts]
[IMPORT: src/hash/index.ts -> src/hash/Cipher.ts]
[IMPORT: src/hash/index.ts -> src/hash/Signet.ts]
[IMPORT: src/hash/index.ts -> src/hash/TextCodec.ts]
[IMPORT: src/hash/index.ts -> src/hash/utils.ts]
[IMPORT: src/hash/index.ts -> src/hash/core.ts]
[IMPORT: src/hash/index.ts -> src/hash/uuid.ts]
[IMPORT: src/hash/index.ts -> src/string/basics.ts]
[IMPORT: src/hash/index.ts -> src/guards/specials.ts]
[IMPORT: src/hash/utils.d.ts -> src/types/index.d.ts]
[IMPORT: src/hash/utils.ts -> src/hash/helpers.ts]
[IMPORT: src/hash/utils.ts -> src/guards/primitives.ts]
[IMPORT: src/hash/utils.ts -> src/guards/specials.ts]
[IMPORT: src/hash/uuid.d.ts -> src/types/hash.d.ts]
[IMPORT: src/hash/uuid.d.ts -> src/types/index.d.ts]
[IMPORT: src/hash/uuid.ts -> src/hash/utils.ts]
[IMPORT: src/hash/uuid.ts -> src/hash/helpers.ts]
[IMPORT: src/hash/uuid.ts -> src/hash/core.ts]
[IMPORT: src/hash/uuid.ts -> src/guards/specials.ts]
[IMPORT: src/http-status/HttpStatus.d.ts -> src/types/http-status.d.ts]
[IMPORT: src/http-status/HttpStatus.d.ts -> src/types/index.d.ts]
[IMPORT: src/http-status/HttpStatus.ts -> src/http-status/constants.ts]
[IMPORT: src/http-status/index.d.ts -> src/http-status/HttpStatus.d.ts]
[IMPORT: src/http-status/index.ts -> src/http-status/HttpStatus.ts]
[IMPORT: src/index.d.ts -> src/string/anagram.d.ts]
[IMPORT: src/index.d.ts -> src/string/convert.d.ts]
[IMPORT: src/index.d.ts -> src/string/diff.d.ts]
[IMPORT: src/index.d.ts -> src/string/utilities.d.ts]
[IMPORT: src/index.d.ts -> src/number/basics.d.ts]
[IMPORT: src/index.d.ts -> src/number/Currency.d.ts]
[IMPORT: src/index.d.ts -> src/number/percent.d.ts]
[IMPORT: src/index.d.ts -> src/number/fibonacci.d.ts]
[IMPORT: src/index.d.ts -> src/number/convert.d.ts]
[IMPORT: src/index.d.ts -> src/number/utilities.d.ts]
[IMPORT: src/index.d.ts -> src/number/range.d.ts]
[IMPORT: src/index.d.ts -> src/array/calc.d.ts]
[IMPORT: src/index.d.ts -> src/array/Finder.d.ts]
[IMPORT: src/index.d.ts -> src/array/sort.d.ts]
[IMPORT: src/index.d.ts -> src/array/transform.d.ts]
[IMPORT: src/index.d.ts -> src/object/basics.d.ts]
[IMPORT: src/index.d.ts -> src/object/objectify.d.ts]
[IMPORT: src/index.d.ts -> src/object/sanitize.d.ts]
[IMPORT: src/index.d.ts -> src/object/convert.d.ts]
[IMPORT: src/index.d.ts -> src/utils/xtras.d.ts]
[IMPORT: src/index.d.ts -> src/string/basics.d.ts]
[IMPORT: src/index.d.ts -> src/string/case.d.ts]
[IMPORT: src/index.d.ts -> src/number/Unit.d.ts]
[IMPORT: src/index.d.ts -> src/array/basics.d.ts]
[IMPORT: src/index.d.ts -> src/number/prime.d.ts]
[IMPORT: src/index.d.ts -> src/utils/miscellaneous.d.ts]
[IMPORT: src/index.d.ts -> src/dom/query.d.ts]
[IMPORT: src/index.ts -> src/string/anagram.ts]
[IMPORT: src/index.ts -> src/string/utilities.ts]
[IMPORT: src/index.ts -> src/string/diff.ts]
[IMPORT: src/index.ts -> src/number/basics.ts]
[IMPORT: src/index.ts -> src/number/Currency.ts]
[IMPORT: src/index.ts -> src/number/Unit.ts]
[IMPORT: src/index.ts -> src/number/percent.ts]
[IMPORT: src/index.ts -> src/number/fibonacci.ts]
[IMPORT: src/index.ts -> src/number/convert.ts]
[IMPORT: src/index.ts -> src/number/range.ts]
[IMPORT: src/index.ts -> src/array/transform.ts]
[IMPORT: src/index.ts -> src/array/calc.ts]
[IMPORT: src/index.ts -> src/array/Finder.ts]
[IMPORT: src/index.ts -> src/object/convert.ts]
[IMPORT: src/index.ts -> src/utils/xtras.ts]
[IMPORT: src/index.ts -> src/array/sort.ts]
[IMPORT: src/index.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/index.ts -> src/string/basics.ts]
[IMPORT: src/index.ts -> src/string/case.ts]
[IMPORT: src/index.ts -> src/object/basics.ts]
[IMPORT: src/index.ts -> src/array/basics.ts]
[IMPORT: src/index.ts -> src/number/prime.ts]
[IMPORT: src/index.ts -> src/string/convert.ts]
[IMPORT: src/index.ts -> src/object/sanitize.ts]
[IMPORT: src/index.ts -> src/object/objectify.ts]
[IMPORT: src/index.ts -> src/dom/query.ts]
[IMPORT: src/index.ts -> src/number/utilities.ts]
[IMPORT: src/number/Currency.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/Currency.d.ts -> src/types/index.d.ts]
[IMPORT: src/number/Currency.ts -> src/number/utilities.ts]
[IMPORT: src/number/Unit.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/Unit.ts -> src/number/constants.ts]
[IMPORT: src/number/basics.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/basics.d.ts -> src/types/index.d.ts]
[IMPORT: src/number/basics.ts -> src/number/helpers.ts]
[IMPORT: src/number/basics.ts -> src/guards/primitives.ts]
[IMPORT: src/number/basics.ts -> src/number/utilities.ts]
[IMPORT: src/number/convert.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/convert.d.ts -> src/types/index.d.ts]
[IMPORT: src/number/convert.ts -> src/number/helpers.ts]
[IMPORT: src/number/convert.ts -> src/number/constants.ts]
[IMPORT: src/number/convert.ts -> src/guards/primitives.ts]
[IMPORT: src/number/convert.ts -> src/guards/specials.ts]
[IMPORT: src/number/convert.ts -> src/number/utilities.ts]
[IMPORT: src/number/fibonacci.d.ts -> src/types/index.d.ts]
[IMPORT: src/number/guards.d.ts -> src/types/index.d.ts]
[IMPORT: src/number/guards.ts -> src/guards/primitives.ts]
[IMPORT: src/number/guards.ts -> src/number/utilities.ts]
[IMPORT: src/number/helpers.ts -> src/number/constants.ts]
[IMPORT: src/number/percent.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/percent.ts -> src/number/basics.ts]
[IMPORT: src/number/percent.ts -> src/number/guards.ts]
[IMPORT: src/number/range.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/range.ts -> src/number/helpers.ts]
[IMPORT: src/number/range.ts -> src/array/basics.ts]
[IMPORT: src/number/range.ts -> src/number/guards.ts]
[IMPORT: src/number/range.ts -> src/number/prime.ts]
[IMPORT: src/number/range.ts -> src/guards/primitives.ts]
[IMPORT: src/number/utilities.d.ts -> src/types/number.d.ts]
[IMPORT: src/number/utilities.d.ts -> src/types/index.d.ts]
[IMPORT: src/number/utilities.ts -> src/number/constants.ts]
[IMPORT: src/number/utilities.ts -> src/guards/primitives.ts]
[IMPORT: src/number/utilities.ts -> src/guards/specials.ts]
[IMPORT: src/object/basics.d.ts -> src/types/object.d.ts]
[IMPORT: src/object/basics.d.ts -> src/types/utils.d.ts]
[IMPORT: src/object/basics.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/object/basics.ts -> src/guards/non-primitives.ts]
[IMPORT: src/object/convert.d.ts -> src/types/object.d.ts]
[IMPORT: src/object/convert.ts -> src/guards/primitives.ts]
[IMPORT: src/object/convert.ts -> src/guards/non-primitives.ts]
[IMPORT: src/object/helpers.ts -> src/guards/non-primitives.ts]
[IMPORT: src/object/helpers.ts -> src/number/utilities.ts]
[IMPORT: src/object/objectify.d.ts -> src/types/object.d.ts]
[IMPORT: src/object/objectify.d.ts -> src/types/index.d.ts]
[IMPORT: src/object/objectify.ts -> src/utils/miscellaneous.ts]
[IMPORT: src/object/objectify.ts -> src/date/guards.ts]
[IMPORT: src/object/objectify.ts -> src/form/guards.ts]
[IMPORT: src/object/objectify.ts -> src/object/sanitize.ts]
[IMPORT: src/object/objectify.ts -> src/guards/non-primitives.ts]
[IMPORT: src/object/sanitize.d.ts -> src/types/object.d.ts]
[IMPORT: src/object/sanitize.d.ts -> src/types/index.d.ts]
[IMPORT: src/object/sanitize.ts -> src/string/basics.ts]
[IMPORT: src/object/sanitize.ts -> src/date/guards.ts]
[IMPORT: src/object/sanitize.ts -> src/guards/primitives.ts]
[IMPORT: src/object/sanitize.ts -> src/form/guards.ts]
[IMPORT: src/object/sanitize.ts -> src/guards/non-primitives.ts]
[IMPORT: src/paginator.d.ts -> src/utils/Paginator.d.ts]
[IMPORT: src/paginator.ts -> src/utils/Paginator.ts]
[IMPORT: src/pluralizer/Pluralizer.d.ts -> src/types/pluralizer.d.ts]
[IMPORT: src/pluralizer/Pluralizer.ts -> src/pluralizer/rules.ts]
[IMPORT: src/pluralizer/Pluralizer.ts -> src/guards/primitives.ts]
[IMPORT: src/pluralizer/Pluralizer.ts -> src/number/utilities.ts]
[IMPORT: src/pluralizer/index.d.ts -> src/pluralizer/Pluralizer.d.ts]
[IMPORT: src/pluralizer/index.ts -> src/pluralizer/Pluralizer.ts]
[IMPORT: src/string/anagram.d.ts -> src/types/string.d.ts]
[IMPORT: src/string/anagram.ts -> src/guards/primitives.ts]
[IMPORT: src/string/anagram.ts -> src/guards/non-primitives.ts]
[IMPORT: src/string/basics.d.ts -> src/types/string.d.ts]
[IMPORT: src/string/basics.ts -> src/guards/primitives.ts]
[IMPORT: src/string/basics.ts -> src/guards/non-primitives.ts]
[IMPORT: src/string/case.d.ts -> src/types/string.d.ts]
[IMPORT: src/string/case.ts -> src/string/constants.ts]
[IMPORT: src/string/case.ts -> src/guards/primitives.ts]
[IMPORT: src/string/convert.d.ts -> src/types/string.d.ts]
[IMPORT: src/string/convert.ts -> src/string/basics.ts]
[IMPORT: src/string/convert.ts -> src/guards/primitives.ts]
[IMPORT: src/string/convert.ts -> src/guards/non-primitives.ts]
[IMPORT: src/string/diff.d.ts -> src/types/string.d.ts]
[IMPORT: src/string/diff.ts -> src/string/helpers.ts]
[IMPORT: src/string/guards.ts -> src/string/convert.ts]
[IMPORT: src/string/helpers.ts -> src/string/utilities.ts]
[IMPORT: src/stylog/Stylog.d.ts -> src/types/stylog.d.ts]
[IMPORT: src/stylog/Stylog.ts -> src/stylog/console.log.ts]
[IMPORT: src/stylog/Stylog.ts -> src/stylog/constants.ts]
[IMPORT: src/stylog/Stylog.ts -> src/stylog/helpers.ts]
[IMPORT: src/stylog/Stylog.ts -> src/stylog/utils.ts]
[IMPORT: src/stylog/Stylog.ts -> src/colors/helpers.ts]
[IMPORT: src/stylog/Stylog.ts -> src/guards/index.ts]
[IMPORT: src/stylog/Stylog.ts -> src/colors/guards.ts]
[IMPORT: src/stylog/Stylog.ts -> src/colors/convert.ts]
[IMPORT: src/stylog/Stylog.ts -> src/colors/css-colors.ts]
[IMPORT: src/stylog/Stylog.ts -> src/guards/primitives.ts]
[IMPORT: src/stylog/Stylog.ts -> src/guards/specials.ts]
[IMPORT: src/stylog/helpers.ts -> src/stylog/constants.ts]
[IMPORT: src/stylog/helpers.ts -> src/guards/primitives.ts]
[IMPORT: src/stylog/helpers.ts -> src/guards/non-primitives.ts]
[IMPORT: src/stylog/index.d.ts -> src/stylog/utils.d.ts]
[IMPORT: src/stylog/index.d.ts -> src/stylog/Stylog.d.ts]
[IMPORT: src/stylog/index.d.ts -> src/colors/guards.d.ts]
[IMPORT: src/stylog/index.ts -> src/stylog/utils.ts]
[IMPORT: src/stylog/index.ts -> src/stylog/Stylog.ts]
[IMPORT: src/stylog/index.ts -> src/colors/guards.ts]
[IMPORT: src/stylog/utils.d.ts -> src/types/colors.d.ts]
[IMPORT: src/stylog/utils.d.ts -> src/types/stylog.d.ts]
[IMPORT: src/stylog/utils.ts -> src/stylog/constants.ts]
[IMPORT: src/stylog/utils.ts -> src/colors/guards.ts]
[IMPORT: src/stylog/utils.ts -> src/colors/convert.ts]
[IMPORT: src/types/array.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/array.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/colors.d.ts -> src/colors/Color.d.ts]
[IMPORT: src/types/colors.d.ts -> src/colors/css-colors.d.ts]
[IMPORT: src/types/colors.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/colors.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/colors.d.ts -> src/types/number.d.ts]
[IMPORT: src/types/colors.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/data.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/length.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/mass.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/temp.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/time.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/volume.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/base.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/area.d.ts]
[IMPORT: src/types/converter.d.ts -> src/converter/constants.d.ts]
[IMPORT: src/types/converter.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/date.d.ts -> src/date/constants.d.ts]
[IMPORT: src/types/date.d.ts -> src/date/timezone.d.ts]
[IMPORT: src/types/date.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/date.d.ts -> src/types/number.d.ts]
[IMPORT: src/types/date.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/form.d.ts -> src/types/array.d.ts]
[IMPORT: src/types/form.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/form.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/form.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/form.d.ts -> src/types/string.d.ts]
[IMPORT: src/types/hash.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/hash.d.ts -> src/types/date.d.ts]
[IMPORT: src/types/hash.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/http-status.d.ts -> src/http-status/constants.d.ts]
[IMPORT: src/types/http-status.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/index.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/index.d.ts -> src/types/date.d.ts]
[IMPORT: src/types/number.d.ts -> src/number/constants.d.ts]
[IMPORT: src/types/number.d.ts -> src/number/Unit.d.ts]
[IMPORT: src/types/number.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/number.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/object.d.ts -> src/object/countries.d.ts]
[IMPORT: src/types/object.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/object.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/pluralizer.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/string.d.ts -> src/string/constants.d.ts]
[IMPORT: src/types/string.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/string.d.ts -> src/types/utils.d.ts]
[IMPORT: src/types/string.d.ts -> src/types/index.d.ts]
[IMPORT: src/types/stylog.d.ts -> src/types/colors.d.ts]
[IMPORT: src/types/stylog.d.ts -> src/stylog/constants.d.ts]
[IMPORT: src/types/stylog.d.ts -> src/stylog/Stylog.d.ts]
[IMPORT: src/types/utils.d.ts -> src/types/object.d.ts]
[IMPORT: src/types/utils.d.ts -> src/types/index.d.ts]
[IMPORT: src/utils/Paginator.d.ts -> src/types/utils.d.ts]
[IMPORT: src/utils/Paginator.d.ts -> src/types/index.d.ts]
[IMPORT: src/utils/miscellaneous.d.ts -> src/types/object.d.ts]
[IMPORT: src/utils/miscellaneous.d.ts -> src/types/utils.d.ts]
[IMPORT: src/utils/miscellaneous.d.ts -> src/types/index.d.ts]
[IMPORT: src/utils/miscellaneous.ts -> src/object/helpers.ts]
[IMPORT: src/utils/miscellaneous.ts -> src/array/sort.ts]
[IMPORT: src/utils/miscellaneous.ts -> src/date/guards.ts]
[IMPORT: src/utils/miscellaneous.ts -> src/guards/primitives.ts]
[IMPORT: src/utils/miscellaneous.ts -> src/guards/non-primitives.ts]
[IMPORT: src/utils/miscellaneous.ts -> src/guards/specials.ts]
[IMPORT: src/utils/xtras.d.ts -> src/types/object.d.ts]
[IMPORT: src/utils/xtras.ts -> src/object/countries.ts]
[IMPORT: src/utils/xtras.ts -> src/guards/primitives.ts]
[IMPORT: src/verbalizer/Verbalizer.ts -> src/verbalizer/rules.ts]
[IMPORT: src/verbalizer/Verbalizer.ts -> src/guards/primitives.ts]
[IMPORT: src/verbalizer/index.d.ts -> src/verbalizer/Verbalizer.d.ts]
[IMPORT: src/verbalizer/index.ts -> src/verbalizer/Verbalizer.ts]
```

### Reverse Dependencies (Imported By)

```
[IMPORTED_BY: src/array/Finder.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/array/Finder.ts <- src/index.ts]
[IMPORTED_BY: src/array/basics.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/array/basics.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/array/basics.ts <- src/number/range.ts]
[IMPORTED_BY: src/array/basics.ts <- src/index.ts]
[IMPORTED_BY: src/array/basics.ts <- src/guards/index.ts]
[IMPORTED_BY: src/array/calc.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/array/calc.ts <- src/index.ts]
[IMPORTED_BY: src/array/sort.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/array/sort.ts <- src/index.ts]
[IMPORTED_BY: src/array/sort.ts <- src/utils/miscellaneous.ts]
[IMPORTED_BY: src/array/transform.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/array/transform.ts <- src/array/calc.ts]
[IMPORTED_BY: src/array/transform.ts <- src/index.ts]
[IMPORTED_BY: src/colors/Color.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/Color.d.ts <- src/types/colors.d.ts]
[IMPORTED_BY: src/colors/Color.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/constants.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/colors/constants.ts <- src/colors/initials.ts]
[IMPORTED_BY: src/colors/constants.ts <- src/constants.ts]
[IMPORTED_BY: src/colors/convert.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/colors/random.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/colors/name.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/stylog/utils.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/colors/convert.ts <- src/colors/helpers.ts]
[IMPORTED_BY: src/colors/css-colors.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/colors/css-colors.d.ts <- src/types/colors.d.ts]
[IMPORTED_BY: src/colors/css-colors.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/colors/css-colors.ts <- src/colors/name.ts]
[IMPORTED_BY: src/colors/css-colors.ts <- src/constants.ts]
[IMPORTED_BY: src/colors/css-colors.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/colors/css-colors.ts <- src/colors/guards.ts]
[IMPORTED_BY: src/colors/guards.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/guards.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/colors/guards.d.ts <- src/stylog/index.d.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/colors/name.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/stylog/utils.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/stylog/index.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/colors/helpers.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/guards/index.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/colors/utils.ts]
[IMPORTED_BY: src/colors/guards.ts <- src/colors/convert.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/random.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/initials.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/name.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/guards.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/utils.ts]
[IMPORTED_BY: src/colors/helpers.ts <- src/colors/convert.ts]
[IMPORTED_BY: src/colors/initials.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/initials.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/name.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/name.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/random.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/random.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/colors/random.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/utils.d.ts <- src/colors/index.d.ts]
[IMPORTED_BY: src/colors/utils.ts <- src/colors/random.ts]
[IMPORTED_BY: src/colors/utils.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/colors/utils.ts <- src/colors/initials.ts]
[IMPORTED_BY: src/colors/utils.ts <- src/colors/name.ts]
[IMPORTED_BY: src/colors/utils.ts <- src/colors/index.ts]
[IMPORTED_BY: src/colors/utils.ts <- src/colors/convert.ts]
[IMPORTED_BY: src/converter/Converter.d.ts <- src/converter/index.d.ts]
[IMPORTED_BY: src/converter/Converter.ts <- src/converter/index.ts]
[IMPORTED_BY: src/converter/area.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/area.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/area.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/data.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/length.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/mass.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/temp.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/time.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/volume.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/base.d.ts <- src/converter/area.d.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/area.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/data.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/length.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/mass.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/temp.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/time.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/volume.ts]
[IMPORTED_BY: src/converter/base.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/constants.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/converter/constants.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/constants.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/base.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/area.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/data.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/length.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/mass.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/temp.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/time.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/volume.ts]
[IMPORTED_BY: src/converter/constants.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/data.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/data.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/data.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/length.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/length.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/length.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/mass.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/mass.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/mass.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/temp.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/temp.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/temp.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/time.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/time.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/time.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/converter/volume.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/converter/volume.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/converter/volume.ts <- src/converter/Converter.ts]
[IMPORTED_BY: src/date/calculation.d.ts <- src/date/index.d.ts]
[IMPORTED_BY: src/date/calculation.ts <- src/date/index.ts]
[IMPORTED_BY: src/date/constants.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/date/constants.d.ts <- src/types/date.d.ts]
[IMPORTED_BY: src/date/constants.ts <- src/constants.ts]
[IMPORTED_BY: src/date/constants.ts <- src/date/calculation.ts]
[IMPORTED_BY: src/date/constants.ts <- src/date/utils.ts]
[IMPORTED_BY: src/date/constants.ts <- src/date/helpers.ts]
[IMPORTED_BY: src/date/constants.ts <- src/date/parse.ts]
[IMPORTED_BY: src/date/greet.d.ts <- src/date/index.d.ts]
[IMPORTED_BY: src/date/greet.ts <- src/date/index.ts]
[IMPORTED_BY: src/date/guards.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/date/guards.ts <- src/date/utils.ts]
[IMPORTED_BY: src/date/guards.ts <- src/date/greet.ts]
[IMPORTED_BY: src/date/guards.ts <- src/form/convert.ts]
[IMPORTED_BY: src/date/guards.ts <- src/utils/miscellaneous.ts]
[IMPORTED_BY: src/date/guards.ts <- src/guards/index.ts]
[IMPORTED_BY: src/date/guards.ts <- src/date/parse.ts]
[IMPORTED_BY: src/date/guards.ts <- src/object/sanitize.ts]
[IMPORTED_BY: src/date/guards.ts <- src/object/objectify.ts]
[IMPORTED_BY: src/date/helpers.ts <- src/date/calculation.ts]
[IMPORTED_BY: src/date/helpers.ts <- src/date/utils.ts]
[IMPORTED_BY: src/date/helpers.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/date/parse.d.ts <- src/date/index.d.ts]
[IMPORTED_BY: src/date/parse.ts <- src/date/index.ts]
[IMPORTED_BY: src/date/parse.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/date/seasons.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/date/seasons.ts <- src/constants.ts]
[IMPORTED_BY: src/date/timezone.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/date/timezone.d.ts <- src/types/date.d.ts]
[IMPORTED_BY: src/date/timezone.ts <- src/constants.ts]
[IMPORTED_BY: src/date/timezone.ts <- src/date/utils.ts]
[IMPORTED_BY: src/date/timezone.ts <- src/date/guards.ts]
[IMPORTED_BY: src/date/utils.d.ts <- src/date/index.d.ts]
[IMPORTED_BY: src/date/utils.ts <- src/date/greet.ts]
[IMPORTED_BY: src/date/utils.ts <- src/date/index.ts]
[IMPORTED_BY: src/dom/query.d.ts <- src/dom/index.d.ts]
[IMPORTED_BY: src/dom/query.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/dom/query.ts <- src/form/transform.ts]
[IMPORTED_BY: src/dom/query.ts <- src/dom/index.ts]
[IMPORTED_BY: src/dom/query.ts <- src/index.ts]
[IMPORTED_BY: src/dom/storage.d.ts <- src/dom/index.d.ts]
[IMPORTED_BY: src/dom/storage.ts <- src/dom/index.ts]
[IMPORTED_BY: src/dom/utils.d.ts <- src/dom/index.d.ts]
[IMPORTED_BY: src/dom/utils.ts <- src/dom/index.ts]
[IMPORTED_BY: src/form/convert.d.ts <- src/dom/index.d.ts]
[IMPORTED_BY: src/form/convert.ts <- src/dom/index.ts]
[IMPORTED_BY: src/form/guards.d.ts <- src/dom/index.d.ts]
[IMPORTED_BY: src/form/guards.ts <- src/form/convert.ts]
[IMPORTED_BY: src/form/guards.ts <- src/dom/index.ts]
[IMPORTED_BY: src/form/guards.ts <- src/object/sanitize.ts]
[IMPORTED_BY: src/form/guards.ts <- src/object/objectify.ts]
[IMPORTED_BY: src/form/transform.d.ts <- src/dom/index.d.ts]
[IMPORTED_BY: src/form/transform.ts <- src/dom/index.ts]
[IMPORTED_BY: src/guards/index.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/guards/index.ts <- src/colors/guards.ts]
[IMPORTED_BY: src/guards/index.ts <- src/form/guards.ts]
[IMPORTED_BY: src/guards/non-primitives.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/colors/name.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/date/calculation.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/date/utils.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/form/convert.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/string/anagram.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/array/transform.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/array/calc.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/array/Finder.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/object/convert.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/stylog/helpers.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/object/helpers.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/array/sort.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/utils/miscellaneous.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/hash/helpers.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/string/basics.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/object/basics.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/array/basics.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/string/convert.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/guards/index.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/date/guards.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/object/sanitize.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/object/objectify.ts]
[IMPORTED_BY: src/guards/non-primitives.ts <- src/guards/specials.ts]
[IMPORTED_BY: src/guards/primitives.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/colors/initials.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/colors/name.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/date/calculation.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/date/utils.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/form/convert.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/form/transform.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/hash/Cipher.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/hash/TextCodec.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/string/anagram.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/number/basics.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/number/convert.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/number/range.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/array/transform.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/array/Finder.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/object/convert.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/utils/xtras.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/pluralizer/Pluralizer.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/stylog/helpers.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/verbalizer/Verbalizer.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/array/sort.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/utils/miscellaneous.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/hash/utils.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/hash/helpers.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/hash/core.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/string/basics.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/string/case.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/number/guards.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/string/convert.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/guards/index.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/colors/utils.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/date/guards.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/date/helpers.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/date/parse.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/form/guards.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/object/sanitize.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/dom/query.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/guards/non-primitives.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/guards/specials.ts]
[IMPORTED_BY: src/guards/primitives.ts <- src/number/utilities.ts]
[IMPORTED_BY: src/guards/specials.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/guards/specials.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/hash/Cipher.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/hash/TextCodec.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/hash/index.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/number/convert.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/utils/miscellaneous.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/hash/utils.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/hash/helpers.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/hash/uuid.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/guards/index.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/date/guards.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/date/parse.ts]
[IMPORTED_BY: src/guards/specials.ts <- src/number/utilities.ts]
[IMPORTED_BY: src/hash/Cipher.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/hash/Cipher.ts <- src/hash/index.ts]
[IMPORTED_BY: src/hash/Signet.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/hash/Signet.ts <- src/hash/index.ts]
[IMPORTED_BY: src/hash/TextCodec.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/hash/TextCodec.ts <- src/hash/index.ts]
[IMPORTED_BY: src/hash/core.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/hash/core.ts <- src/hash/index.ts]
[IMPORTED_BY: src/hash/core.ts <- src/hash/uuid.ts]
[IMPORTED_BY: src/hash/helpers.ts <- src/hash/Cipher.ts]
[IMPORTED_BY: src/hash/helpers.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/hash/helpers.ts <- src/hash/TextCodec.ts]
[IMPORTED_BY: src/hash/helpers.ts <- src/hash/utils.ts]
[IMPORTED_BY: src/hash/helpers.ts <- src/hash/core.ts]
[IMPORTED_BY: src/hash/helpers.ts <- src/hash/uuid.ts]
[IMPORTED_BY: src/hash/utils.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/Cipher.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/TextCodec.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/index.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/helpers.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/core.ts]
[IMPORTED_BY: src/hash/utils.ts <- src/hash/uuid.ts]
[IMPORTED_BY: src/hash/uuid.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/hash/uuid.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/hash/uuid.ts <- src/hash/index.ts]
[IMPORTED_BY: src/hash/uuid.ts <- src/guards/index.ts]
[IMPORTED_BY: src/http-status/HttpStatus.d.ts <- src/http-status/index.d.ts]
[IMPORTED_BY: src/http-status/HttpStatus.ts <- src/http-status/index.ts]
[IMPORTED_BY: src/http-status/constants.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/http-status/constants.d.ts <- src/types/http-status.d.ts]
[IMPORTED_BY: src/http-status/constants.ts <- src/constants.ts]
[IMPORTED_BY: src/http-status/constants.ts <- src/http-status/HttpStatus.ts]
[IMPORTED_BY: src/number/Currency.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/Currency.ts <- src/index.ts]
[IMPORTED_BY: src/number/Unit.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/Unit.d.ts <- src/types/number.d.ts]
[IMPORTED_BY: src/number/Unit.ts <- src/index.ts]
[IMPORTED_BY: src/number/basics.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/basics.ts <- src/number/percent.ts]
[IMPORTED_BY: src/number/basics.ts <- src/array/calc.ts]
[IMPORTED_BY: src/number/basics.ts <- src/index.ts]
[IMPORTED_BY: src/number/constants.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/number/constants.d.ts <- src/types/number.d.ts]
[IMPORTED_BY: src/number/constants.ts <- src/constants.ts]
[IMPORTED_BY: src/number/constants.ts <- src/number/helpers.ts]
[IMPORTED_BY: src/number/constants.ts <- src/number/Unit.ts]
[IMPORTED_BY: src/number/constants.ts <- src/number/convert.ts]
[IMPORTED_BY: src/number/constants.ts <- src/number/utilities.ts]
[IMPORTED_BY: src/number/convert.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/convert.ts <- src/index.ts]
[IMPORTED_BY: src/number/fibonacci.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/fibonacci.ts <- src/index.ts]
[IMPORTED_BY: src/number/guards.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/number/guards.ts <- src/number/percent.ts]
[IMPORTED_BY: src/number/guards.ts <- src/number/range.ts]
[IMPORTED_BY: src/number/guards.ts <- src/guards/index.ts]
[IMPORTED_BY: src/number/helpers.ts <- src/number/basics.ts]
[IMPORTED_BY: src/number/helpers.ts <- src/number/convert.ts]
[IMPORTED_BY: src/number/helpers.ts <- src/number/range.ts]
[IMPORTED_BY: src/number/percent.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/percent.ts <- src/index.ts]
[IMPORTED_BY: src/number/prime.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/number/prime.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/prime.ts <- src/number/range.ts]
[IMPORTED_BY: src/number/prime.ts <- src/index.ts]
[IMPORTED_BY: src/number/prime.ts <- src/guards/index.ts]
[IMPORTED_BY: src/number/range.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/range.ts <- src/index.ts]
[IMPORTED_BY: src/number/utilities.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/colors/Color.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/colors/name.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/converter/base.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/converter/temp.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/date/calculation.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/date/utils.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/number/basics.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/number/Currency.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/number/convert.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/index.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/pluralizer/Pluralizer.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/object/helpers.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/number/guards.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/date/guards.ts]
[IMPORTED_BY: src/number/utilities.ts <- src/date/helpers.ts]
[IMPORTED_BY: src/object/basics.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/object/basics.ts <- src/index.ts]
[IMPORTED_BY: src/object/basics.ts <- src/array/basics.ts]
[IMPORTED_BY: src/object/convert.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/object/convert.ts <- src/index.ts]
[IMPORTED_BY: src/object/countries.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/object/countries.d.ts <- src/types/object.d.ts]
[IMPORTED_BY: src/object/countries.ts <- src/constants.ts]
[IMPORTED_BY: src/object/countries.ts <- src/utils/xtras.ts]
[IMPORTED_BY: src/object/helpers.ts <- src/array/transform.ts]
[IMPORTED_BY: src/object/helpers.ts <- src/array/calc.ts]
[IMPORTED_BY: src/object/helpers.ts <- src/array/sort.ts]
[IMPORTED_BY: src/object/helpers.ts <- src/utils/miscellaneous.ts]
[IMPORTED_BY: src/object/objectify.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/object/objectify.ts <- src/index.ts]
[IMPORTED_BY: src/object/objectify.ts <- src/dom/query.ts]
[IMPORTED_BY: src/object/sanitize.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/object/sanitize.ts <- src/form/transform.ts]
[IMPORTED_BY: src/object/sanitize.ts <- src/index.ts]
[IMPORTED_BY: src/object/sanitize.ts <- src/object/objectify.ts]
[IMPORTED_BY: src/object/sanitize.ts <- src/dom/query.ts]
[IMPORTED_BY: src/pluralizer/Pluralizer.d.ts <- src/pluralizer/index.d.ts]
[IMPORTED_BY: src/pluralizer/Pluralizer.ts <- src/pluralizer/index.ts]
[IMPORTED_BY: src/pluralizer/rules.ts <- src/pluralizer/Pluralizer.ts]
[IMPORTED_BY: src/string/anagram.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/string/anagram.ts <- src/index.ts]
[IMPORTED_BY: src/string/basics.d.ts <- src/hash/index.d.ts]
[IMPORTED_BY: src/string/basics.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/string/basics.ts <- src/form/convert.ts]
[IMPORTED_BY: src/string/basics.ts <- src/hash/index.ts]
[IMPORTED_BY: src/string/basics.ts <- src/index.ts]
[IMPORTED_BY: src/string/basics.ts <- src/string/convert.ts]
[IMPORTED_BY: src/string/basics.ts <- src/object/sanitize.ts]
[IMPORTED_BY: src/string/case.d.ts <- src/change-case.d.ts]
[IMPORTED_BY: src/string/case.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/string/case.ts <- src/change-case.ts]
[IMPORTED_BY: src/string/case.ts <- src/index.ts]
[IMPORTED_BY: src/string/constants.d.ts <- src/constants.d.ts]
[IMPORTED_BY: src/string/constants.d.ts <- src/types/string.d.ts]
[IMPORTED_BY: src/string/constants.ts <- src/constants.ts]
[IMPORTED_BY: src/string/constants.ts <- src/string/case.ts]
[IMPORTED_BY: src/string/convert.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/string/convert.ts <- src/index.ts]
[IMPORTED_BY: src/string/convert.ts <- src/string/guards.ts]
[IMPORTED_BY: src/string/diff.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/string/diff.ts <- src/index.ts]
[IMPORTED_BY: src/string/guards.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/string/guards.ts <- src/guards/index.ts]
[IMPORTED_BY: src/string/helpers.ts <- src/string/diff.ts]
[IMPORTED_BY: src/string/utilities.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/string/utilities.ts <- src/string/helpers.ts]
[IMPORTED_BY: src/string/utilities.ts <- src/index.ts]
[IMPORTED_BY: src/stylog/Stylog.d.ts <- src/stylog/index.d.ts]
[IMPORTED_BY: src/stylog/Stylog.d.ts <- src/types/stylog.d.ts]
[IMPORTED_BY: src/stylog/Stylog.ts <- src/stylog/index.ts]
[IMPORTED_BY: src/stylog/console.log.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/stylog/constants.d.ts <- src/types/stylog.d.ts]
[IMPORTED_BY: src/stylog/constants.ts <- src/stylog/helpers.ts]
[IMPORTED_BY: src/stylog/constants.ts <- src/stylog/utils.ts]
[IMPORTED_BY: src/stylog/constants.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/stylog/helpers.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/stylog/utils.d.ts <- src/stylog/index.d.ts]
[IMPORTED_BY: src/stylog/utils.ts <- src/stylog/Stylog.ts]
[IMPORTED_BY: src/stylog/utils.ts <- src/stylog/index.ts]
[IMPORTED_BY: src/types/array.d.ts <- src/array/Finder.d.ts]
[IMPORTED_BY: src/types/array.d.ts <- src/array/sort.d.ts]
[IMPORTED_BY: src/types/array.d.ts <- src/array/transform.d.ts]
[IMPORTED_BY: src/types/array.d.ts <- src/types/form.d.ts]
[IMPORTED_BY: src/types/array.d.ts <- src/array/basics.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/convert.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/initials.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/name.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/random.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/utils.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/stylog/utils.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/Color.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/types/stylog.d.ts]
[IMPORTED_BY: src/types/colors.d.ts <- src/colors/guards.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/data.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/length.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/mass.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/temp.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/time.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/volume.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/base.d.ts]
[IMPORTED_BY: src/types/converter.d.ts <- src/converter/area.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/date/calculation.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/date/greet.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/date/parse.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/date/utils.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/date/guards.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/types/hash.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/date/constants.d.ts]
[IMPORTED_BY: src/types/date.d.ts <- src/types/index.d.ts]
[IMPORTED_BY: src/types/form.d.ts <- src/form/convert.d.ts]
[IMPORTED_BY: src/types/form.d.ts <- src/form/guards.d.ts]
[IMPORTED_BY: src/types/form.d.ts <- src/form/transform.d.ts]
[IMPORTED_BY: src/types/hash.d.ts <- src/hash/Signet.d.ts]
[IMPORTED_BY: src/types/hash.d.ts <- src/guards/specials.d.ts]
[IMPORTED_BY: src/types/hash.d.ts <- src/hash/uuid.d.ts]
[IMPORTED_BY: src/types/http-status.d.ts <- src/http-status/HttpStatus.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/colors/name.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/Converter.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/date/calculation.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/date/parse.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/date/utils.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/dom/storage.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/date/guards.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/guards/non-primitives.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/guards/primitives.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/number/guards.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/hash/Signet.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/hash/utils.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/http-status/HttpStatus.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/number/basics.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/number/Currency.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/number/fibonacci.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/number/convert.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/number/utilities.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/array/calc.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/array/Finder.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/array/sort.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/array/transform.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/object/objectify.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/object/sanitize.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/utils/Paginator.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/colors.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/data.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/length.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/mass.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/temp.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/time.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/volume.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/base.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/converter/area.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/array.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/form.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/hash.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/object.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/utils.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/number.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/date.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/array/basics.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/utils/miscellaneous.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/pluralizer.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/types/string.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/guards/specials.d.ts]
[IMPORTED_BY: src/types/index.d.ts <- src/hash/uuid.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/colors/initials.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/colors/name.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/colors/utils.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/basics.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/Currency.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/percent.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/convert.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/utilities.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/range.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/types/colors.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/colors/Color.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/number/Unit.d.ts]
[IMPORTED_BY: src/types/number.d.ts <- src/types/date.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/colors/name.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/form/convert.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/guards/non-primitives.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/hash/Signet.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/array/calc.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/array/Finder.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/array/sort.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/array/transform.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/object/basics.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/object/objectify.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/object/sanitize.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/object/convert.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/utils/xtras.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/colors.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/data.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/length.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/mass.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/temp.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/time.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/volume.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/converter/area.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/array.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/form.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/hash.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/utils.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/index.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/array/basics.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/utils/miscellaneous.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/dom/query.d.ts]
[IMPORTED_BY: src/types/object.d.ts <- src/types/string.d.ts]
[IMPORTED_BY: src/types/pluralizer.d.ts <- src/pluralizer/Pluralizer.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/string/anagram.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/string/convert.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/string/diff.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/string/basics.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/string/case.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/types/form.d.ts]
[IMPORTED_BY: src/types/string.d.ts <- src/dom/query.d.ts]
[IMPORTED_BY: src/types/stylog.d.ts <- src/stylog/utils.d.ts]
[IMPORTED_BY: src/types/stylog.d.ts <- src/stylog/Stylog.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/guards/non-primitives.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/object/basics.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/utils/Paginator.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/colors.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/converter.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/form.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/http-status.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/object.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/number.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/date.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/utils/miscellaneous.d.ts]
[IMPORTED_BY: src/types/utils.d.ts <- src/types/string.d.ts]
[IMPORTED_BY: src/utils/Paginator.d.ts <- src/paginator.d.ts]
[IMPORTED_BY: src/utils/Paginator.ts <- src/paginator.ts]
[IMPORTED_BY: src/utils/miscellaneous.d.ts <- src/guards/index.d.ts]
[IMPORTED_BY: src/utils/miscellaneous.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/hash/Signet.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/array/transform.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/index.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/object/basics.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/guards/index.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/object/objectify.ts]
[IMPORTED_BY: src/utils/miscellaneous.ts <- src/dom/query.ts]
[IMPORTED_BY: src/utils/xtras.d.ts <- src/index.d.ts]
[IMPORTED_BY: src/utils/xtras.ts <- src/index.ts]
[IMPORTED_BY: src/verbalizer/Verbalizer.d.ts <- src/verbalizer/index.d.ts]
[IMPORTED_BY: src/verbalizer/Verbalizer.ts <- src/verbalizer/index.ts]
[IMPORTED_BY: src/verbalizer/rules.ts <- src/verbalizer/Verbalizer.ts]
```

### Entry Points

```
[ENTRY: src/change-case.d.ts -> change-case.d.mts (1037 bytes)]
[ENTRY: src/change-case.ts -> change-case.mjs (1038 bytes)]
[ENTRY: src/colors/index.d.ts -> colors/index.d.mts (18082 bytes)]
[ENTRY: src/colors/index.ts -> colors/index.mjs (40312 bytes)]
[ENTRY: src/constants.d.ts -> constants.d.mts (4929 bytes)]
[ENTRY: src/constants.ts -> constants.mjs (7265 bytes)]
[ENTRY: src/converter/index.d.ts -> converter/index.d.mts (1409 bytes)]
[ENTRY: src/converter/index.ts -> converter/index.mjs (31739 bytes)]
[ENTRY: src/date/index.d.ts -> date/index.d.mts (12871 bytes)]
[ENTRY: src/date/index.ts -> date/index.mjs (17202 bytes)]
[ENTRY: src/dom/index.d.ts -> dom/index.d.mts (8648 bytes)]
[ENTRY: src/dom/index.ts -> dom/index.mjs (16361 bytes)]
[ENTRY: src/guards/index.d.ts -> guards/index.d.mts (17464 bytes)]
[ENTRY: src/guards/index.ts -> guards/index.mjs (3660 bytes)]
[ENTRY: src/hash/index.d.ts -> hash/index.d.mts (44518 bytes)]
[ENTRY: src/hash/index.ts -> hash/index.mjs (30851 bytes)]
[ENTRY: src/http-status/index.d.ts -> http-status/index.d.mts (5324 bytes)]
[ENTRY: src/http-status/index.ts -> http-status/index.mjs (5567 bytes)]
[ENTRY: src/index.d.ts -> index.d.mts (68446 bytes)]
[ENTRY: src/index.ts -> index.mjs (86178 bytes)]
[ENTRY: src/paginator.d.ts -> paginator.d.mts (5335 bytes)]
[ENTRY: src/paginator.ts -> paginator.mjs (7901 bytes)]
[ENTRY: src/pluralizer/index.d.ts -> pluralizer/index.d.mts (6580 bytes)]
[ENTRY: src/pluralizer/index.ts -> pluralizer/index.mjs (18333 bytes)]
[ENTRY: src/stylog/index.d.ts -> stylog/index.d.mts (2322 bytes)]
[ENTRY: src/stylog/index.ts -> stylog/index.mjs (23192 bytes)]
[ENTRY: src/types/array.d.ts -> types/array.d.mts (971 bytes)]
[ENTRY: src/types/array.ts -> types/array.mjs (621 bytes)]
[ENTRY: src/types/colors.d.ts -> types/colors.d.mts (1579 bytes)]
[ENTRY: src/types/colors.ts -> types/colors.mjs (621 bytes)]
[ENTRY: src/types/converter.d.ts -> types/converter.d.mts (1052 bytes)]
[ENTRY: src/types/converter.ts -> types/converter.mjs (621 bytes)]
[ENTRY: src/types/date.d.ts -> types/date.d.mts (2707 bytes)]
[ENTRY: src/types/date.ts -> types/date.mjs (621 bytes)]
[ENTRY: src/types/form.d.ts -> types/form.d.mts (856 bytes)]
[ENTRY: src/types/form.ts -> types/form.mjs (621 bytes)]
[ENTRY: src/types/hash.d.ts -> types/hash.d.mts (1246 bytes)]
[ENTRY: src/types/hash.ts -> types/hash.mjs (621 bytes)]
[ENTRY: src/types/http-status.d.ts -> types/http-status.d.mts (971 bytes)]
[ENTRY: src/types/http-status.ts -> types/http-status.mjs (621 bytes)]
[ENTRY: src/types/index.d.ts -> types/index.d.mts (1527 bytes)]
[ENTRY: src/types/index.ts -> types/index.mjs (621 bytes)]
[ENTRY: src/types/number.d.ts -> types/number.d.mts (1734 bytes)]
[ENTRY: src/types/number.ts -> types/number.mjs (621 bytes)]
[ENTRY: src/types/object.d.ts -> types/object.d.mts (1865 bytes)]
[ENTRY: src/types/object.ts -> types/object.mjs (621 bytes)]
[ENTRY: src/types/pluralizer.d.ts -> types/pluralizer.d.mts (758 bytes)]
[ENTRY: src/types/pluralizer.ts -> types/pluralizer.mjs (621 bytes)]
[ENTRY: src/types/string.d.ts -> types/string.d.mts (2250 bytes)]
[ENTRY: src/types/string.ts -> types/string.mjs (621 bytes)]
[ENTRY: src/types/stylog.d.ts -> types/stylog.d.mts (846 bytes)]
[ENTRY: src/types/stylog.ts -> types/stylog.mjs (621 bytes)]
[ENTRY: src/types/utils.d.ts -> types/utils.d.mts (2489 bytes)]
[ENTRY: src/types/utils.ts -> types/utils.mjs (621 bytes)]
[ENTRY: src/types/verbalizer.d.ts -> types/verbalizer.d.mts (947 bytes)]
[ENTRY: src/types/verbalizer.ts -> types/verbalizer.mjs (621 bytes)]
[ENTRY: src/verbalizer/index.d.ts -> verbalizer/index.d.mts (5360 bytes)]
[ENTRY: src/verbalizer/index.ts -> verbalizer/index.mjs (15400 bytes)]
```

### Chunks

```
[CHUNK: Color-7f6462ab.d.mts (33102 bytes)]
[CHUNK: Stylog-34d3e1c2.d.mts (21176 bytes)]
[CHUNK: area-860b251b.d.mts (21366 bytes)]
[CHUNK: array-31811fb8.d.mts (6304 bytes)]
[CHUNK: basics-1041fc1c.mjs (66759 bytes)]
[CHUNK: basics-c17e7488.d.mts (4032 bytes)]
[CHUNK: case-3606d821.d.mts (16924 bytes)]
[CHUNK: case-6fffe93e.mjs (21517 bytes)]
[CHUNK: constants-1403b51d.d.mts (2200 bytes)]
[CHUNK: constants-205046f1.mjs (47711 bytes)]
[CHUNK: constants-2affa34f.d.mts (1993 bytes)]
[CHUNK: constants-67b322a6.mjs (1988 bytes)]
[CHUNK: constants-bd3e981f.mjs (1362 bytes)]
[CHUNK: constants-c0d25955.mjs (9109 bytes)]
[CHUNK: constants-d429fa7d.mjs (2378 bytes)]
[CHUNK: constants-fc751e71.d.mts (52589 bytes)]
[CHUNK: constants-fda70b85.mjs (4586 bytes)]
[CHUNK: convert-c86ef0fa.mjs (48233 bytes)]
[CHUNK: countries-7cac5376.mjs (25135 bytes)]
[CHUNK: css-colors-3ec627a6.mjs (4375 bytes)]
[CHUNK: css-colors-7c8f8140.d.mts (5887 bytes)]
[CHUNK: form-58aa6a70.d.mts (5139 bytes)]
[CHUNK: guards-3573102b.mjs (5210 bytes)]
[CHUNK: guards-5b086e7c.d.mts (2160 bytes)]
[CHUNK: hash-2b2d4c6d.d.mts (6273 bytes)]
[CHUNK: http-status-0a4380ff.d.mts (3526 bytes)]
[CHUNK: index-635a11c1.d.mts (297037 bytes)]
[CHUNK: miscellaneous-d4fa91fb.d.mts (12404 bytes)]
[CHUNK: parse-ade3c0ce.mjs (6233 bytes)]
[CHUNK: pluralizer-8511e73d.d.mts (1421 bytes)]
[CHUNK: primitives-73976ecd.mjs (4276 bytes)]
[CHUNK: query-54b76748.d.mts (3668 bytes)]
[CHUNK: query-c731f895.mjs (21908 bytes)]
[CHUNK: string-aafbf397.d.mts (23547 bytes)]
[CHUNK: timezone-098c6d33.mjs (110485 bytes)]
[CHUNK: utilities-1f1f1e02.mjs (15034 bytes)]
[CHUNK: uuid-a3117c35.d.mts (9282 bytes)]
```
