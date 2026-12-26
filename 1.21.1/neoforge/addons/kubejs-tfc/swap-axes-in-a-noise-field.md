---
title: "Swap axes in a noise field"
topic_id: addon.kubejs-tfc.swap-axes-in-a-noise-field
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.swap-axes-in-a-noise-field.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_swap-axes-in-a-noise-field.js`. Restart Minecraft.

## Syntax

`field.transpose().noise(x, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `1` | X coordinate. |
| `z` | `2` | Z coordinate. |

`transpose()` swaps X and Z. `noise(x, z)` samples the resulting field. The three-dimensional variants are `transposeXY()`, `transposeXZ()` and `transposeYZ()`.

## Example

```javascript
// Compare a field with its axes swapped.
ServerEvents.loaded(event => {
	// Weight the X coordinate ten times as heavily as Z.
	const field = TFC.noise.customNoise2D((x, z) => 10 * x + z)
	// Sample at X 1 and Z 2 after swapping the axes.
	console.info('Transposed: ' + field.transpose().noise(1, 2))
})
```

## What it does

At (1, 2) the original formula gives 12. The transposed field returned 21. At (1, 2, 3) the field 100x + 10y + z returned 213, 321 and 132 respectively after the three swaps.
