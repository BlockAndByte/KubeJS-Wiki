---
title: "Register a biome injection series"
topic_id: addon.worldjs.register-a-biome-injection-series
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.register-a-biome-injection-series.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_register-a-biome-injection-series.js`. Restart Minecraft.

## Syntax

`event.create(id).levels(ids).withSquisher(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:hill_series'` | Registry name for the new entry. |
| `ids` | `['minecraft:overworld']` | Dimensions affected by the change. |
| `withSquisher.id` | `'kubejs:hill_plains'` | Identifies the entry. |
| `callback` | `rule => { … }` | Configures how this rule changes biome placement. |

`rule.injection(space, radius)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `space` | <details class="argument-value"><summary>View object</summary><code>{&#10;  temperature: { position: 0.5, degree: 1 },&#10;  humidity: { position: 0.25, degree: 1 },&#10;  continentalness: { min: -0.5, max: 0.5 },&#10;  erosion: { min: -0.5, max: 0.5 },&#10;  depth: { min: -0.5, max: 0.5 },&#10;  weirdness: { min: -0.5, max: 0.75 }&#10;}</code></details> | Target ranges along the six climate axes. |
| `radius` | `0.125` | Extent of the injection around the climate target. |

`levels(ids)` limits the series to selected dimensions. `withSquisher(id, callback)` adds a rule. `injection(space, radius)` supplies the six axes and the radius.

## Example

```javascript
// Define a Biome Squisher series for the Overworld.
ServerEvents.registry('biomesquisher:series', event => {
	// Give the series an ID and limit it to the Overworld.
	event.create('kubejs:hill_series')
		.levels(['minecraft:overworld'])
		// Name the new squisher and configure it inside the series.
		.withSquisher('kubejs:hill_plains', rule => {
			rule.biome('minecraft:plains')
			rule.noSnap()
			// Set the relative positions for temperature and humidity.
			rule.relative('center', 'start')
			// Supply the six climate axes and the injection radius.
			rule.injection({
				temperature: { position: 0.5, degree: 1 },
				humidity: { position: 0.25, degree: 1 },
				continentalness: { min: -0.5, max: 0.5 },
				erosion: { min: -0.5, max: 0.5 },
				depth: { min: -0.5, max: 0.5 },
				weirdness: { min: -0.5, max: 0.75 }
			}, 0.125)
		})
})
```

## What it does

The registered series targeted the Overworld and referenced a plains rule with snapping disabled and radius 0.125. This check does not measure biome distribution. Requires Biome Squisher.
