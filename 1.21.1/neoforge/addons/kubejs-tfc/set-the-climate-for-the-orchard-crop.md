---
title: "Set the climate for the orchard crop"
topic_id: addon.kubejs-tfc.set-the-climate-for-the-orchard-crop
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-the-climate-for-the-orchard-crop.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-the-climate-for-the-orchard-crop.js`. Restart Minecraft.

## Syntax

`event.climateRange(limits, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `limits` | <details class="argument-value"><summary>View object</summary><code>{&#10;  minHydration: 20,&#10;  maxHydration: 80,&#10;  hydrationWiggleRange: 0,&#10;  minTemperature: 5,&#10;  maxTemperature: 30,&#10;  temperatureWiggleRange: 0&#10;}</code></details> | Hydration and temperature bounds and their tolerances. |
| `id` | `'kubejs:orchard_crop'` | Must match the registered crop or bush. |

Install this alongside the [pickable crop](choose-the-fruit-of-a-pickable-crop.md). The climate range uses the same ID as the crop.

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
	}, 'kubejs:orchard_crop')
})
```

## What it does

The orchard crop loaded with this range. No harvest or growth duration was measured.
