---
title: "Set the climate for the garden crop"
topic_id: addon.kubejs-tfc.set-the-climate-for-the-garden-crop
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-the-climate-for-the-garden-crop.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-the-climate-for-the-garden-crop.js`. Restart Minecraft.

## Syntax

`event.climateRange(limits, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `limits` | <details class="argument-value"><summary>View object</summary><code>{&#10;  minHydration: 20,&#10;  maxHydration: 80,&#10;  hydrationWiggleRange: 0,&#10;  minTemperature: 5,&#10;  maxTemperature: 30,&#10;  temperatureWiggleRange: 0&#10;}</code></details> | Hydration and temperature bounds and their tolerances. |
| `id` | `'kubejs:garden_crop'` | Must match the registered crop or bush. |

Use this alongside the [garden crop registration](name-a-crop-s-seed-and-spent-block.md). The climate range ID must match the crop ID.

## Example

```javascript
// Give the crop a climate range under the same ID.
TFCEvents.data(event => {
	// Supply hydration and temperature limits followed by the crop ID.
	event.climateRange({
		minHydration: 20,
		maxHydration: 80,
		hydrationWiggleRange: 0,
		minTemperature: 5,
		maxTemperature: 30,
		temperatureWiggleRange: 0
	}, 'kubejs:garden_crop')
})
```

## What it does

The garden crop loaded with a defined climate range. Omitting the definition produced a missing climate range error at world load.
