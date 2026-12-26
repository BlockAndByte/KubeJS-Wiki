---
title: "Set the climate for the sweet bush"
topic_id: addon.kubejs-tfc.set-the-climate-for-the-sweet-bush
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-the-climate-for-the-sweet-bush.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-the-climate-for-the-sweet-bush.js`. Restart Minecraft.

## Syntax

`event.climateRange(limits, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `limits` | <details class="argument-value"><summary>View object</summary><code>{&#10;  minHydration: 20,&#10;  maxHydration: 80,&#10;  hydrationWiggleRange: 0,&#10;  minTemperature: 5,&#10;  maxTemperature: 30,&#10;  temperatureWiggleRange: 0&#10;}</code></details> | Hydration and temperature bounds and their tolerances. |
| `id` | `'kubejs:sweet_bush'` | Must match the registered crop or bush. |

Pair this range with the [sweet berry bush](choose-a-berry-bush-product.md). Use the bush ID for the range.

## Example

```javascript
// Give the bush a climate range under the same ID.
TFCEvents.data(event => {
	// Supply hydration and temperature limits followed by the bush ID.
	event.climateRange({
		minHydration: 20,
		maxHydration: 80,
		hydrationWiggleRange: 0,
		minTemperature: 5,
		maxTemperature: 30,
		temperatureWiggleRange: 0
	}, 'kubejs:sweet_bush')
})
```

## What it does

The bush loaded with this range and returned sweet berries in the product lookup.
