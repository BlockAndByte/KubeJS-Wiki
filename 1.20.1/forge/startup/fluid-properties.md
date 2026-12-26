---
title: "Register a fluid"
topic_id: core.startup.fluid-properties
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-properties.example1
---

Save this in `kubejs/startup_scripts/fluid-properties.js`. Restart the server.

Run only one syrup registration example at a time. They reuse the same fluid ID.

## Syntax

`event.create(id).density(value).temperature(value).viscosity(viscosity).luminosity(luminosity).rarity(rarity).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'syrup'` | Registry name for the new entry. |
| `density.value` | `1400` | Sets the fluid density. |
| `temperature.value` | `355` | Temperature assigned to the entry. |
| `viscosity` | `2300` | Resistance of the fluid to flow. |
| `luminosity` | `7` | Light level emitted by the fluid. |
| `rarity` | `'rare'` | Rarity assigned to the entry. |
| `tag` | `'kubejs:liquids'` | Identifies the tag. |

`.density(value)` sets density. Temperature, viscosity, light level, rarity and the fluid tag are separate settings on the same builder.

## Example

```javascript
// Select the fluid registry and supply a builder callback.
StartupEvents.registry('fluid', event => {
	// Create a fluid with physical properties and a common tag.
	event.create('syrup').density(1400).temperature(355).viscosity(2300).luminosity(7).rarity('rare').tag('kubejs:liquids')
})
```

## What it does

Syrup reported density 1,400, temperature 355, viscosity 2,300, light emission 7 and rare rarity. The source and flowing fluids shared the tag. The bucket and block both existed. Setting `displayName('Amber Syrup')` gave the block the name Amber Syrup and the bucket the name Amber Syrup Bucket.
