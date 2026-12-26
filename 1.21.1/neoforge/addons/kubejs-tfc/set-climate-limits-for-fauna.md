---
title: "Set climate limits for fauna"
topic_id: addon.kubejs-tfc.set-climate-limits-for-fauna
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-climate-limits-for-fauna.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-climate-limits-for-fauna.js`. Restart Minecraft.

## Syntax

`event.fauna(callback, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `builder => { … }` | Configures the animal’s spawning conditions. |
| `id` | `'kubejs:sample_fauna'` | Identifies the entry. |

`builder.temperature(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `min` | `4` | Lower bound of the range. |
| `max` | `26` | Upper bound of the range. |

`fauna(callback, id)` writes a named spawning definition. `temperature(min, max)` limits the temperature range.

## Example

```javascript
// Define a set of spawning conditions for TFC fauna.
TFCEvents.data(event => {
	// Pass a configuration callback and the new fauna ID.
	event.fauna(builder => {
		// Set the minimum and maximum temperature.
		builder.temperature(4, 26)
		builder.minGroundwater(80)
		builder.maxElevation(130)
		builder.maxBrightness(8)
	}, 'kubejs:sample_fauna')
})
```

## What it does

The generated definition stored both temperature bounds, minimum groundwater, maximum elevation and maximum brightness. No entity was assigned to the new ID.
