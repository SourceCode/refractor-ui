# Text & Form-Field Alignment Audit (`v1.62.1`)

**Scope:** All **458 components** across **71 categories** in `packages/core/src/*/*.tsx`, including all 23 form-field primitives (`TextInput`, `TextArea`, `SearchWithSuggestions`, `DropdownSelect`, `MultiSelectCombobox`, `CreatableCombobox`, `CascadingSelect`, `CurrencyInput`, `DurationInput`, `OtpCodeInput`, `PaymentCardInput`, `PasswordStrengthMeter`, `PromoCouponInput`, `ScrubbableNumberField`, `SecretKeyField`, `DateTimePicker`, `DateRangePicker`, `CombinedDateTimePicker`, `TimezoneSelector`, `InlineEditableField`, `EditablePathBar`, `DirectoryFilterBar`, `CommandInputBar`).

## Audit Checks Performed

1. **Raw Unicode Dismiss Glyphs (`×`, `✕`, `✖`)** — Font-metric baselines shift raw characters below vertical center inside circular or pill dismiss buttons.
2. **Chip / Tag Pill Text-to-Icon Baseline Parity** — Chip containers and label spans must use `leading-none` paired with `inline-flex items-center justify-center p-0 shrink-0` buttons and `block shrink-0 prism-contain-box` vector icons.
3. **Dismiss / Clear / Toggle Icon Button Centering** — Inline icon buttons (`<X />`, `<Eye />`, `<EyeOff />`) inside fields, toasts, and file lists must center via `inline-flex items-center justify-center shrink-0` instead of relying on inline text baselines.
4. **Flex Text Input Overflow Safety (`min-w-0`)** — Inputs participating in horizontal flex containers must set `min-w-0` so long values or narrow viewports never clip sibling icons or action buttons.
5. **Horizontal Flex Label Alignment** — Non-column `<label className="flex ...">` elements must declare explicit cross-axis alignment (`items-center|start|end|baseline|stretch`).
6. **Table Header Text Alignment** — Verified `<th>` alignment across data grids and diff tables (`AdvancedDataGrid` already uses `text-left`; `InlineDiffReviewer` uses `sr-only` for screen-reader headers).

## Confirmed Defects & Remediations (10 Components)

| Component | File | Defect Found | Fix Applied |
| :--- | :--- | :--- | :--- |
| `CascadingSelect` | `packages/core/src/CascadingSelect/CascadingSelect.tsx` | Clear button rendered raw Unicode `×` glyph | Replaced with centered `lucide-react` `<X />` (`block shrink-0 prism-contain-box`, `strokeWidth={2.5}`) and `p-0 shrink-0` on button |
| `FacetedFilterBar` | `packages/core/src/FacetedFilterBar/FacetedFilterBar.tsx` | Active filter chip lacked `leading-none`; remove button lacked centered flex box | Added `leading-none` to chip and label span, `w-4 h-4 p-0 inline-flex items-center justify-center shrink-0` on button, and `block shrink-0 prism-contain-box` + `strokeWidth={2.5}` on `<X />` |
| `FileDropzone` | `packages/core/src/FileDropzone/FileDropzone.tsx` | Remove file button lacked `inline-flex items-center justify-center shrink-0` | Added flex centering + `shrink-0` on button and `block shrink-0 prism-contain-box` on `<X />` |
| `MetricTagQueryBuilder` | `packages/core/src/MetricTagQueryBuilder/MetricTagQueryBuilder.tsx` | Tag pill lacked `leading-none`; remove button lacked centered flex box | Wrapped label in `<span className="leading-none">`, added `leading-none` on pill, centered `w-4 h-4 p-0` button + `<X />` |
| `StickyNoteBulkCreator` | `packages/core/src/StickyNoteBulkCreator/StickyNoteBulkCreator.tsx` | Tag pill lacked `leading-none`; remove button lacked centered flex box | Wrapped label in `<span className="leading-none">`, added `leading-none` on pill, centered `w-3.5 h-3.5 p-0` button + `<Tag />`/`<X />` |
| `ToastSnackbar` | `packages/core/src/ToastSnackbar/ToastSnackbar.tsx` | Dismiss button lacked `inline-flex items-center justify-center shrink-0` | Added flex centering + `shrink-0` on button and `block shrink-0 prism-contain-box` on `<X />` |
| `TagChip` | `packages/core/src/TagChip/TagChip.tsx` | Pill/label lacked `leading-none`; dismiss icon lacked `block shrink-0 prism-contain-box` | Added `leading-none` to pill and label/select button, `p-0 shrink-0` to dismiss button, `block shrink-0 prism-contain-box` + `strokeWidth={2.5}` on `<X />` |
| `MultiplayerCursorChat` | `packages/core/src/MultiplayerCursorChat/MultiplayerCursorChat.tsx` | `flex-1` chat `<input>` lacked `min-w-0` | Added `min-w-0` alongside `flex-1` |
| `TextInput` | `packages/core/src/TextInput/TextInput.tsx` | `<input>` lacked `min-w-0`; leading icon wrapper and password toggle button lacked flex centering | Added `min-w-0` to `<input>`, `inline-flex items-center justify-center shrink-0` to leading icon span & password toggle button, and `block shrink-0 prism-contain-box` to `<Eye />`/`<EyeOff />` |
| `SearchWithSuggestions` | `packages/core/src/SearchWithSuggestions/SearchWithSuggestions.tsx` | `<input>` lacked `min-w-0`; clear button lacked flex centering | Added `min-w-0` to `<input>`, `inline-flex items-center justify-center shrink-0` to clear button, and `block shrink-0 prism-contain-box` to `<X />` |

## Regression Protection

Added automated source-audit guardrails in `packages/core/src/__tests__/alignment.audit.test.tsx` covering all 458 components so raw Unicode dismiss glyphs, uncentered dismiss buttons, unguarded `flex-1` inputs, and unaligned flex labels fail CI immediately.
