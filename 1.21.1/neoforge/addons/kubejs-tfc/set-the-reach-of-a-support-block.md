---
title: "Set the reach of a support block"
topic_id: addon.kubejs-tfc.set-the-reach-of-a-support-block
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-the-reach-of-a-support-block.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-the-reach-of-a-support-block.js`. Restart Minecraft.

## Syntax

`event.support(definition, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `definition` | `{ ingredient: 'minecraft:oak_log', up: 2, down: 1, horizontal: 4 }` | Distances and other settings used to calculate support. |
| `id` | `'kubejs:sample_support'` | Identifies the entry. |

`support(definition, id)` takes a block ingredient and three distances in a single object. The ID is optional.

## Example

```javascript
// Define a support range for oak logs.
TFCEvents.data(event => {
	// Set the supporting block and its reach in blocks, then name the data entry.
	event.support({
		ingredient: 'minecraft:oak_log',
		up: 2,
		down: 1,
		horizontal: 4
	}, 'kubejs:sample_support')
})
```

## What it does

The loaded support entry specified two blocks above the log, one below and four horizontally. This checks the data without triggering a collapse.
