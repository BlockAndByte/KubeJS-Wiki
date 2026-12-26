---
title: "Sample a layered area"
topic_id: addon.kubejs-tfc.sample-a-layered-area
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.sample-a-layered-area.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_sample-a-layered-area.js`. Restart Minecraft.

## Syntax

`TFC.worldgen.layeredArea(source, seed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `source` | `(context, x, z) => { … }` | Handles the source callback. |
| `seed` | `23` | Initial seed for the random sequence. |

`field.getAt(x, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `9` | X coordinate. |
| `z` | `4` | Z coordinate. |

`layeredArea(source, seed)` creates an integer field. `getAt(x, z)` reads one value.

## Example

```javascript
// Sample a field without generating terrain.
ServerEvents.loaded(event => {
	// Supply the coordinate function and seed. The function receives the context, X and Z.
	const field = TFC.worldgen.layeredArea((context, x, z) => x - z, 23)
	// Read X 9 and Z 4.
	console.info('Field value: ' + field.getAt(9, 4))
})
```

## What it does

The field returned 5 at (9, 4) and −6 at (−4, 2). Configure transforms before reading the field. Tripling the value before the first read returned 15. Applying the transform after sampling left that sample at 5. Merging it with a constant seven by addition returned 12.
