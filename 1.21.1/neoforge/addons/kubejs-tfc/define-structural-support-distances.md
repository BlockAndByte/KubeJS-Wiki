---
title: "Define structural support distances"
topic_id: addon.kubejs-tfc.define-structural-support-distances
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.define-structural-support-distances.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_define-structural-support-distances.js`. Restart Minecraft.

## Syntax

`event.support(definition, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `definition` | `{ ingredient: 'minecraft:oak_log', up: 2, down: 3, horizontal: 4 }` | Distances and other settings used to calculate support. |
| `id` | `'kubejs:sample_support'` | Identifies the entry. |

`support(definition, id)` sets an upward, downward and horizontal range for the specified block.

## Example

```javascript
// Define how far an oak log supports adjacent blocks.
TFCEvents.data(event => {
	// Supply the block and its support distances, followed by the definition ID.
	event.support({
		ingredient: 'minecraft:oak_log',
		up: 2,
		down: 3,
		horizontal: 4
	}, 'kubejs:sample_support')
})
```

## What it does

The generated entry for oak logs stored distances of two up, three down and four horizontally. A structural collapse was not simulated.
