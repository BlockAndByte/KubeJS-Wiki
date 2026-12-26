---
title: "Sample a seeded noise field"
topic_id: addon.kubejs-tfc.sample-a-seeded-noise-field
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.sample-a-seeded-noise-field.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_sample-a-seeded-noise-field.js`. Restart Minecraft.

## Syntax

`TFC.noise.openSimplex2D(seed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `seed` | `12345` | Initial seed for the random sequence. |

`TFC.noise.openSimplex2D(seed).noise(x, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `seed` | `12345` | Initial seed for the random sequence. |
| `x` | `1.25` | X coordinate. |
| `z` | `4.25` | Z coordinate. |

`field.noise(x, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `1.25` | X coordinate. |
| `z` | `4.25` | Z coordinate. |

`openSimplex2D(seed)` creates a field. `noise(x, z)` samples it at the specified coordinates.

## Example

```javascript
// Sample the same field twice after login.
PlayerEvents.loggedIn(event => {
	// Choose a seed for the two-dimensional field.
	const field = TFC.noise.openSimplex2D(12345)
	// Sample the field at X 1.25 and Z 4.25.
	const value = field.noise(1.25, 4.25)
	// Compare the sample with a new field at the same X and Z.
	const repeat = TFC.noise.openSimplex2D(12345).noise(1.25, 4.25)
	console.info('Same sample: ' + (value == repeat))
})
```

## What it does

Two fields with the same seed returned the same value at the same coordinates.
