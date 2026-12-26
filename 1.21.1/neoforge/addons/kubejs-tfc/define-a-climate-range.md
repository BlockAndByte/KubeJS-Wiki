---
title: "Define a climate range"
topic_id: addon.kubejs-tfc.define-a-climate-range
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.define-a-climate-range.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_define-a-climate-range.js`. Restart Minecraft.

## Syntax

`event.climateRange(settings, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `settings` | `{ minHydration: 20, maxHydration: 80, hydrationWiggleRange: 0, minTemperature: 5, maxTemperature: 30, temperatureWiggleRange: 0 }` | Hydration and temperature limits for the crop. |
| `id` | `'kubejs:sample_climate_range'` | Identifies the entry. |

`climateRange(settings, id)` defines hydration and temperature limits under the supplied ID.

## Example

```javascript
// Define the climate limits under a new ID.
TFCEvents.data(event => {
	// Supply the climate settings and the new climate range ID.
	event.climateRange({
		minHydration: 20,
		maxHydration: 80,
		hydrationWiggleRange: 0,
		minTemperature: 5,
		maxTemperature: 30,
		temperatureWiggleRange: 0
	}, 'kubejs:sample_climate_range')
})
```

## What it does

The range resource stored a maximum temperature of 30. This does not assign it to a crop.
